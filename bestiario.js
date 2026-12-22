// bestiario.js - Gestisce il bestiario (creatures/NPC) con ricerca, filtri e sincronizzazione opzionale

import { ref, get, set, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const BESTIARIO_BASE = [
    {
        id: "goblin-predone",
        nome: "Goblin Predone",
        gradoSfida: "GS 1/4",
        tipo: "Umanoide",
        taglia: "Piccola",
        ca: 15,
        pf: 7,
        velocita: "9 m",
        attacchi: "Scimitarra (+4, 1d6+2) / Arco corto (+4, 1d6+2)",
        note: "Usa Azione Bonus per Disimpegnarsi o Nascondersi; preferisce imboscate."
    },
    {
        id: "scheletro-guardia",
        nome: "Scheletro Guardia",
        gradoSfida: "GS 1/4",
        tipo: "Non morto",
        taglia: "Media",
        ca: 13,
        pf: 13,
        velocita: "9 m",
        attacchi: "Spada corta (+4, 1d6+2) / Arco corto (+4, 1d6+2)",
        note: "Vulnerabile ai danni contundenti; immune a veleno e sfinimento."
    },
    {
        id: "lupo-delle-nevi",
        nome: "Lupo delle Nevi",
        gradoSfida: "GS 1/2",
        tipo: "Bestia",
        taglia: "Grande",
        ca: 13,
        pf: 26,
        velocita: "15 m",
        attacchi: "Morso (+5, 2d4+3, TS Forza CD 13 o Prono)",
        note: "Tattiche di branco: vantaggio ai tiri per colpire se un alleato è adiacente."
    },
    {
        id: "mago-rinnegato",
        nome: "Mago Rinnegato",
        gradoSfida: "GS 3",
        tipo: "Umanoide",
        taglia: "Media",
        ca: "12 (15 con Armatura Magica)",
        pf: 40,
        velocita: "9 m",
        attacchi: "Dardo Incantato / Palla di Fuoco (CD 14)",
        note: "Bersaglio prioritario per interruzioni di concentrazione."
    }
];

let bestiarioLocale = [...BESTIARIO_BASE];
let mostroSelezionatoId = BESTIARIO_BASE[0]?.id || null;

function normalizzaMostro(raw, idx = 0) {
    const id = raw?.id || `mostro-${idx}-${Date.now()}`;
    return {
        id,
        nome: String(raw?.nome || "Creatura senza nome"),
        gradoSfida: String(raw?.gradoSfida || raw?.gs || "GS ?"),
        tipo: String(raw?.tipo || "Altro"),
        taglia: String(raw?.taglia || "Media"),
        ca: String(raw?.ca ?? 10),
        pf: String(raw?.pf ?? 10),
        velocita: String(raw?.velocita || "9 m"),
        attacchi: String(raw?.attacchi || "—"),
        note: String(raw?.note || "")
    };
}

function renderizzaDettaglioMostro(container, mostro) {
    if (!container) return;
    if (!mostro) {
        container.innerHTML = `<div style="color:#aaa;">Seleziona una creatura dall'elenco per visualizzare le statistiche.</div>`;
        return;
    }

    container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; border-bottom:1px solid #444; padding-bottom:10px; margin-bottom:12px;">
            <div>
                <h3 style="margin:0; font-size:20px; text-align:left;">${mostro.nome}</h3>
                <div style="color:#bbb; font-size:13px; margin-top:4px; text-align:left;">${mostro.taglia} ${mostro.tipo}</div>
            </div>
            <span style="background:#333; color:#ffcc00; border:1px solid #555; border-radius:4px; padding:3px 9px; font-size:12px; white-space:nowrap;">${mostro.gradoSfida}</span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px; margin-bottom:14px;">
            <div style="background:#2b2b2b; border:1px solid #444; border-radius:6px; padding:10px;">
                <div style="color:#aaa; font-size:12px;">CA</div>
                <div style="font-size:16px; font-weight:bold; margin-top:2px;">${mostro.ca}</div>
            </div>
            <div style="background:#2b2b2b; border:1px solid #444; border-radius:6px; padding:10px;">
                <div style="color:#aaa; font-size:12px;">PF</div>
                <div style="font-size:16px; font-weight:bold; margin-top:2px;">${mostro.pf}</div>
            </div>
            <div style="background:#2b2b2b; border:1px solid #444; border-radius:6px; padding:10px;">
                <div style="color:#aaa; font-size:12px;">Velocità</div>
                <div style="font-size:16px; font-weight:bold; margin-top:2px;">${mostro.velocita}</div>
            </div>
        </div>

        <div style="margin-bottom:12px;">
            <div style="color:#ffcc00; font-size:13px; font-weight:bold; margin-bottom:4px;">Attacchi e Azioni</div>
            <div style="background:#2b2b2b; border:1px solid #444; border-radius:6px; padding:10px; font-size:14px; line-height:1.45;">${mostro.attacchi}</div>
        </div>

        <div>
            <div style="color:#ffcc00; font-size:13px; font-weight:bold; margin-bottom:4px;">Note tattiche</div>
            <div style="background:#2b2b2b; border:1px solid #444; border-radius:6px; padding:10px; font-size:14px; line-height:1.45; color:#ddd;">${mostro.note || "Nessuna nota aggiuntiva."}</div>
        </div>
    `;
}

function aggiornaListaBestiario(modal, isMaster, onInviaInChat) {
    const ricerca = (document.getElementById('ricerca-bestiario')?.value || "").trim().toLowerCase();
    const filtroTipo = document.getElementById('filtro-tipo-bestiario')?.value || "tutti";
    const listaEl = document.getElementById('lista-bestiario');
    const dettaglioEl = document.getElementById('dettaglio-bestiario');

    if (!listaEl) return;

    const filtrati = bestiarioLocale.filter((m) => {
        const matchTipo = filtroTipo === "tutti" || m.tipo.toLowerCase() === filtroTipo.toLowerCase();
        const testo = `${m.nome} ${m.tipo} ${m.gradoSfida} ${m.note}`.toLowerCase();
        const matchTesto = !ricerca || testo.includes(ricerca);
        return matchTipo && matchTesto;
    });

    if (!filtrati.some((m) => m.id === mostroSelezionatoId)) {
        mostroSelezionatoId = filtrati[0]?.id || null;
    }

    listaEl.innerHTML = "";
    if (filtrati.length === 0) {
        listaEl.innerHTML = `<div style="color:#aaa; padding:10px;">Nessuna creatura trovata.</div>`;
        renderizzaDettaglioMostro(dettaglioEl, null);
        return;
    }

    filtrati.forEach((mostro) => {
        const attivo = mostro.id === mostroSelezionatoId;
        const item = document.createElement('button');
        item.type = "button";
        item.style.cssText = `
            width:100%; text-align:left; padding:10px 12px; border-radius:6px; cursor:pointer;
            border:1px solid ${attivo ? "#ffcc00" : "#444"};
            background:${attivo ? "#3a3522" : "#2b2b2b"};
            color:#fff; display:flex; justify-content:space-between; align-items:center; gap:8px;
            box-sizing:border-box;
        `;
        item.innerHTML = `
            <span style="font-weight:bold; font-size:14px;">${mostro.nome}</span>
            <span style="color:#ffcc00; font-size:12px; white-space:nowrap;">${mostro.gradoSfida}</span>
        `;
        item.addEventListener('click', () => {
            mostroSelezionatoId = mostro.id;
            aggiornaListaBestiario(modal, isMaster, onInviaInChat);
        });
        listaEl.appendChild(item);
    });

    const selezionato = bestiarioLocale.find((m) => m.id === mostroSelezionatoId) || null;
    renderizzaDettaglioMostro(dettaglioEl, selezionato);

    const btnInvia = document.getElementById('invia-mostro-chat');
    if (btnInvia) {
        btnInvia.disabled = !selezionato;
        btnInvia.onclick = () => {
            if (!selezionato || typeof onInviaInChat !== "function") return;
            onInviaInChat(
                `[Bestiario] ${selezionato.nome} (${selezionato.gradoSfida}) — CA ${selezionato.ca}, PF ${selezionato.pf}, Vel ${selezionato.velocita}. ${selezionato.attacchi}`
            );
        };
    }

    const formCreazione = document.getElementById('form-nuovo-mostro');
    if (formCreazione) {
        formCreazione.style.display = isMaster ? "grid" : "none";
    }
}

export async function sincronizzaBestiarioDaDB(database, stanzaId) {
    if (!database || !stanzaId) return bestiarioLocale;
    const snap = await get(ref(database, `stanze/${stanzaId}/bestiario`));
    if (snap.exists()) {
        const val = snap.val();
        const lista = Array.isArray(val) ? val : Object.values(val || {});
        if (lista.length > 0) {
            bestiarioLocale = lista.map((item, idx) => normalizzaMostro(item, idx));
            mostroSelezionatoId = bestiarioLocale[0].id;
        }
    }
    return bestiarioLocale;
}

export function salvaBestiarioSuDB(database, stanzaId) {
    if (!database || !stanzaId) return Promise.resolve();
    const payload = {};
    bestiarioLocale.forEach((m) => {
        payload[m.id] = m;
    });
    return set(ref(database, `stanze/${stanzaId}/bestiario`), payload);
}

export function apriSchermataBestiario(database, stanzaId, isMaster = false, onInviaInChat = null) {
    let modal = document.getElementById('modal-bestiario');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modal-bestiario';
        modal.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; display: flex; flex-direction: column;
            font-family: sans-serif; text-align: left; box-sizing: border-box;
        `;

        modal.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 style="margin: 0; text-align: left;">Bestiario</h2>
                <div style="display:flex; gap:8px; align-items:center;">
                    <button id="invia-mostro-chat" style="background: #333; color: #ffcc00; border: 1px solid #555; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Condividi in chat</button>
                    <button id="chiudi-bestiario" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
                </div>
            </div>

            <div style="margin: 14px 0; display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                <input id="ricerca-bestiario" type="text" placeholder="Cerca per nome, GS o note..." style="flex: 1; min-width: 200px; padding: 8px 10px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff; box-sizing: border-box;" />
                <select id="filtro-tipo-bestiario" style="padding: 8px 10px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff;">
                    <option value="tutti">Tutti i tipi</option>
                    <option value="Umanoide">Umanoide</option>
                    <option value="Non morto">Non morto</option>
                    <option value="Bestia">Bestia</option>
                    <option value="Altro">Altro</option>
                </select>
            </div>

            <div style="flex: 1; display: grid; grid-template-columns: 280px 1fr; gap: 16px; min-height: 0;">
                <div id="lista-bestiario" style="overflow-y: auto; display: flex; flex-direction: column; gap: 8px; padding-right: 4px;"></div>
                <div style="display: flex; flex-direction: column; gap: 12px; overflow-y: auto; border: 1px solid #444; border-radius: 8px; padding: 14px; background: #262626;">
                    <div id="dettaglio-bestiario"></div>
                    <form id="form-nuovo-mostro" style="display: none; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; border-top: 1px solid #444; padding-top: 12px;">
                        <input id="nuovo-nome" type="text" placeholder="Nome creatura" required style="padding:7px; border-radius:4px; border:1px solid #555; background:#333; color:#fff;" />
                        <input id="nuovo-gs" type="text" placeholder="GS (es. 2)" style="padding:7px; border-radius:4px; border:1px solid #555; background:#333; color:#fff;" />
                        <input id="nuovo-tipo" type="text" placeholder="Tipo (es. Umanoide)" style="padding:7px; border-radius:4px; border:1px solid #555; background:#333; color:#fff;" />
                        <input id="nuovo-ca-pf" type="text" placeholder="CA / PF (es. 14 / 32)" style="padding:7px; border-radius:4px; border:1px solid #555; background:#333; color:#fff;" />
                        <input id="nuovo-attacchi" type="text" placeholder="Attacchi principali" style="grid-column: span 2; padding:7px; border-radius:4px; border:1px solid #555; background:#333; color:#fff;" />
                        <button type="submit" style="grid-column: span 2; background:#333; color:#fff; border:1px solid #555; padding:8px; border-radius:4px; cursor:pointer;">Aggiungi al Bestiario</button>
                    </form>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('chiudi-bestiario').addEventListener('click', () => {
            modal.style.display = 'none';
        });

        document.getElementById('ricerca-bestiario').addEventListener('input', () => {
            aggiornaListaBestiario(modal, modal.dataset.isMaster === "true", modal._onInviaInChat);
        });

        document.getElementById('filtro-tipo-bestiario').addEventListener('change', () => {
            aggiornaListaBestiario(modal, modal.dataset.isMaster === "true", modal._onInviaInChat);
        });

        document.getElementById('form-nuovo-mostro').addEventListener('submit', (e) => {
            e.preventDefault();
            if (modal.dataset.isMaster !== "true") return;

            const nome = document.getElementById('nuovo-nome').value.trim();
            if (!nome) return;

            const gsRaw = document.getElementById('nuovo-gs').value.trim();
            const tipo = document.getElementById('nuovo-tipo').value.trim() || "Altro";
            const caPf = document.getElementById('nuovo-ca-pf').value.trim();
            const [caParte, pfParte] = caPf.split("/").map((s) => s?.trim());
            const attacchi = document.getElementById('nuovo-attacchi').value.trim() || "—";

            const nuovo = normalizzaMostro({
                id: `custom-${Date.now()}`,
                nome,
                gradoSfida: gsRaw ? (gsRaw.toLowerCase().startsWith("gs") ? gsRaw : `GS ${gsRaw}`) : "GS ?",
                tipo,
                ca: caParte || "10",
                pf: pfParte || "10",
                attacchi
            });

            bestiarioLocale = [nuovo, ...bestiarioLocale];
            mostroSelezionatoId = nuovo.id;

            const db = modal._database;
            const room = modal.dataset.stanzaId;
            if (db && room) {
                update(ref(db, `stanze/${room}/bestiario`), { [nuovo.id]: nuovo }).catch(() => {});
            }

            e.target.reset();
            aggiornaListaBestiario(modal, true, modal._onInviaInChat);
        });
    }

    modal._database = database || null;
    modal._onInviaInChat = onInviaInChat;
    modal.dataset.stanzaId = stanzaId || "";
    modal.dataset.isMaster = isMaster ? "true" : "false";
    modal.style.display = 'flex';

    aggiornaListaBestiario(modal, isMaster, onInviaInChat);

    if (database && stanzaId) {
        sincronizzaBestiarioDaDB(database, stanzaId)
            .then(() => {
                if (modal.style.display !== 'none') {
                    aggiornaListaBestiario(modal, isMaster, onInviaInChat);
                }
            })
            .catch(() => {});
    }
}

export function esportaBestiarioSnapshot() {
    return bestiarioLocale.map((m) => ({ ...m }));
}

export function importaBestiarioSnapshot(snapshot) {
    if (!Array.isArray(snapshot) || snapshot.length === 0) return;
    bestiarioLocale = snapshot.map((item, idx) => normalizzaMostro(item, idx));
    mostroSelezionatoId = bestiarioLocale[0].id;
}
