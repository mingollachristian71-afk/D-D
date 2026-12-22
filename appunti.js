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

export function apriSchermataAppunti(database, stanzaId, mioNome, isMaster, chiavePG = "") {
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
                <button id="chiudi-appunti" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
            </div>

            <div style="margin: 15px 0; display: flex; align-items: center; justify-content: flex-start; gap: 10px; flex-wrap: wrap;">
                <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#appunti</span>
                <span id="stato-sincro-appunti" style="color: #aaa; font-size: 14px; text-align: left;">
                    Scrivi qui i tuoi promemoria. Gli appunti dei giocatori vengono sincronizzati su Firebase così il Master può includerli nel salvataggio della campagna.
                </span>
            </div>

            <div style="flex: 1; display: flex; flex-direction: column; min-height: 0;">
                <textarea id="testo-appunti-personali" placeholder="Scrivi qui..." style="width: 100%; flex: 1; padding: 14px; font-size: 16px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; resize: none; box-sizing: border-box; text-align: left; line-height: 1.45;"></textarea>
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
        textarea.addEventListener('input', (e) => {
            const testo = e.target.value;
            const ruoloCorrente = modalAppunti.dataset.isMaster === "true";
            const dbCorrente = modalAppunti._database;
            const stanzaCorrente = modalAppunti.dataset.stanzaId || "";
            const nomeCorrente = modalAppunti.dataset.mioNome || "";
            const chiaveCorrente = modalAppunti.dataset.chiavePG || "";

            if (ruoloCorrente) {
                appuntiMasterLocali = testo;
                return;
            }

            salvaEroeInMemoria(nomeCorrente, chiaveCorrente, testo);

            if (dbCorrente && stanzaCorrente) {
                if (timerSalvataggioFirebase) clearTimeout(timerSalvataggioFirebase);
                timerSalvataggioFirebase = setTimeout(() => {
                    raccogliESalvaAppunti(dbCorrente, stanzaCorrente, false, nomeCorrente, chiaveCorrente).catch(() => {});
                }, 500);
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

    if (!isMaster && database && stanzaId && targetPG) {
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
        }).catch(() => {});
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
        const chiave = modalAppunti.dataset.chiavePG || "";
        textarea.value = isMaster ? appuntiMasterLocali : leggiEroeDaMemoria(nome, chiave);
    }
}
