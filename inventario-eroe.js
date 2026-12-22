// inventario.js - Gestisce inventario, peso trasportato, monete e sincronizzazione Firebase

import { ref, get, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

let inventariLocali = {};
let moneteLocali = {};
let timerSalvataggioInventario = null;

const MONETE_DEFAULT = { mo: 0, ma: 0, mr: 0, mp: 0 };

function risolviChiavePG(mioNome, chiavePG = "") {
    return chiavePG || mioNome || "eroe_default";
}

function normalizzaOggetto(raw, idx = 0) {
    return {
        id: String(raw?.id || `item-${idx}-${Date.now()}`),
        nome: String(raw?.nome || "Oggetto senza nome"),
        quantita: Math.max(1, Number(raw?.quantita) || 1),
        peso: Math.max(0, Number(raw?.peso) || 0),
        categoria: String(raw?.categoria || "Equipaggiamento"),
        note: String(raw?.note || "")
    };
}

function leggiInventarioMemoria(chiavePG) {
    if (!Array.isArray(inventariLocali[chiavePG])) {
        inventariLocali[chiavePG] = [];
    }
    return inventariLocali[chiavePG];
}

function leggiMoneteMemoria(chiavePG) {
    return { ...MONETE_DEFAULT, ...(moneteLocali[chiavePG] || {}) };
}

function calcolaPesoTotale(lista) {
    return lista.reduce((acc, item) => acc + (Number(item.peso) || 0) * (Number(item.quantita) || 1), 0);
}

function aggiornaUIInventario(modal, chiavePG) {
    const lista = leggiInventarioMemoria(chiavePG);
    const monete = leggiMoneteMemoria(chiavePG);

    const tbody = document.getElementById('corpo-inventario');
    const pesoEl = document.getElementById('peso-totale-inventario');
    const ricerca = (document.getElementById('ricerca-inventario')?.value || "").trim().toLowerCase();
    const categoriaFiltro = document.getElementById('filtro-categoria-inventario')?.value || "tutte";

    if (pesoEl) {
        const totale = calcolaPesoTotale(lista);
        pesoEl.textContent = `Peso totale: ${totale.toFixed(1).replace(/\.0$/, '')} kg`;
    }

    ["mo", "ma", "mr", "mp"].forEach((valuta) => {
        const input = document.getElementById(`monete-${valuta}`);
        if (input && document.activeElement !== input) {
            input.value = monete[valuta] ?? 0;
        }
    });

    if (!tbody) return;

    const filtrati = lista.filter((item) => {
        const matchCat = categoriaFiltro === "tutte" || item.categoria === categoriaFiltro;
        const matchTesto = !ricerca || `${item.nome} ${item.note} ${item.categoria}`.toLowerCase().includes(ricerca);
        return matchCat && matchTesto;
    });

    tbody.innerHTML = "";
    if (filtrati.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="padding:14px; color:#aaa; text-align:left;">Nessun oggetto nell'inventario.</td>
            </tr>
        `;
        return;
    }

    filtrati.forEach((item) => {
        const tr = document.createElement('tr');
        tr.style.borderBottom = "1px solid #333";

        tr.innerHTML = `
            <td style="padding:8px; text-align:left;">
                <div style="font-weight:bold;">${item.nome}</div>
                ${item.note ? `<div style="font-size:12px; color:#aaa;">${item.note}</div>` : ""}
            </td>
            <td style="padding:8px; text-align:left; color:#ffcc00; font-size:13px;">${item.categoria}</td>
            <td style="padding:8px; text-align:left; white-space:nowrap;">
                <button type="button" data-azione="meno" data-id="${item.id}" style="background:#333; color:#fff; border:1px solid #555; border-radius:4px; padding:2px 7px; cursor:pointer;">-</button>
                <span style="margin:0 8px;">${item.quantita}</span>
                <button type="button" data-azione="piu" data-id="${item.id}" style="background:#333; color:#fff; border:1px solid #555; border-radius:4px; padding:2px 7px; cursor:pointer;">+</button>
            </td>
            <td style="padding:8px; text-align:left; white-space:nowrap;">${((item.peso || 0) * item.quantita).toFixed(1).replace(/\.0$/, '')} kg</td>
            <td style="padding:8px; text-align:left;">
                <button type="button" data-azione="rimuovi" data-id="${item.id}" style="background:#d9534f; color:#fff; border:none; border-radius:4px; padding:4px 8px; cursor:pointer; font-size:12px;">Rimuovi</button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    tbody.querySelectorAll('button[data-azione]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const azione = btn.dataset.azione;
            const corrente = leggiInventarioMemoria(chiavePG);

            if (azione === "piu") {
                inventariLocali[chiavePG] = corrente.map((it) =>
                    it.id === id ? { ...it, quantita: it.quantita + 1 } : it
                );
            } else if (azione === "meno") {
                inventariLocali[chiavePG] = corrente
                    .map((it) => (it.id === id ? { ...it, quantita: it.quantita - 1 } : it))
                    .filter((it) => it.quantita > 0);
            } else if (azione === "rimuovi") {
                inventariLocali[chiavePG] = corrente.filter((it) => it.id !== id);
            }

            aggiornaUIInventario(modal, chiavePG);
            pianificaSalvataggioFirebase(modal._database, modal.dataset.stanzaId, chiavePG);
        });
    });
}

function pianificaSalvataggioFirebase(database, stanzaId, chiavePG) {
    if (!database || !stanzaId || !chiavePG) return;
    if (timerSalvataggioInventario) clearTimeout(timerSalvataggioInventario);
    timerSalvataggioInventario = setTimeout(() => {
        salvaInventarioSuDB(database, stanzaId, chiavePG).catch(() => {});
    }, 400);
}

export async function sincronizzaInventarioDaDB(database, stanzaId, chiavePG = "") {
    const targetPG = risolviChiavePG("", chiavePG);
    if (!database || !stanzaId || !targetPG) return leggiInventarioMemoria(targetPG);

    const snap = await get(ref(database, `stanze/${stanzaId}/personaggi/${targetPG}`));
    if (snap.exists()) {
        const val = snap.val() || {};
        if (Array.isArray(val.inventario)) {
            inventariLocali[targetPG] = val.inventario.map((it, idx) => normalizzaOggetto(it, idx));
        } else if (val.inventario && typeof val.inventario === "object") {
            inventariLocali[targetPG] = Object.values(val.inventario).map((it, idx) => normalizzaOggetto(it, idx));
        }
        if (val.monete && typeof val.monete === "object") {
            moneteLocali[targetPG] = { ...MONETE_DEFAULT, ...val.monete };
        }
    }
    return leggiInventarioMemoria(targetPG);
}

export function salvaInventarioSuDB(database, stanzaId, chiavePG = "") {
    const targetPG = risolviChiavePG("", chiavePG);
    if (!database || !stanzaId || !targetPG) return Promise.resolve();

    return update(ref(database, `stanze/${stanzaId}/personaggi/${targetPG}`), {
        inventario: leggiInventarioMemoria(targetPG),
        monete: leggiMoneteMemoria(targetPG)
    });
}

export function apriSchermataInventario(database, stanzaId, mioNome = "", isMaster = false, chiavePG = "") {
    const targetPG = risolviChiavePG(mioNome, chiavePG);
    let modal = document.getElementById('modal-inventario');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modal-inventario';
        modal.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; display: flex; flex-direction: column;
            font-family: sans-serif; text-align: left; box-sizing: border-box;
        `;

        modal.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 id="titolo-inventario" style="margin: 0; text-align: left;">Inventario</h2>
                <button id="chiudi-inventario" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
            </div>

            <div style="margin: 14px 0; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; justify-content: space-between;">
                <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center; flex: 1;">
                    <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#zaino</span>
                    <input id="ricerca-inventario" type="text" placeholder="Cerca oggetto o nota..." style="flex: 1; min-width: 180px; padding: 8px 10px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff; box-sizing: border-box;" />
                    <select id="filtro-categoria-inventario" style="padding: 8px 10px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff;">
                        <option value="tutte">Tutte le categorie</option>
                        <option value="Armi">Armi</option>
                        <option value="Armature">Armature</option>
                        <option value="Consumabili">Consumabili</option>
                        <option value="Equipaggiamento">Equipaggiamento</option>
                        <option value="Oggetti chiave">Oggetti chiave</option>
                    </select>
                </div>
                <div id="peso-totale-inventario" style="color: #ffcc00; font-weight: bold; font-size: 14px;">Peso totale: 0 kg</div>
            </div>

            <div style="display: flex; gap: 10px; flex-wrap: wrap; background: #2a2a2a; border: 1px solid #444; border-radius: 6px; padding: 10px; margin-bottom: 12px;">
                <label style="font-size: 13px; color: #ccc;">MO <input id="monete-mo" type="number" min="0" value="0" style="width: 72px; margin-left: 4px; padding: 4px 6px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff;" /></label>
                <label style="font-size: 13px; color: #ccc;">MA <input id="monete-ma" type="number" min="0" value="0" style="width: 72px; margin-left: 4px; padding: 4px 6px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff;" /></label>
                <label style="font-size: 13px; color: #ccc;">MR <input id="monete-mr" type="number" min="0" value="0" style="width: 72px; margin-left: 4px; padding: 4px 6px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff;" /></label>
                <label style="font-size: 13px; color: #ccc;">MP <input id="monete-mp" type="number" min="0" value="0" style="width: 72px; margin-left: 4px; padding: 4px 6px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff;" /></label>
            </div>

            <form id="form-aggiungi-oggetto" style="display: grid; grid-template-columns: 2fr 1fr 80px 90px 2fr auto; gap: 8px; margin-bottom: 12px;">
                <input id="oggetto-nome" type="text" placeholder="Nome oggetto" required style="padding: 8px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff; box-sizing: border-box;" />
                <select id="oggetto-categoria" style="padding: 8px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff;">
                    <option value="Equipaggiamento">Equipaggiamento</option>
                    <option value="Armi">Armi</option>
                    <option value="Armature">Armature</option>
                    <option value="Consumabili">Consumabili</option>
                    <option value="Oggetti chiave">Oggetti chiave</option>
                </select>
                <input id="oggetto-qta" type="number" min="1" value="1" placeholder="Qtà" style="padding: 8px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff; box-sizing: border-box;" />
                <input id="oggetto-peso" type="number" min="0" step="0.1" value="0" placeholder="Kg" style="padding: 8px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff; box-sizing: border-box;" />
                <input id="oggetto-note" type="text" placeholder="Note rapide" style="padding: 8px; border-radius: 4px; border: 1px solid #555; background: #333; color: #fff; box-sizing: border-box;" />
                <button type="submit" style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 8px 12px; cursor: pointer; white-space: nowrap;">Aggiungi</button>
            </form>

            <div style="flex: 1; overflow-y: auto; border: 1px solid #444; border-radius: 6px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                    <thead>
                        <tr style="background: #2b2b2b; border-bottom: 1px solid #444; color: #ffcc00;">
                            <th style="padding: 8px; text-align: left;">Oggetto</th>
                            <th style="padding: 8px; text-align: left;">Categoria</th>
                            <th style="padding: 8px; text-align: left;">Quantità</th>
                            <th style="padding: 8px; text-align: left;">Peso</th>
                            <th style="padding: 8px; text-align: left;">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="corpo-inventario"></tbody>
                </table>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('chiudi-inventario').addEventListener('click', () => {
            if (timerSalvataggioInventario) {
                clearTimeout(timerSalvataggioInventario);
                timerSalvataggioInventario = null;
            }
            const db = modal._database;
            const room = modal.dataset.stanzaId;
            const pg = modal.dataset.chiavePG;
            if (db && room && pg) {
                salvaInventarioSuDB(db, room, pg).catch(() => {});
            }
            modal.style.display = 'none';
        });

        document.getElementById('ricerca-inventario').addEventListener('input', () => {
            aggiornaUIInventario(modal, modal.dataset.chiavePG);
        });

        document.getElementById('filtro-categoria-inventario').addEventListener('change', () => {
            aggiornaUIInventario(modal, modal.dataset.chiavePG);
        });

        ["mo", "ma", "mr", "mp"].forEach((valuta) => {
            document.getElementById(`monete-${valuta}`).addEventListener('input', (e) => {
                const pg = modal.dataset.chiavePG;
                const corrente = leggiMoneteMemoria(pg);
                corrente[valuta] = Math.max(0, Number(e.target.value) || 0);
                moneteLocali[pg] = corrente;
                aggiornaUIInventario(modal, pg);
                pianificaSalvataggioFirebase(modal._database, modal.dataset.stanzaId, pg);
            });
        });

        document.getElementById('form-aggiungi-oggetto').addEventListener('submit', (e) => {
            e.preventDefault();
            const pg = modal.dataset.chiavePG;
            const nome = document.getElementById('oggetto-nome').value.trim();
            if (!nome) return;

            const nuovo = normalizzaOggetto({
                id: `item-${Date.now()}`,
                nome,
                categoria: document.getElementById('oggetto-categoria').value,
                quantita: document.getElementById('oggetto-qta').value,
                peso: document.getElementById('oggetto-peso').value,
                note: document.getElementById('oggetto-note').value.trim()
            });

            inventariLocali[pg] = [nuovo, ...leggiInventarioMemoria(pg)];
            e.target.reset();
            document.getElementById('oggetto-qta').value = 1;
            document.getElementById('oggetto-peso').value = 0;

            aggiornaUIInventario(modal, pg);
            pianificaSalvataggioFirebase(modal._database, modal.dataset.stanzaId, pg);
        });
    }

    modal._database = database || null;
    modal.dataset.stanzaId = stanzaId || "";
    modal.dataset.chiavePG = targetPG;
    modal.style.display = 'flex';

    const titolo = document.getElementById('titolo-inventario');
    if (titolo) {
        titolo.textContent = isMaster
            ? `Inventario — ${mioNome || targetPG} (Master)`
            : `Inventario di ${mioNome || targetPG}`;
    }

    aggiornaUIInventario(modal, targetPG);

    if (database && stanzaId && targetPG) {
        sincronizzaInventarioDaDB(database, stanzaId, targetPG)
            .then(() => {
                if (modal.style.display !== 'none' && modal.dataset.chiavePG === targetPG) {
                    aggiornaUIInventario(modal, targetPG);
                }
            })
            .catch(() => {});
    }
}

export function esportaInventarioSnapshot() {
    return {
        inventari: JSON.parse(JSON.stringify(inventariLocali)),
        monete: JSON.parse(JSON.stringify(moneteLocali))
    };
}

export function importaInventarioSnapshot(snapshot = {}) {
    if (!snapshot || typeof snapshot !== "object") return;
    if (snapshot.inventari && typeof snapshot.inventari === "object") {
        inventariLocali = JSON.parse(JSON.stringify(snapshot.inventari));
    }
    if (snapshot.monete && typeof snapshot.monete === "object") {
        moneteLocali = JSON.parse(JSON.stringify(snapshot.monete));
    }
}

// Compatibilità con l'import esistente in script.js
export { apriSchermataInventario as apriSchermataInventarioEroe };
