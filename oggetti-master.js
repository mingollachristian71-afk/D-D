// oggetti-master.js - Catalogo oggetti, creazione con costo, peso, CA ed effetto (Curativo / Altro), cancellazione e assegnazione ai PG su Firebase

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const OGGETTI_INIZIALI = [
    {
        id: "spada_lunga_acciaio",
        nome: "Spada Lunga d'Acciaio",
        tipo: "Arma",
        effettoTipo: "altro",
        curaPF: 0,
        peso: 1.5,
        costo: "15 Oro",
        ca: 0,
        danno: "1d8 taglienti",
        comeOttenere: "Fabbro, armeria o bottino di guardia.",
        descrizione: "Una lama bilanciata a una o due mani. Pesa 1,5 kg."
    },
    {
        id: "pozione_guarigione_maggiore",
        nome: "Pozione di Guarigione Maggiore",
        tipo: "Consumabile",
        effettoTipo: "curativo",
        curaPF: 14,
        peso: 0.5,
        costo: "50 Oro",
        ca: 0,
        comeOttenere: "Acquistabile negli empori cittadini o trovata nei forzieri.",
        descrizione: "Ripristina 4d4 + 4 Punti Vita all'istante. Pesa 0,5 kg."
    }
];

function estraiIdStanzaDaLink(link = window.location.href) {
    if (!link) return "";
    try {
        const url = new URL(link, window.location.origin);
        const param = url.searchParams.get("stanza");
        if (param) {
            const matchParam = String(param).match(/(\d+)\s*$/);
            if (matchParam) return matchParam[1];
        }
    } catch (_) {}

    const matchFinale = String(link).match(/[?&]stanza=(\d+)(?:[&#]|$)|(\d{6,})\s*$/);
    return matchFinale ? (matchFinale[1] || matchFinale[2]) : "";
}

function getIconaTipo(tipo) {
    const t = String(tipo || "").toLowerCase();
    if (t.includes("arma")) return "⚔️";
    if (t.includes("scudo")) return "🛡️";
    if (t.includes("armatura")) return "🦺";
    if (t.includes("amuleto")) return "📿";
    if (t.includes("consumabile") || t.includes("pozione")) return "🧪";
    return "🎒";
}

function normalizzaArrayZaino(raw) {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw.filter(Boolean).map(x => ({ ...x }));
    if (typeof raw === "object") {
        return Object.entries(raw)
            .filter(([, v]) => v && typeof v === "object")
            .map(([k, v]) => ({ id: v.id || k, ...v }));
    }
    return [];
}

function calcolaPesoTotalePG(datiPG) {
    let totale = 0;
    const zaino = normalizzaArrayZaino(datiPG.inventarioZaino || datiPG.inventario);
    zaino.forEach(obj => {
        const pesoUnit = parseFloat(String(obj.peso ?? 0).replace(",", ".")) || 0;
        const qta = Math.max(1, parseInt(obj.quantita, 10) || 1);
        totale += pesoUnit * qta;
    });

    const eq = datiPG.equipaggiamento || {};
    Object.values(eq).forEach(obj => {
        if (obj && typeof obj === "object") {
            const pesoUnit = parseFloat(String(obj.peso ?? 0).replace(",", ".")) || 0;
            const qta = Math.max(1, parseInt(obj.quantita, 10) || 1);
            totale += pesoUnit * qta;
        }
    });

    return Math.round(totale * 100) / 100;
}

function risolviStanzaId(stanzaPassata) {
    const daPassata = estraiIdStanzaDaLink(stanzaPassata) || String(stanzaPassata || "").trim();
    if (daPassata) return daPassata;

    const daUrl = estraiIdStanzaDaLink(window.location.href);
    if (daUrl) return daUrl;

    const storageVal = localStorage.getItem("idStanzaPredefinita") || localStorage.getItem("stanzaIdAttuale") || localStorage.getItem("ultimaStanzaDnd") || "";
    const daStorage = estraiIdStanzaDaLink(storageVal) || storageVal.trim();
    if (daStorage) return daStorage;

    return "";
}

async function caricaGiocatoriStanza(database, stanzaId) {
    if (!database || !stanzaId) return [];
    const snap = await get(child(ref(database), `stanze/${stanzaId}`));
    const stanza = snap.val();
    if (!stanza) return [];

    const mappaPG = new Map();

    if (stanza.personaggi && typeof stanza.personaggi === "object") {
        Object.entries(stanza.personaggi).forEach(([chiave, pg]) => {
            if (!chiave || chiave === "Master") return;
            const dati = (pg && typeof pg === "object") ? pg : {};
            mappaPG.set(chiave, {
                chiaveFirebase: chiave,
                nomePG: dati.nomePG || chiave,
                classe: dati.classe || "",
                pesoAttuale: calcolaPesoTotalePG(dati)
            });
        });
    }

    if (stanza.giocatori && typeof stanza.giocatori === "object") {
        Object.entries(stanza.giocatori).forEach(([nome, ruolo]) => {
            if (!nome || nome === "Master" || ruolo === "Master") return;
            if (!mappaPG.has(nome)) {
                const dati = (stanza.personaggi && stanza.personaggi[nome]) || {};
                mappaPG.set(nome, {
                    chiaveFirebase: nome,
                    nomePG: dati.nomePG || nome,
                    classe: dati.classe || "",
                    pesoAttuale: calcolaPesoTotalePG(dati)
                });
            }
        });
    }

    return Array.from(mappaPG.values());
}

async function assegnaOggettoAPG(database, stanzaId, elencoChiaviPG, oggettoBase, quantita) {
    const qta = Math.max(1, parseInt(quantita, 10) || 1);
    const pesoUnit = Math.max(0, parseFloat(String(oggettoBase.peso ?? 0).replace(",", ".")) || 0);
    const caVal = parseInt(oggettoBase.ca ?? oggettoBase.bonusCA ?? 0, 10) || 0;
    const isConsumabile = String(oggettoBase.tipo || "").toLowerCase() === "consumabile";
    const effettoTipo = (isConsumabile && oggettoBase.effettoTipo === "curativo") ? "curativo" : "altro";
    const curaPF = effettoTipo === "curativo" ? Math.max(0, parseInt(oggettoBase.curaPF, 10) || 0) : 0;

    for (const chiavePG of elencoChiaviPG) {
        const pgPath = `stanze/${stanzaId}/personaggi/${chiavePG}`;
        const snap = await get(child(ref(database), pgPath));
        const datiPG = snap.val() || { nomePG: chiavePG };

        const zainoAttuale = normalizzaArrayZaino(datiPG.inventarioZaino || datiPG.inventario);
        const indiceEsistente = zainoAttuale.findIndex(
            item =>
                item.nome === oggettoBase.nome &&
                (parseFloat(item.peso) || 0) === pesoUnit &&
                (parseInt(item.ca, 10) || 0) === caVal &&
                (item.effettoTipo || "altro") === effettoTipo &&
                (parseInt(item.curaPF, 10) || 0) === curaPF
        );

        if (indiceEsistente >= 0) {
            const vecchiaQta = Math.max(1, parseInt(zainoAttuale[indiceEsistente].quantita, 10) || 1);
            zainoAttuale[indiceEsistente] = {
                ...zainoAttuale[indiceEsistente],
                quantita: vecchiaQta + qta,
                costo: oggettoBase.costo || zainoAttuale[indiceEsistente].costo || "",
                ca: caVal,
                effettoTipo,
                curaPF
            };
        } else {
            zainoAttuale.push({
                id: oggettoBase.id ? `${oggettoBase.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` : `item_${Date.now()}`,
                nome: oggettoBase.nome,
                tipo: oggettoBase.tipo || "Oggetto",
                effettoTipo,
                curaPF,
                peso: pesoUnit,
                quantita: qta,
                costo: oggettoBase.costo || "",
                descrizione: oggettoBase.descrizione || "",
                danno: oggettoBase.danno || "",
                ca: caVal
            });
        }

        const nuovoPesoAttuale = calcolaPesoTotalePG({
            ...datiPG,
            inventarioZaino: zainoAttuale
        });

        await update(ref(database, pgPath), {
            inventarioZaino: zainoAttuale,
            pesoAttuale: nuovoPesoAttuale
        });
    }
}

export function apriSchermataOggettiMaster(arg1, arg2) {
    let database = null;
    let stanzaId = "";

    if (arg1 && typeof arg1 === "object") {
        database = arg1;
        stanzaId = risolviStanzaId(arg2);
    } else {
        database = getDatabase();
        stanzaId = risolviStanzaId(arg1);
    }

    if (stanzaId) {
        localStorage.setItem("idStanzaPredefinita", stanzaId);
        localStorage.setItem("stanzaIdAttuale", stanzaId);
    }

    let catalogo = [...OGGETTI_INIZIALI];
    let giocatori = [];

    let modalOggetti = document.getElementById('modal-oggetti-master');

    const renderizzaCatalogo = (filtro = "") => {
        const contenitore = document.getElementById('contenitore-oggetti-master');
        if (!contenitore) return;

        const q = filtro.trim().toLowerCase();
        const filtrati = catalogo.filter(o =>
            !q ||
            o.nome.toLowerCase().includes(q) ||
            (o.tipo || "").toLowerCase().includes(q) ||
            (o.costo || "").toLowerCase().includes(q) ||
            (o.descrizione || "").toLowerCase().includes(q)
        );

        if (filtrati.length === 0) {
            contenitore.innerHTML = `<p style="color: #aaa;">Nessun oggetto trovato con questo filtro.</p>`;
            return;
        }

        contenitore.innerHTML = filtrati.map((obj, idx) => {
            const pesoUnit = Math.round((parseFloat(obj.peso) || 0) * 100) / 100;
            const caVal = parseInt(obj.ca ?? obj.bonusCA ?? 0, 10) || 0;
            const isConsumabile = String(obj.tipo || "").toLowerCase() === "consumabile";
            const isCurativo = isConsumabile && obj.effettoTipo === "curativo";
            const curaPF = isCurativo ? Math.max(0, parseInt(obj.curaPF, 10) || 0) : 0;

            return `
                <div class="oggetto-item" data-obj-id="${obj.id}" style="background: #2a2a2a; border: 1px solid #444; border-radius: 8px; padding: 14px; margin-bottom: 14px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                        <h3 style="color: #ff9900; margin: 0;">${getIconaTipo(obj.tipo)} ${obj.nome}</h3>
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            ${isCurativo ? `<span style="background: #173624; border: 1px solid #7bed9f; color: #7bed9f; padding: 3px 9px; border-radius: 4px; font-size: 13px; font-weight: bold;">💚 Curativo: +${curaPF} PF</span>` : (isConsumabile ? `<span style="background: #2d2d2d; border: 1px solid #777; color: #ccc; padding: 3px 9px; border-radius: 4px; font-size: 12px;">Effetto: Altro</span>` : "")}
                            ${caVal !== 0 ? `<span style="background: #2b2414; border: 1px solid #ffcc00; color: #ffcc00; padding: 3px 9px; border-radius: 4px; font-size: 13px; font-weight: bold;">CA: ${caVal >= 0 ? `+${caVal}` : caVal}</span>` : ""}
                            <span style="background: #1b2a38; border: 1px solid #66ccff; color: #66ccff; padding: 3px 9px; border-radius: 4px; font-size: 13px; font-weight: bold;">
                                Peso: ${pesoUnit} kg
                            </span>
                            <button type="button" class="btn-elimina-oggetto" data-obj-id="${obj.id}" title="Elimina oggetto dal catalogo"
                                    style="background: #8b2626; color: #fff; border: 1px solid #d9534f; border-radius: 4px; padding: 3px 9px; cursor: pointer; font-size: 12px; font-weight: bold;">
                                🗑️ Elimina
                            </button>
                        </div>
                    </div>
                    <p style="color: #ccc; font-size: 13px; margin: 6px 0;">
                        <b>Tipo:</b> ${obj.tipo || "Oggetto"} &bull; <b>Costo:</b> <span style="color: #ffcc00;">${obj.costo || "-"}</span>
                    </p>
                    ${obj.comeOttenere ? `<p style="color: #bbb; font-size: 13px; margin: 4px 0;"><b>Come si ottiene:</b> ${obj.comeOttenere}</p>` : ""}
                    <p style="color: #eee; font-size: 13px; margin: 6px 0 10px 0;">${obj.descrizione || ""}</p>

                    <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                        <label style="font-size: 13px; color: #ddd;">Quantità:
                            <input type="number" class="qta-oggetto-master" data-index="${idx}" min="1" value="1"
                                   style="width: 65px; padding: 5px; background: #181818; color: #fff; border: 1px solid #666; border-radius: 4px; margin-left: 4px;">
                        </label>
                        <button type="button" class="btn-assegna-oggetto" data-obj-id="${obj.id}"
                                style="background: #28a745; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; cursor: pointer; font-weight: bold;">
                            Assegna ai PG selezionati
                        </button>
                    </div>
                </div>
            `;
        }).join("");

        contenitore.querySelectorAll('.btn-elimina-oggetto').forEach(btn => {
            btn.addEventListener('click', () => {
                const objId = btn.dataset.objId;
                const oggettoScelto = catalogo.find(o => o.id === objId);
                if (!oggettoScelto) return;
                if (!confirm(`Vuoi eliminare "${oggettoScelto.nome}" dal catalogo?`)) return;

                catalogo = catalogo.filter(o => o.id !== objId);
                renderizzaCatalogo(document.getElementById('input-ricerca-oggetti')?.value || "");
            });
        });

        contenitore.querySelectorAll('.btn-assegna-oggetto').forEach(btn => {
            btn.addEventListener('click', async () => {
                const objId = btn.dataset.objId;
                const oggettoScelto = catalogo.find(o => o.id === objId);
                if (!oggettoScelto) return;

                const selezionati = Array.from(document.querySelectorAll('.chk-pg-destinatario:checked'))
                    .map(chk => chk.value);

                if (selezionati.length === 0) {
                    alert("Seleziona almeno un giocatore a cui assegnare l'oggetto!");
                    return;
                }

                const stanzaAttiva = risolviStanzaId(stanzaId);
                if (!database || !stanzaAttiva) {
                    alert("ID stanza non trovato! Inseriscilo nel campo 'ID Stanza' qui sopra.");
                    return;
                }

                const card = btn.closest('.oggetto-item');
                const inputQta = card ? card.querySelector('.qta-oggetto-master') : null;
                const qta = inputQta ? Math.max(1, parseInt(inputQta.value, 10) || 1) : 1;

                btn.disabled = true;
                btn.textContent = "Assegnazione...";
                try {
                    await assegnaOggettoAPG(database, stanzaAttiva, selezionati, oggettoScelto, qta);
                    giocatori = await caricaGiocatoriStanza(database, stanzaAttiva);
                    renderizzaListaPG();
                    const statoBox = document.getElementById('stato-assegnazione-master');
                    if (statoBox) {
                        statoBox.style.color = "#7bed9f";
                        statoBox.textContent = `Assegnato "${oggettoScelto.nome}" (x${qta}, ${Math.round((parseFloat(oggettoScelto.peso) || 0) * qta * 100) / 100} kg totali) a: ${selezionati.join(", ")}.`;
                    }
                } catch (err) {
                    console.error("Errore assegnazione oggetto:", err);
                    alert("Errore durante l'assegnazione dell'oggetto: " + err.message);
                } finally {
                    btn.disabled = false;
                    btn.textContent = "Assegna ai PG selezionati";
                }
            });
        });
    };

    const renderizzaListaPG = () => {
        const boxPG = document.getElementById('lista-pg-assegnazione');
        const inputStanza = document.getElementById('input-stanza-master');
        if (inputStanza && inputStanza.value !== stanzaId) {
            inputStanza.value = stanzaId;
        }
        if (!boxPG) return;

        if (!stanzaId) {
            boxPG.innerHTML = `<span style="color: #ff9999; font-size: 13px;">Nessun ID stanza rilevato. Inserisci l'ID stanza qui sopra e premi "Aggiorna PG".</span>`;
            return;
        }

        if (giocatori.length === 0) {
            boxPG.innerHTML = `<span style="color: #aaa; font-size: 13px;">Nessun PG trovato nella stanza <b>${stanzaId}</b>. Verifica che i giocatori siano entrati o abbiano creato il PG, poi clicca "Aggiorna PG".</span>`;
            return;
        }

        boxPG.innerHTML = giocatori.map(g => `
            <label style="display: inline-flex; align-items: center; gap: 6px; background: #1e1e1e; border: 1px solid #555; border-radius: 5px; padding: 6px 10px; cursor: pointer; font-size: 13px;">
                <input type="checkbox" class="chk-pg-destinatario" value="${g.chiaveFirebase}">
                <span><b>${g.nomePG}</b>${g.classe ? ` (${g.classe})` : ""}</span>
                <span style="color: #66ccff; font-size: 11px;">[${g.pesoAttuale} kg]</span>
            </label>
        `).join("");
    };

    if (!modalOggetti) {
        modalOggetti = document.createElement('div');
        modalOggetti.id = 'modal-oggetti-master';
        modalOggetti.style.cssText = `
            position: fixed; top: 6%; left: 8%; width: 84%; height: 88%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 25px rgba(0,0,0,0.85); z-index: 1000; overflow-y: auto;
            font-family: sans-serif; box-sizing: border-box;
        `;

        modalOggetti.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 style="margin: 0; color: #ffcc00;">Catalogo e Assegnazione Oggetti (Solo Master)</h2>
                <button id="chiudi-oggetti-master" style="background: #d9534f; color: white; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>

            <div style="background: #2a2416; border: 1.5px solid #ffcc00; border-radius: 8px; padding: 12px 14px; margin-top: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px;">
                        <b style="color: #ffcc00; font-size: 14px;">1. Seleziona PG:</b>
                        <label style="font-size: 12px; color: #ccc;">Stanza:
                            <input type="text" id="input-stanza-master" placeholder="ID stanza"
                                   style="width: 130px; padding: 3px 6px; background: #181818; color: #fff; border: 1px solid #666; border-radius: 4px; margin-left: 4px;">
                        </label>
                    </div>
                    <div style="display: flex; gap: 6px;">
                        <button type="button" id="btn-seleziona-tutti-pg" style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 3px 8px; font-size: 12px; cursor: pointer;">Tutti</button>
                        <button type="button" id="btn-deseleziona-tutti-pg" style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 3px 8px; font-size: 12px; cursor: pointer;">Nessuno</button>
                        <button type="button" id="btn-aggiorna-pg" style="background: #333; color: #66ccff; border: 1px solid #66ccff; border-radius: 4px; padding: 3px 8px; font-size: 12px; cursor: pointer;">Aggiorna PG</button>
                    </div>
                </div>
                <div id="lista-pg-assegnazione" style="display: flex; flex-wrap: wrap; gap: 8px;">
                    <span style="color: #aaa; font-size: 13px;">Caricamento giocatori...</span>
                </div>
                <div id="stato-assegnazione-master" style="margin-top: 8px; font-size: 13px; color: #7bed9f;"></div>
            </div>

            <div style="background: #282828; border: 1px solid #444; border-radius: 8px; padding: 12px 14px; margin-top: 14px;">
                <b style="color: #ff9900; font-size: 14px; display: block; margin-bottom: 8px;">2. Crea un nuovo oggetto con costo, peso, CA ed effetto:</b>
                <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                    <input type="text" id="nuovo-obj-nome" placeholder="Nome oggetto (es. Pozione Cura)" style="flex: 1.2; min-width: 150px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                    <select id="nuovo-obj-tipo" style="padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                        <option value="Oggetto">Oggetto</option>
                        <option value="Arma">Arma</option>
                        <option value="Scudo">Scudo</option>
                        <option value="Armatura">Armatura</option>
                        <option value="Amuleto">Amuleto</option>
                        <option value="Consumabile">Consumabile</option>
                    </select>
                    <select id="nuovo-obj-effetto-tipo" style="display: none; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #7bed9f;">
                        <option value="altro">Effetto: Altro</option>
                        <option value="curativo">Effetto: Curativo</option>
                    </select>
                    <input type="number" id="nuovo-obj-cura" min="0" step="1" placeholder="PF curati" style="display: none; width: 105px; padding: 7px; border-radius: 4px; border: 1px solid #7bed9f; background: #14261c; color: #7bed9f;">
                    <input type="text" id="nuovo-obj-costo" placeholder="Costo (es. 25 Oro)" style="width: 120px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #ffcc00;">
                    <input type="number" id="nuovo-obj-peso" step="0.1" min="0" placeholder="Peso (kg)" style="width: 95px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                    <input type="number" id="nuovo-obj-ca" step="1" placeholder="CA (+1 / 0)" style="width: 95px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #ffcc00;">
                    <input type="text" id="nuovo-obj-desc" placeholder="Descrizione / effetti" style="flex: 1.5; min-width: 170px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                    <button type="button" id="btn-aggiungi-obj-catalogo" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 7px 12px; cursor: pointer; font-weight: bold;">+ Aggiungi al catalogo</button>
                </div>
            </div>

            <div style="margin: 14px 0;">
                <input type="text" id="input-ricerca-oggetti" placeholder="Cerca un oggetto (es. Spada, Pozione, Armatura, Oro...)" style="width: 100%; padding: 10px; font-size: 15px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>

            <div id="contenitore-oggetti-master"></div>
        `;

        document.body.appendChild(modalOggetti);

        const selectTipo = document.getElementById('nuovo-obj-tipo');
        const selectEffetto = document.getElementById('nuovo-obj-effetto-tipo');
        const inputCura = document.getElementById('nuovo-obj-cura');

        const aggiornaVisibilitaEffetto = () => {
            const isConsumabile = selectTipo?.value === 'Consumabile';
            if (selectEffetto) {
                selectEffetto.style.display = isConsumabile ? 'inline-block' : 'none';
                if (!isConsumabile) selectEffetto.value = 'altro';
            }
            const isCurativo = isConsumabile && selectEffetto?.value === 'curativo';
            if (inputCura) {
                inputCura.style.display = isCurativo ? 'inline-block' : 'none';
                if (!isCurativo) inputCura.value = '';
            }
        };

        selectTipo?.addEventListener('change', aggiornaVisibilitaEffetto);
        selectEffetto?.addEventListener('change', aggiornaVisibilitaEffetto);

        document.getElementById('chiudi-oggetti-master').addEventListener('click', () => {
            modalOggetti.style.display = 'none';
        });

        document.getElementById('btn-seleziona-tutti-pg').addEventListener('click', () => {
            document.querySelectorAll('.chk-pg-destinatario').forEach(c => { c.checked = true; });
        });

        document.getElementById('btn-deseleziona-tutti-pg').addEventListener('click', () => {
            document.querySelectorAll('.chk-pg-destinatario').forEach(c => { c.checked = false; });
        });

        document.getElementById('btn-aggiorna-pg').addEventListener('click', async () => {
            const valInput = document.getElementById('input-stanza-master')?.value.trim();
            if (valInput) {
                stanzaId = estraiIdStanzaDaLink(valInput) || valInput;
                localStorage.setItem("idStanzaPredefinita", stanzaId);
                localStorage.setItem("stanzaIdAttuale", stanzaId);
            }
            giocatori = await caricaGiocatoriStanza(database, stanzaId);
            renderizzaListaPG();
        });

        document.getElementById('btn-aggiungi-obj-catalogo').addEventListener('click', () => {
            const nomeInput = document.getElementById('nuovo-obj-nome');
            const tipoInput = document.getElementById('nuovo-obj-tipo');
            const effettoInput = document.getElementById('nuovo-obj-effetto-tipo');
            const curaInput = document.getElementById('nuovo-obj-cura');
            const costoInput = document.getElementById('nuovo-obj-costo');
            const pesoInput = document.getElementById('nuovo-obj-peso');
            const caInput = document.getElementById('nuovo-obj-ca');
            const descInput = document.getElementById('nuovo-obj-desc');

            const nome = (nomeInput?.value || "").trim();
            if (!nome) {
                alert("Inserisci il nome dell'oggetto.");
                return;
            }
            const tipo = tipoInput?.value || "Oggetto";
            const isConsumabile = tipo === "Consumabile";
            const effettoTipo = (isConsumabile && effettoInput?.value === "curativo") ? "curativo" : "altro";
            const curaPF = effettoTipo === "curativo" ? Math.max(0, parseInt(curaInput?.value, 10) || 0) : 0;
            const costo = (costoInput?.value || "").trim() || "-";
            const peso = Math.max(0, parseFloat(String(pesoInput?.value ?? 0).replace(",", ".")) || 0);
            const ca = parseInt(String(caInput?.value ?? 0), 10) || 0;
            const descrizione = (descInput?.value || "").trim();

            catalogo.unshift({
                id: `custom_${Date.now()}`,
                nome,
                tipo,
                effettoTipo,
                curaPF,
                costo,
                peso,
                ca,
                descrizione
            });

            if (nomeInput) nomeInput.value = "";
            if (tipoInput) tipoInput.value = "Oggetto";
            if (effettoInput) effettoInput.value = "altro";
            if (curaInput) curaInput.value = "";
            if (costoInput) costoInput.value = "";
            if (pesoInput) pesoInput.value = "";
            if (caInput) caInput.value = "";
            if (descInput) descInput.value = "";
            aggiornaVisibilitaEffetto();

            renderizzaCatalogo(document.getElementById('input-ricerca-oggetti')?.value || "");
        });

        document.getElementById('input-ricerca-oggetti').addEventListener('input', (e) => {
            renderizzaCatalogo(e.target.value);
        });
    } else {
        modalOggetti.style.display = 'block';
    }

    const inputStanzaEl = document.getElementById('input-stanza-master');
    if (inputStanzaEl) inputStanzaEl.value = stanzaId;

    renderizzaCatalogo(document.getElementById('input-ricerca-oggetti')?.value || "");
    caricaGiocatoriStanza(database, stanzaId).then(lista => {
        giocatori = lista;
        renderizzaListaPG();
    });
}
