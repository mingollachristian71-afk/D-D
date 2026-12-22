// appunti.js - Gestisce gli appunti personali e li sincronizza con Firebase

import { ref, update, get } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

// Oggetti in memoria locale per mantenere il testo attivo durante la sessione di gioco
let appuntiMasterLocali = "";
let appuntiEroiLocali = {};
let timerSalvataggioFirebase = null;

function risolviChiaveEroe(mioNome, chiavePG = "") {
    return chiavePG || mioNome || "";
}

function salvaEroeInMemoria(mioNome, chiavePG, testo) {
    if (mioNome) appuntiEroiLocali[mioNome] = testo;
    if (chiavePG) appuntiEroiLocali[chiavePG] = testo;
}

function leggiEroeDaMemoria(mioNome, chiavePG) {
    if (chiavePG && appuntiEroiLocali[chiavePG] !== undefined) return appuntiEroiLocali[chiavePG];
    if (mioNome && appuntiEroiLocali[mioNome] !== undefined) return appuntiEroiLocali[mioNome];
    return "";
}

function aggiornaStatoAppunti(testo, colore = "#aaa") {
    const statoEl = document.getElementById("stato-appunti-sync");
    if (!statoEl) return;
    statoEl.textContent = testo;
    statoEl.style.color = colore;
}

export function apriSchermataAppunti(database, stanzaId, mioNome, isMaster, chiavePG = "") {
    let modalAppunti = document.getElementById('modal-appunti');
    const targetPG = risolviChiaveEroe(mioNome, chiavePG);

    if (!modalAppunti) {
        modalAppunti = document.createElement('div');
        modalAppunti.id = 'modal-appunti';
        modalAppunti.style.cssText = `
            position: fixed; top: 6%; left: 8%; width: 84%; height: 88%;
            background: #1e1e1e; color: #fff; padding: 20px; border-radius: 10px;
            border: 1px solid #555; box-shadow: 0 0 28px rgba(0,0,0,0.85);
            z-index: 1200; display: flex; flex-direction: column;
            font-family: sans-serif; box-sizing: border-box;
        `;

        modalAppunti.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 12px; margin-bottom: 14px; gap: 12px;">
                <div>
                    <h2 id="titolo-appunti" style="margin: 0; color: #ffcc00;">Appunti</h2>
                    <div id="stato-appunti-sync" style="font-size: 12px; color: #aaa; margin-top: 3px;">Pronto</div>
                </div>
                <button id="chiudi-appunti" type="button" style="background: #d9534f; color: #fff; border: none; padding: 6px 14px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>

            <div style="flex: 1; display: flex; flex-direction: column; background: #252525; border: 1px solid #444; border-radius: 8px; padding: 14px; min-height: 0;">
                <p style="color: #bbb; font-size: 13px; margin: 0 0 10px 0; line-height: 1.45;">
                    Scrivi qui i tuoi promemoria. Gli appunti dei giocatori vengono sincronizzati su Firebase così il Master può includerli nel salvataggio della campagna.
                </p>
                <textarea id="testo-appunti-personali" placeholder="Scrivi qui..." style="width: 100%; flex: 1; padding: 14px; font-size: 15px; line-height: 1.5; border-radius: 6px; border: 1px solid #555; background: #181818; color: #fff; resize: none; box-sizing: border-box; font-family: inherit; outline: none;"></textarea>
            </div>
        `;

        document.body.appendChild(modalAppunti);

        // Chiude la modale e forza il salvataggio immediato su Firebase per i giocatori
        document.getElementById('chiudi-appunti').addEventListener('click', () => {
            if (timerSalvataggioFirebase) {
                clearTimeout(timerSalvataggioFirebase);
                timerSalvataggioFirebase = null;
            }
            const ruoloCorrente = modalAppunti.dataset.isMaster === "true";
            const dbCorrente = modalAppunti._database;
            const stanzaCorrente = modalAppunti.dataset.stanzaId || "";
            const nomeCorrente = modalAppunti.dataset.mioNome || "";
            const chiaveCorrente = modalAppunti.dataset.chiavePG || "";

            if (!ruoloCorrente && dbCorrente && stanzaCorrente) {
                raccogliESalvaAppunti(dbCorrente, stanzaCorrente, false, nomeCorrente, chiaveCorrente).catch(() => {});
            }

            modalAppunti.style.display = 'none';
        });

        // Memorizza in locale e sincronizza su Firebase con debounce (500ms)
        const textarea = document.getElementById('testo-appunti-personali');
        textarea.addEventListener('focus', () => {
            textarea.style.borderColor = '#ffcc00';
        });
        textarea.addEventListener('blur', () => {
            textarea.style.borderColor = '#555';
        });
        textarea.addEventListener('input', (e) => {
            const testo = e.target.value;
            const ruoloCorrente = modalAppunti.dataset.isMaster === "true";
            const dbCorrente = modalAppunti._database;
            const stanzaCorrente = modalAppunti.dataset.stanzaId || "";
            const nomeCorrente = modalAppunti.dataset.mioNome || "";
            const chiaveCorrente = modalAppunti.dataset.chiavePG || "";

            if (ruoloCorrente) {
                appuntiMasterLocali = testo;
                aggiornaStatoAppunti("Salvato in locale (Master)", "#7bed9f");
                return;
            }

            salvaEroeInMemoria(nomeCorrente, chiaveCorrente, testo);

            if (dbCorrente && stanzaCorrente) {
                aggiornaStatoAppunti("Sincronizzazione in corso...", "#ffcc00");
                if (timerSalvataggioFirebase) clearTimeout(timerSalvataggioFirebase);
                timerSalvataggioFirebase = setTimeout(() => {
                    raccogliESalvaAppunti(dbCorrente, stanzaCorrente, false, nomeCorrente, chiaveCorrente)
                        .then(() => aggiornaStatoAppunti("Sincronizzato su Firebase", "#7bed9f"))
                        .catch(() => aggiornaStatoAppunti("Errore sincronizzazione Firebase", "#ff7675"));
                }, 500);
            } else {
                aggiornaStatoAppunti("Salvato solo in locale", "#bbb");
            }
        });
    }

    modalAppunti._database = database || null;
    modalAppunti.dataset.stanzaId = stanzaId || "";
    modalAppunti.dataset.isMaster = isMaster ? "true" : "false";
    modalAppunti.dataset.mioNome = mioNome || "";
    modalAppunti.dataset.chiavePG = targetPG;

    modalAppunti.style.display = 'flex';
    const titolo = document.getElementById('titolo-appunti');
    const textarea = document.getElementById('testo-appunti-personali');

    if (titolo) {
        titolo.textContent = isMaster ? 'Appunti di Sessione (Master)' : 'Appunti Personali di ' + (mioNome || targetPG);
    }

    if (textarea) {
        textarea.value = isMaster ? appuntiMasterLocali : leggiEroeDaMemoria(mioNome, targetPG);
    }

    if (isMaster) {
        aggiornaStatoAppunti("Memoria locale Master attiva", "#7bed9f");
    } else if (database && stanzaId && targetPG) {
        aggiornaStatoAppunti(`Caricamento da Firebase • Stanza ${stanzaId}`, "#ffcc00");
        sincronizzaAppuntiEroeDaDB(database, stanzaId, mioNome, targetPG).then((testoDB) => {
            const mod = document.getElementById('modal-appunti');
            const ta = document.getElementById('testo-appunti-personali');
            if (
                mod &&
                ta &&
                mod.style.display !== 'none' &&
                mod.dataset.isMaster !== "true" &&
                mod.dataset.chiavePG === targetPG &&
                ta.value === "" &&
                typeof testoDB === "string" &&
                testoDB !== ""
            ) {
                ta.value = testoDB;
            }
            aggiornaStatoAppunti(`Sincronizzato • Stanza ${stanzaId}`, "#7bed9f");
        }).catch(() => {
            aggiornaStatoAppunti("Impossibile leggere da Firebase", "#ff7675");
        });
    } else {
        aggiornaStatoAppunti("Modalità locale (stanza non connessa)", "#bbb");
    }
}

export async function sincronizzaAppuntiEroeDaDB(database, stanzaId, mioNome, chiavePG = "") {
    if (!database || !stanzaId) return "";
    const targetPG = risolviChiaveEroe(mioNome, chiavePG);
    if (!targetPG) return "";

    const snap = await get(ref(database, `stanze/${stanzaId}/personaggi/${targetPG}/appuntiPersonali`));
    if (snap.exists() && typeof snap.val() === "string") {
        const testo = snap.val();
        salvaEroeInMemoria(mioNome, targetPG, testo);
        return testo;
    }
    return leggiEroeDaMemoria(mioNome, targetPG);
}

export function raccogliESalvaAppunti(database, stanzaId, isMaster, mioNome, chiavePG = "") {
    if (!database || !stanzaId) return Promise.resolve();
    if (isMaster) {
        return update(ref(database, 'stanze/' + stanzaId), { appuntiMaster: appuntiMasterLocali });
    }
    const targetPG = risolviChiaveEroe(mioNome, chiavePG);
    if (!targetPG) return Promise.resolve();
    const testoEroe = leggiEroeDaMemoria(mioNome, targetPG);
    salvaEroeInMemoria(mioNome, targetPG, testoEroe);
    return update(ref(database, `stanze/${stanzaId}/personaggi/${targetPG}`), { appuntiPersonali: testoEroe });
}

export function esportaAppuntiPersonaliSnapshot() {
    return {
        master: appuntiMasterLocali || "",
        eroi: { ...appuntiEroiLocali }
    };
}

export function importaAppuntiPersonaliSnapshot(snapshot = {}) {
    if (!snapshot || typeof snapshot !== "object") return;

    if (typeof snapshot.master === "string") {
        appuntiMasterLocali = snapshot.master;
    } else if (typeof snapshot.appuntiMaster === "string") {
        appuntiMasterLocali = snapshot.appuntiMaster;
    }

    if (snapshot.eroi && typeof snapshot.eroi === "object") {
        appuntiEroiLocali = { ...snapshot.eroi };
    } else {
        const { master, appuntiMaster, ...resto } = snapshot;
        if (Object.keys(resto).length > 0) {
            appuntiEroiLocali = { ...resto };
        }
    }

    const modalAppunti = document.getElementById('modal-appunti');
    const textarea = document.getElementById('testo-appunti-personali');
    if (modalAppunti && textarea && modalAppunti.style.display !== 'none') {
        const isMaster = modalAppunti.dataset.isMaster === "true";
        const nome = modalAppunti.dataset.mioNome || "";
        const chiavePG = modalAppunti.dataset.chiavePG || "";
        textarea.value = isMaster ? appuntiMasterLocali : leggiEroeDaMemoria(nome, chiavePG);
    }
}
