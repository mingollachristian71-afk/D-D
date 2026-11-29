// oggetti-master.js - Gestisce il catalogo oggetti, creazione rapida e assegnazione con peso ai PG su Firebase

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const OGGETTI_INIZIALI = [
    {
        id: "spada_lunga_acciaio",
        nome: "Spada Lunga d'Acciaio",
        tipo: "Arma",
        peso: 1.5,
        costo: "15 Oro",
        danno: "1d8 taglienti",
        comeOttenere: "Fabbro, armeria o bottino di guardia.",
        descrizione: "Una lama bilanciata a una o due mani. Pesa 1,5 kg."
    },
    {
        id: "pozione_guarigione_maggiore",
        nome: "Pozione di Guarigione Maggiore",
        tipo: "Consumabile",
        peso: 0.5,
        costo: "50 Oro",
        comeOttenere: "Acquistabile negli empori cittadini o trovata nei forzieri.",
        descrizione: "Ripristina 4d4 + 4 Punti Vita all'istante. Pesa 0,5 kg."
    }
];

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

async function caricaGiocatoriStanza(database, stanzaId) {
    if (!database || !stanzaId) return [];
    const snap = await get(child(ref(database), `stanze/${stanzaId}`));
    const stanza = snap.val();
    if (!stanza) return [];

    const nomiSet = new Set();
    if (stanza.personaggi && typeof stanza.personaggi === "object") {
        Object.keys(stanza.personaggi).forEach(nome => {
            if (nome && nome !== "Master") nomiSet.add(nome);
        });
    }
    if (stanza.giocatori && typeof stanza.giocatori === "object") {
        Object.entries(stanza.giocatori).forEach(([nome, ruolo]) => {
            if (nome && nome !== "Master" && ruolo !== "Master") nomiSet.add(nome);
        });
    }

    return Array.from(nomiSet).map(nome => {
        const pg = (stanza.personaggi && stanza.personaggi[nome]) || {};
        return {
            nomeGiocatore: nome,
            nomePG: pg.nomePG || nome,
            classe: pg.classe || "",
            pesoAttuale: calcolaPesoTotalePG(pg)
        };
    });
}

async function assegnaOggettoAPG(database, stanzaId, elencoNomiPG, oggettoBase, quantita) {
    const qta = Math.max(1, parseInt(quantita, 10) || 1);
    const pesoUnit = Math.max(0, parseFloat(String(oggettoBase.peso ?? 0).replace(",", ".")) || 0);

    for (const nomePG of elencoNomiPG) {
        const pgPath = `stanze/${stanzaId}/personaggi/${nomePG}`;
        const snap = await get(child(ref(database), pgPath));
        const datiPG = snap.val() || { nomePG };

        const zainoAttuale = normalizzaArrayZaino(datiPG.inventarioZaino || datiPG.inventario);
        const indiceEsistente = zainoAttuale.findIndex(
            item => item.nome === oggettoBase.nome && (parseFloat(item.peso) || 0) === pesoUnit
        );

        if (indiceEsistente >= 0) {
            const vecchiaQta = Math.max(1, parseInt(zainoAttuale[indiceEsistente].quantita, 10) || 1);
            zainoAttuale[indiceEsistente] = {
                ...zainoAttuale[indiceEsistente],
                quantita: vecchiaQta + qta
            };
        } else {
            zainoAttuale.push({
                id: oggettoBase.id ? `${oggettoBase.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` : `item_${Date.now()}`,
                nome: oggettoBase.nome,
                tipo: oggettoBase.tipo || "Oggetto",
                peso: pesoUnit,
                quantita: qta,
                descrizione: oggettoBase.descrizione || "",
                danno: oggettoBase.danno || "",
                ca: oggettoBase.ca || ""
            });
        }

        const datiAggiornatiPerCalcolo = {
            ...datiPG,
            inventarioZaino: zainoAttuale
        };
        const nuovoPesoAttuale = calcolaPesoTotalePG(datiAggiornatiPerCalcolo);

        await update(ref(database, pgPath), {
            inventarioZaino: zainoAttuale,
            pesoAttuale: nuovoPesoAttuale
        });
    }
}

export function apriSchermataOggettiMaster(arg1, arg2) {
    let database = null;
    let stanzaId = null;

    if (arg1 && typeof arg1 === "object" && typeof arg2 === "string") {
        database = arg1;
        stanzaId = arg2;
    } else {
        database = getDatabase();
        stanzaId = new URLSearchParams(window.location.search).get("stanza");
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
            (o.descrizione || "").toLowerCase().includes(q)
        );

        if (filtrati.length === 0) {
            contenitore.innerHTML = `<p style="color: #aaa;">Nessun oggetto trovato con questo filtro.</p>`;
            return;
        }

        contenitore.innerHTML = filtrati.map((obj, idx) => {
            const pesoTotEsempio = Math.round((obj.peso || 0) * 100) / 100;
            return `
                <div class="oggetto-item" data-obj-id="${obj.id}" style="background: #2a2a2a; border: 1px solid #444; border-radius: 8px; padding: 14px; margin-bottom: 14px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                        <h3 style="color: #ff9900; margin: 0;">${getIconaTipo(obj.tipo)} ${obj.nome}</h3>
                        <span style="background: #1b2a38; border: 1px solid #66ccff; color: #66ccff; padding: 3px 9px; border-radius: 4px; font-size: 13px; font-weight: bold;">
                            Peso: ${pesoTotEsempio} kg
                        </span>
                    </div>
                    <p style="color: #ccc; font-size: 13px; margin: 6px 0;"><b>Tipo:</b> ${obj.tipo || "Oggetto"} &bull; <b>Costo:</b> ${obj.costo || "-"}</p>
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

                const card = btn.closest('.oggetto-item');
                const inputQta = card ? card.querySelector('.qta-oggetto-master') : null;
                const qta = inputQta ? Math.max(1, parseInt(inputQta.value, 10) || 1) : 1;

                if (!database || !stanzaId) {
                    alert("Stanza o database non trovati nell'URL.");
                    return;
                }

                btn.disabled = true;
                btn.textContent = "Assegnazione...";
                try {
                    await assegnaOggettoAPG(database, stanzaId, selezionati, oggettoScelto, qta);
                    giocatori = await caricaGiocatoriStanza(database, stanzaId);
                    renderizzaListaPG();
                    const statoBox = document.getElementById('stato-assegnazione-master');
                    if (statoBox) {
                        statoBox.style.color = "#7bed9f";
                        statoBox.textContent = `Assegnato "${oggettoScelto.nome}" (x${qta}, ${Math.round(oggettoScelto.peso * qta * 100) / 100} kg totali) a: ${selezionati.join(", ")}.`;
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
        if (!boxPG) return;

        if (!stanzaId) {
            boxPG.innerHTML = `<span style="color: #ff9999; font-size: 13px;">Nessun ID stanza trovato nell'URL (?stanza=...).</span>`;
            return;
        }

        if (giocatori.length === 0) {
            boxPG.innerHTML = `<span style="color: #aaa; font-size: 13px;">Nessun giocatore presente nella stanza al momento.</span>`;
            return;
        }

        boxPG.innerHTML = giocatori.map(g => `
            <label style="display: inline-flex; align-items: center; gap: 6px; background: #1e1e1e; border: 1px solid #555; border-radius: 5px; padding: 6px 10px; cursor: pointer; font-size: 13px;">
                <input type="checkbox" class="chk-pg-destinatario" value="${g.nomeGiocatore}">
                <span><b>${g.nomePG}</b> (${g.nomeGiocatore})</span>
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

            <!-- Selezione PG destinatari -->
            <div style="background: #2a2416; border: 1.5px solid #ffcc00; border-radius: 8px; padding: 12px 14px; margin-top: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                    <b style="color: #ffcc00; font-size: 14px;">1. Seleziona uno o più PG destinatari:</b>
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

            <!-- Crea oggetto rapido con peso -->
            <div style="background: #282828; border: 1px solid #444; border-radius: 8px; padding: 12px 14px; margin-top: 14px;">
                <b style="color: #ff9900; font-size: 14px; display: block; margin-bottom: 8px;">2. Oppure crea un nuovo oggetto con peso:</b>
                <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                    <input type="text" id="nuovo-obj-nome" placeholder="Nome oggetto (es. Scudo di Ferro)" style="flex: 1; min-width: 160px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                    <select id="nuovo-obj-tipo" style="padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                        <option value="Oggetto">Oggetto</option>
                        <option value="Arma">Arma</option>
                        <option value="Scudo">Scudo</option>
                        <option value="Armatura">Armatura</option>
                        <option value="Amuleto">Amuleto</option>
                        <option value="Consumabile">Consumabile</option>
                    </select>
                    <input type="number" id="nuovo-obj-peso" step="0.1" min="0" placeholder="Peso (kg)" style="width: 105px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                    <input type="text" id="nuovo-obj-desc" placeholder="Descrizione / effetti" style="flex: 1.5; min-width: 180px; padding: 7px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
                    <button type="button" id="btn-aggiungi-obj-catalogo" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 7px 12px; cursor: pointer; font-weight: bold;">+ Aggiungi al catalogo</button>
                </div>
            </div>

            <!-- Barra di ricerca -->
            <div style="margin: 14px 0;">
                <input type="text" id="input-ricerca-oggetti" placeholder="Cerca un oggetto (es. Spada, Pozione, Armatura...)" style="width: 100%; padding: 10px; font-size: 15px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>

            <!-- Contenitore delle voci -->
            <div id="contenitore-oggetti-master"></div>
        `;

        document.body.appendChild(modalOggetti);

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
            giocatori = await caricaGiocatoriStanza(database, stanzaId);
            renderizzaListaPG();
        });

        document.getElementById('btn-aggiungi-obj-catalogo').addEventListener('click', () => {
            const nomeInput = document.getElementById('nuovo-obj-nome');
            const tipoInput = document.getElementById('nuovo-obj-tipo');
            const pesoInput = document.getElementById('nuovo-obj-peso');
            const descInput = document.getElementById('nuovo-obj-desc');

            const nome = (nomeInput?.value || "").trim();
            if (!nome) {
                alert("Inserisci il nome dell'oggetto.");
                return;
            }
            const peso = Math.max(0, parseFloat(String(pesoInput?.value ?? 0).replace(",", ".")) || 0);
            const tipo = tipoInput?.value || "Oggetto";
            const descrizione = (descInput?.value || "").trim();

            catalogo.unshift({
                id: `custom_${Date.now()}`,
                nome,
                tipo,
                peso,
                costo: "-",
                descrizione
            });

            if (nomeInput) nomeInput.value = "";
            if (pesoInput) pesoInput.value = "";
            if (descInput) descInput.value = "";

            renderizzaCatalogo(document.getElementById('input-ricerca-oggetti')?.value || "");
        });

        document.getElementById('input-ricerca-oggetti').addEventListener('input', (e) => {
            renderizzaCatalogo(e.target.value);
        });
    } else {
        modalOggetti.style.display = 'block';
    }

    renderizzaCatalogo(document.getElementById('input-ricerca-oggetti')?.value || "");
    caricaGiocatoriStanza(database, stanzaId).then(lista => {
        giocatori = lista;
        renderizzaListaPG();
    });
}
