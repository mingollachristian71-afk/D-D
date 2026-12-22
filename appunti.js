// appunti.js - Gestisce gli appunti personali con cache localStorage e sync Firebase minimizzata

import { ref, update, get } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const STORAGE_KEY_MASTER = "rpg_appunti_master_v1";
const STORAGE_KEY_EROI = "rpg_appunti_eroi_v1";
const STORAGE_KEY_SYNC_META = "rpg_appunti_sync_meta_v1";

const TTL_LETTURA_DB_MS = 15 * 60 * 1000; // 15 minuti prima di ricontrollare il DB all'apertura
const DEBOUNCE_GIOCATORE_MS = 2500;
const DEBOUNCE_MASTER_MS = 6000;

// Fallback in memoria se localStorage non è disponibile
let memMaster = "";
let memEroi = {};
let memMeta = { master: { testo: "", ts: 0 }, eroi: {} };

let modifichePendenti = {
    master: false,
    eroi: {}
};

let timerSalvataggioFirebase = null;
let listenerUscitaRegistrati = false;

function storageDisponibile() {
    try {
        const k = "__test_appunti_ls__";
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
        // Quota piena o modalità privata: resta in memoria
    }
}

function risolviChiaveEroe(mioNome, chiavePG = "") {
    return chiavePG || mioNome || "";
}

function aggiornaStatoSincro(messaggio, colore = "#aaa") {
    const el = document.getElementById('stato-sincro-appunti');
    if (!el) return;
    el.textContent = messaggio;
    el.style.color = colore;
}

function caricaMasterLocale() {
    if (!HAS_LS) return memMaster;
    const val = window.localStorage.getItem(STORAGE_KEY_MASTER);
    return typeof val === "string" ? val : memMaster;
}

function salvaMasterLocale(testo) {
    memMaster = testo;
    if (HAS_LS) {
        try {
            window.localStorage.setItem(STORAGE_KEY_MASTER, testo);
        } catch {}
    }
}

function caricaMappaEroiLocale() {
    const dati = leggiJSON(STORAGE_KEY_EROI, null);
    if (dati && typeof dati === "object") {
        memEroi = { ...dati };
        return memEroi;
    }
    return memEroi;
}

function salvaMappaEroiLocale(mappa) {
    memEroi = { ...mappa };
    scriviJSON(STORAGE_KEY_EROI, memEroi);
}

function caricaSyncMeta() {
    const dati = leggiJSON(STORAGE_KEY_SYNC_META, null);
    if (dati && typeof dati === "object") {
        memMeta = {
            master: dati.master || { testo: "", ts: 0 },
            eroi: dati.eroi || {}
        };
    }
    return memMeta;
}

function salvaSyncMeta() {
    scriviJSON(STORAGE_KEY_SYNC_META, memMeta);
}

function salvaEroeInMemoria(mioNome, chiavePG, testo) {
    const canon = risolviChiaveEroe(mioNome, chiavePG);
    if (!canon) return;
    const mappa = { ...caricaMappaEroiLocale() };
    mappa[canon] = testo;
    salvaMappaEroiLocale(mappa);
}

function leggiEroeDaMemoria(mioNome, chiavePG) {
    const mappa = caricaMappaEroiLocale();
    const canon = risolviChiaveEroe(mioNome, chiavePG);
    if (canon && mappa[canon] !== undefined) return mappa[canon];
    if (chiavePG && mappa[chiavePG] !== undefined) return mappa[chiavePG];
    if (mioNome && mappa[mioNome] !== undefined) return mappa[mioNome];
    return "";
}

function segnaPendente(isMaster, mioNome, chiavePG, valore) {
    if (isMaster) {
        modifichePendenti.master = valore;
        return;
    }
    const canon = risolviChiaveEroe(mioNome, chiavePG);
    if (canon) modifichePendenti.eroi[canon] = valore;
}

function haPendente(isMaster, mioNome, chiavePG) {
    if (isMaster) return Boolean(modifichePendenti.master);
    const canon = risolviChiaveEroe(mioNome, chiavePG);
    return Boolean(canon && modifichePendenti.eroi[canon]);
}

function ultimoTestoSincronizzato(isMaster, mioNome, chiavePG) {
    const meta = caricaSyncMeta();
    if (isMaster) return meta.master?.testo ?? "";
    const canon = risolviChiaveEroe(mioNome, chiavePG);
    return meta.eroi?.[canon]?.testo ?? "";
}

function segnaSincronizzato(isMaster, mioNome, chiavePG, testo) {
    const meta = caricaSyncMeta();
    const ora = Date.now();
    if (isMaster) {
        meta.master = { testo, ts: ora };
    } else {
        const canon = risolviChiaveEroe(mioNome, chiavePG);
        if (canon) meta.eroi[canon] = { testo, ts: ora };
    }
    memMeta = meta;
    salvaSyncMeta();
}

function letturaDBRecente(mioNome, chiavePG) {
    const canon = risolviChiaveEroe(mioNome, chiavePG);
    if (!canon) return false;
    const meta = caricaSyncMeta();
    const ts = meta.eroi?.[canon]?.ts || 0;
    return (Date.now() - ts) < TTL_LETTURA_DB_MS;
}

function flushModaleCorrente() {
    const modalAppunti = document.getElementById('modal-appunti');
    if (!modalAppunti) return;
    if (timerSalvataggioFirebase) {
        clearTimeout(timerSalvataggioFirebase);
        timerSalvataggioFirebase = null;
    }
    const ruoloCorrente = modalAppunti.dataset.isMaster === "true";
    const dbCorrente = modalAppunti._database;
    const stanzaCorrente = modalAppunti.dataset.stanzaId || "";
    const nomeCorrente = modalAppunti.dataset.mioNome || "";
    const chiaveCorrente = modalAppunti.dataset.chiavePG || "";

    if (dbCorrente && stanzaCorrente && haPendente(ruoloCorrente, nomeCorrente, chiaveCorrente)) {
        raccogliESalvaAppunti(dbCorrente, stanzaCorrente, ruoloCorrente, nomeCorrente, chiaveCorrente).catch(() => {});
    }
}

function registraListenerUscita() {
    if (listenerUscitaRegistrati || typeof window === "undefined") return;
    listenerUscitaRegistrati = true;

    window.addEventListener("pagehide", flushModaleCorrente);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flushModaleCorrente();
    });
}

function pianificaSalvataggio(database, stanzaId, isMaster, mioNome, chiavePG, ritardoMs) {
    if (!database || !stanzaId) return;
    if (timerSalvataggioFirebase) clearTimeout(timerSalvataggioFirebase);

    aggiornaStatoSincro("Salvato in localStorage (sync DB in coda...)", "#ffcc00");

    timerSalvataggioFirebase = setTimeout(() => {
        timerSalvataggioFirebase = null;
        raccogliESalvaAppunti(database, stanzaId, isMaster, mioNome, chiavePG).catch(() => {});
    }, ritardoMs);
}

export function apriSchermataAppunti(database, stanzaId, mioNome, isMaster, chiavePG = "") {
    registraListenerUscita();

    let modalAppunti = document.getElementById('modal-appunti');
    const targetPG = risolviChiaveEroe(mioNome, chiavePG);

    if (!modalAppunti) {
        modalAppunti = document.createElement('div');
        modalAppunti.id = 'modal-appunti';
        modalAppunti.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; display: flex; flex-direction: column;
            font-family: sans-serif; text-align: left; box-sizing: border-box;
        `;

        modalAppunti.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 id="titolo-appunti" style="margin: 0; text-align: left;">Appunti</h2>
                <div style="display: flex; gap: 8px;">
                    <button id="forza-sync-appunti" style="background: #444; color: #fff; border: 1px solid #666; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Aggiorna DB</button>
                    <button id="chiudi-appunti" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
                </div>
            </div>

            <div style="margin: 15px 0; display: flex; align-items: center; justify-content: flex-start; gap: 10px; flex-wrap: wrap;">
                <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#appunti</span>
                <span id="stato-sincro-appunti" style="color: #aaa; font-size: 14px; text-align: left;">
                    Salvato in localStorage; sincronizzazione Firebase ridotta.
                </span>
            </div>

            <div style="flex: 1; display: flex; flex-direction: column; min-height: 0;">
                <textarea id="testo-appunti-personali" placeholder="Scrivi qui..." style="width: 100%; flex: 1; padding: 14px; font-size: 16px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; resize: none; box-sizing: border-box; text-align: left; line-height: 1.45;"></textarea>
            </div>
        `;

        document.body.appendChild(modalAppunti);

        document.getElementById('forza-sync-appunti').addEventListener('click', () => {
            const ruoloCorrente = modalAppunti.dataset.isMaster === "true";
            const dbCorrente = modalAppunti._database;
            const stanzaCorrente = modalAppunti.dataset.stanzaId || "";
            const nomeCorrente = modalAppunti.dataset.mioNome || "";
            const chiaveCorrente = modalAppunti.dataset.chiavePG || "";

            if (ruoloCorrente) {
                raccogliESalvaAppunti(dbCorrente, stanzaCorrente, true, nomeCorrente, chiaveCorrente).catch(() => {});
                return;
            }

            sincronizzaAppuntiEroeDaDB(dbCorrente, stanzaCorrente, nomeCorrente, chiaveCorrente, { forza: true })
                .then((testoDB) => {
                    const ta = document.getElementById('testo-appunti-personali');
                    if (ta && !haPendente(false, nomeCorrente, chiaveCorrente) && typeof testoDB === "string") {
                        ta.value = testoDB;
                    }
                })
                .catch(() => {});
        });

        // Chiude la modale e salva su Firebase solo se ci sono modifiche non ancora sincronizzate
        document.getElementById('chiudi-appunti').addEventListener('click', () => {
            flushModaleCorrente();
            modalAppunti.style.display = 'none';
        });

        // Salva subito su localStorage; pianifica Firebase solo se diverso dall'ultimo sync
        const textarea = document.getElementById('testo-appunti-personali');
        textarea.addEventListener('input', (e) => {
            const testo = e.target.value;
            const ruoloCorrente = modalAppunti.dataset.isMaster === "true";
            const dbCorrente = modalAppunti._database;
            const stanzaCorrente = modalAppunti.dataset.stanzaId || "";
            const nomeCorrente = modalAppunti.dataset.mioNome || "";
            const chiaveCorrente = modalAppunti.dataset.chiavePG || "";

            if (ruoloCorrente) {
                salvaMasterLocale(testo);
                const giaUguale = testo === ultimoTestoSincronizzato(true, nomeCorrente, chiaveCorrente);
                segnaPendente(true, nomeCorrente, chiaveCorrente, !giaUguale);
                if (!giaUguale) {
                    pianificaSalvataggio(dbCorrente, stanzaCorrente, true, nomeCorrente, chiaveCorrente, DEBOUNCE_MASTER_MS);
                } else {
                    aggiornaStatoSincro("Già allineato con Firebase (localStorage attivo).", "#5cb85c");
                }
                return;
            }

            salvaEroeInMemoria(nomeCorrente, chiaveCorrente, testo);
            const giaUguale = testo === ultimoTestoSincronizzato(false, nomeCorrente, chiaveCorrente);
            segnaPendente(false, nomeCorrente, chiaveCorrente, !giaUguale);
            if (!giaUguale) {
                pianificaSalvataggio(dbCorrente, stanzaCorrente, false, nomeCorrente, chiaveCorrente, DEBOUNCE_GIOCATORE_MS);
            } else {
                aggiornaStatoSincro("Già allineato con Firebase (localStorage attivo).", "#5cb85c");
            }
        });
    }

    modalAppunti._database = database || null;
    modalAppunti.dataset.stanzaId = stanzaId || "";
    modalAppunti.dataset.isMaster = isMaster ? "true" : "false";
    modalAppunti.dataset.mioNome = mioNome || "";
    modalAppunti.dataset.chiavePG = targetPG;

    const btnForza = document.getElementById('forza-sync-appunti');
    if (btnForza) {
        btnForza.textContent = isMaster ? "Salva DB" : "Aggiorna DB";
    }

    modalAppunti.style.display = 'flex';
    const titolo = document.getElementById('titolo-appunti');
    const textarea = document.getElementById('testo-appunti-personali');

    if (titolo) {
        titolo.textContent = isMaster ? 'Appunti di Sessione (Master)' : 'Appunti Personali di ' + (mioNome || targetPG);
    }

    if (textarea) {
        textarea.value = isMaster ? caricaMasterLocale() : leggiEroeDaMemoria(mioNome, targetPG);
    }

    // Lettura DB all'apertura solo se non c'è cache recente né modifiche pendenti
    if (!isMaster && database && stanzaId && targetPG) {
        if (haPendente(false, mioNome, targetPG) || letturaDBRecente(mioNome, targetPG)) {
            aggiornaStatoSincro("Caricato da localStorage (nessuna lettura DB).", "#5cb85c");
            return;
        }

        sincronizzaAppuntiEroeDaDB(database, stanzaId, mioNome, targetPG).then((testoDB) => {
            const mod = document.getElementById('modal-appunti');
            const ta = document.getElementById('testo-appunti-personali');
            if (
                mod &&
                ta &&
                mod.style.display !== 'none' &&
                mod.dataset.isMaster !== "true" &&
                mod.dataset.chiavePG === targetPG &&
                !haPendente(false, mioNome, targetPG) &&
                typeof testoDB === "string" &&
                ta.value !== testoDB
            ) {
                ta.value = testoDB;
            }
        }).catch(() => {});
    } else {
        aggiornaStatoSincro("Modalità localStorage attiva (sync DB su coda/salvataggio).", "#aaa");
    }
}

export async function sincronizzaAppuntiEroeDaDB(database, stanzaId, mioNome, chiavePG = "", opts = {}) {
    if (!database || !stanzaId) return "";
    const targetPG = risolviChiaveEroe(mioNome, chiavePG);
    if (!targetPG) return "";

    const forza = Boolean(opts && opts.forza);
    if (!forza && !haPendente(false, mioNome, targetPG) && letturaDBRecente(mioNome, targetPG)) {
        return leggiEroeDaMemoria(mioNome, targetPG);
    }

    try {
        const snap = await get(ref(database, `stanze/${stanzaId}/personaggi/${targetPG}/appuntiPersonali`));
        if (snap.exists() && typeof snap.val() === "string") {
            const testo = snap.val();
            if (!haPendente(false, mioNome, targetPG)) {
                salvaEroeInMemoria(mioNome, targetPG, testo);
            }
            segnaSincronizzato(false, mioNome, targetPG, testo);
            aggiornaStatoSincro("Letto da DB e salvato in localStorage.", "#5cb85c");
            return leggiEroeDaMemoria(mioNome, targetPG);
        }
        segnaSincronizzato(false, mioNome, targetPG, leggiEroeDaMemoria(mioNome, targetPG));
        return leggiEroeDaMemoria(mioNome, targetPG);
    } catch {
        aggiornaStatoSincro("Lettura DB fallita: uso localStorage.", "#f0ad4e");
        return leggiEroeDaMemoria(mioNome, targetPG);
    }
}

export function raccogliESalvaAppunti(database, stanzaId, isMaster, mioNome, chiavePG = "") {
    if (!database || !stanzaId) return Promise.resolve();

    if (isMaster) {
        const valoreMaster = caricaMasterLocale();
        if (valoreMaster === ultimoTestoSincronizzato(true, mioNome, chiavePG)) {
            segnaPendente(true, mioNome, chiavePG, false);
            aggiornaStatoSincro("Nessuna modifica Master da inviare al DB.", "#5cb85c");
            return Promise.resolve();
        }

        aggiornaStatoSincro("Invio appunti Master al DB...", "#ffcc00");
        return update(ref(database, 'stanze/' + stanzaId), { appuntiMaster: valoreMaster })
            .then(() => {
                segnaSincronizzato(true, mioNome, chiavePG, valoreMaster);
                if (caricaMasterLocale() === valoreMaster) {
                    segnaPendente(true, mioNome, chiavePG, false);
                }
                aggiornaStatoSincro("Master sincronizzato su DB e localStorage.", "#5cb85c");
            })
            .catch((err) => {
                aggiornaStatoSincro("Errore DB Master (al sicuro in localStorage).", "#d9534f");
                throw err;
            });
    }

    const targetPG = risolviChiaveEroe(mioNome, chiavePG);
    if (!targetPG) return Promise.resolve();

    const testoEroe = leggiEroeDaMemoria(mioNome, targetPG);
    if (testoEroe === ultimoTestoSincronizzato(false, mioNome, targetPG)) {
        segnaPendente(false, mioNome, targetPG, false);
        aggiornaStatoSincro("Nessuna modifica da inviare al DB.", "#5cb85c");
        return Promise.resolve();
    }

    salvaEroeInMemoria(mioNome, targetPG, testoEroe);
    aggiornaStatoSincro("Invio appunti al DB...", "#ffcc00");

    return update(ref(database, `stanze/${stanzaId}/personaggi/${targetPG}`), { appuntiPersonali: testoEroe })
        .then(() => {
            segnaSincronizzato(false, mioNome, targetPG, testoEroe);
            if (leggiEroeDaMemoria(mioNome, targetPG) === testoEroe) {
                segnaPendente(false, mioNome, targetPG, false);
            }
            aggiornaStatoSincro("Sincronizzato su DB e localStorage.", "#5cb85c");
        })
        .catch((err) => {
            aggiornaStatoSincro("Errore DB (al sicuro in localStorage).", "#d9534f");
            throw err;
        });
}

export function esportaAppuntiPersonaliSnapshot() {
    const mappa = caricaMappaEroiLocale();
    const eroiPuliti = {};
    for (const [chiave, testo] of Object.entries(mappa)) {
        if (chiave && chiave !== "master" && chiave !== "appuntiMaster") {
            eroiPuliti[chiave] = testo;
        }
    }
    return {
        master: caricaMasterLocale() || "",
        eroi: eroiPuliti
    };
}

export function importaAppuntiPersonaliSnapshot(snapshot = {}) {
    if (!snapshot || typeof snapshot !== "object") return;

    if (typeof snapshot.master === "string") {
        salvaMasterLocale(snapshot.master);
        modifichePendenti.master = false;
    } else if (typeof snapshot.appuntiMaster === "string") {
        salvaMasterLocale(snapshot.appuntiMaster);
        modifichePendenti.master = false;
    }

    if (snapshot.eroi && typeof snapshot.eroi === "object") {
        const eroiPuliti = {};
        modifichePendenti.eroi = {};
        for (const [chiave, valore] of Object.entries(snapshot.eroi)) {
            if (typeof valore === "string") {
                eroiPuliti[chiave] = valore;
            }
        }
        salvaMappaEroiLocale(eroiPuliti);
    } else {
        const { master, appuntiMaster, ...resto } = snapshot;
        if (Object.keys(resto).length > 0) {
            const eroiPuliti = {};
            modifichePendenti.eroi = {};
            for (const [chiave, valore] of Object.entries(resto)) {
                if (typeof valore === "string") {
                    eroiPuliti[chiave] = valore;
                }
            }
            salvaMappaEroiLocale(eroiPuliti);
        }
    }

    const modalAppunti = document.getElementById('modal-appunti');
    const textarea = document.getElementById('testo-appunti-personali');
    if (modalAppunti && textarea && modalAppunti.style.display !== 'none') {
        const isMaster = modalAppunti.dataset.isMaster === "true";
        const nome = modalAppunti.dataset.mioNome || "";
        const chiave = modalAppunti.dataset.chiavePG || "";
        textarea.value = isMaster ? caricaMasterLocale() : leggiEroeDaMemoria(nome, chiave);
    }
}
