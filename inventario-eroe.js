// inventario-eroe.js - Gestisce l'inventario visivo dell'eroe (Oro, Peso, Equipaggiamento e 30 slot zaino) con Drag & Drop (mouse + touch) e Firebase

import { getDatabase, ref, onValue, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const NUMERO_SLOT_ZAINO = 30;
const KG_PER_PUNTO_FORZA = 7.5; // Regola standard D&D 5e (Forza * 7.5 kg = 15 lb)

let unsubscribeInventario = null;
let statoCorrente = {
    oro: 0,
    zaino: [],
    equipaggiamento: {
        armaPrimaria: null,
        armaSecondaria: null,
        armatura: null,
        amuleto1: null,
        amuleto2: null,
        amuleto3: null
    },
    forzaTotale: 10,
    pesoTrasportabileCustom: null
};

function normalizzaTipoOggetto(tipoRaw) {
    const t = String(tipoRaw || "").toLowerCase().trim();
    if (t.includes("armatura") || t.includes("corazza") || t.includes("veste")) return "armatura";
    if (t.includes("scudo")) return "scudo";
    if (t.includes("amuleto") || t.includes("anello") || t.includes("talismano") || t.includes("collana") || t.includes("gioiello")) return "amuleto";
    if (t.includes("arma") || t.includes("spada") || t.includes("ascia") || t.includes("arco") || t.includes("pugnale") || t.includes("bastone") || t.includes("mazza") || t.includes("lancia")) return "arma";
    if (t.includes("pozione") || t.includes("consumabile") || t.includes("cibo") || t.includes("pergamena")) return "consumabile";
    return "oggetto";
}

function getIconaOggetto(oggetto) {
    if (!oggetto) return "";
    if (oggetto.icona) return oggetto.icona;
    const tipo = normalizzaTipoOggetto(oggetto.tipo || oggetto.categoria);
    switch (tipo) {
        case "arma": return "⚔️";
        case "scudo": return "🛡️";
        case "armatura": return "🦺";
        case "amuleto": return "📿";
        case "consumabile": return "🧪";
        default: return "🎒";
    }
}

function getPesoOggetto(oggetto) {
    if (!oggetto) return 0;
    const pesoUnitario = parseFloat(String(oggetto.peso ?? oggetto.pesoUnitario ?? 0).replace(",", "."));
    const quantita = Math.max(1, parseInt(oggetto.quantita, 10) || 1);
    if (isNaN(pesoUnitario) || pesoUnitario < 0) return 0;
    return pesoUnitario * quantita;
}

function formattaPeso(valore) {
    const num = Math.round((Number(valore) || 0) * 100) / 100;
    return Number.isInteger(num) ? `${num} kg` : `${num.toFixed(1)} kg`;
}

function calcolaForzaTotale(datiPG) {
    if (!datiPG || !datiPG.statistiche) return 10;
    const base = parseInt(datiPG.statistiche.forza, 10) || 10;
    const bonusRazza = (datiPG.bonusCaratteristicheRazza && parseInt(datiPG.bonusCaratteristicheRazza.forza, 10)) || 0;
    const bonusASI = (datiPG.bonusASI && parseInt(datiPG.bonusASI.forza, 10)) || 0;
    return Math.max(1, base + bonusRazza + bonusASI);
}

function normalizzaListaZaino(rawZaino) {
    if (!rawZaino) return [];
    if (Array.isArray(rawZaino)) {
        return rawZaino.filter(Boolean).map((item, idx) => ({
            id: item.id || `item_${idx}_${Date.now()}`,
            nome: item.nome || "Oggetto",
            tipo: item.tipo || item.categoria || "oggetto",
            peso: parseFloat(String(item.peso ?? 0).replace(",", ".")) || 0,
            quantita: Math.max(1, parseInt(item.quantita, 10) || 1),
            descrizione: item.descrizione || "",
            danno: item.danno || "",
            ca: item.ca || "",
            bonus: item.bonus || ""
        }));
    }
    if (typeof rawZaino === "object") {
        return Object.entries(rawZaino)
            .filter(([, item]) => item && typeof item === "object")
            .map(([key, item]) => ({
                id: item.id || key,
                nome: item.nome || "Oggetto",
                tipo: item.tipo || item.categoria || "oggetto",
                peso: parseFloat(String(item.peso ?? 0).replace(",", ".")) || 0,
                quantita: Math.max(1, parseInt(item.quantita, 10) || 1),
                descrizione: item.descrizione || "",
                danno: item.danno || "",
                ca: item.ca || "",
                bonus: item.bonus || ""
            }));
    }
    return [];
}

function calcolaPesoTotaleInventario(stato) {
    let totale = 0;
    (stato.zaino || []).forEach(obj => {
        totale += getPesoOggetto(obj);
    });
    const eq = stato.equipaggiamento || {};
    Object.values(eq).forEach(obj => {
        if (obj) totale += getPesoOggetto(obj);
    });
    return Math.round(totale * 100) / 100;
}

function costruisciSVGPersonaggio() {
    return `
        <svg viewBox="0 0 260 320" style="width: 100%; max-width: 240px; height: auto; display: block; margin: 0 auto;">
            <line x1="15" y1="108" x2="62" y2="128" stroke="#ffcc00" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="62" cy="128" r="3.5" fill="#ffcc00" />

            <line x1="245" y1="58" x2="152" y2="95" stroke="#66ccff" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="152" cy="95" r="3.5" fill="#66ccff" />

            <line x1="245" y1="155" x2="198" y2="132" stroke="#ffcc00" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="198" cy="132" r="3.5" fill="#ffcc00" />

            <line x1="15" y1="220" x2="130" y2="84" stroke="#c58af9" stroke-width="1.8" stroke-dasharray="3 3" />
            <circle cx="130" cy="84" r="3.5" fill="#c58af9" />

            <g fill="#2c2c2c" stroke="#888" stroke-width="2.5" stroke-linejoin="round">
                <circle cx="130" cy="42" r="21" />
                <path d="M121 63 L121 74 L92 84 L56 124 L68 136 L98 106 L102 178 L92 292 L114 292 L127 195 L133 195 L146 292 L168 292 L158 178 L162 106 L192 136 L204 124 L168 84 L139 74 L139 63 Z" />
            </g>
        </svg>
    `;
}

function renderizzaSlotEquipaggiamento(chiaveSlot, etichetta, iconaPlaceholder, oggetto) {
    const pieno = Boolean(oggetto);
    const bordoColore = pieno ? "#ffcc00" : "#555";
    const bgColore = pieno ? "#2d281a" : "#1e1e1e";
    const icona = pieno ? getIconaOggetto(oggetto) : iconaPlaceholder;
    const peso = pieno ? formattaPeso(getPesoOggetto(oggetto)) : "";

    return `
        <div class="slot-equip-box drop-zone-inv" data-drop-type="equip" data-slot="${chiaveSlot}"
             draggable="${pieno ? "true" : "false"}"
             title="${pieno ? `${oggetto.nome} (${peso}) - Trascina o clicca per gestire` : `${etichetta} (Vuoto) - Trascina qui un oggetto`}"
             style="background: ${bgColore}; border: 2px solid ${bordoColore}; border-radius: 8px; padding: 8px; cursor: ${pieno ? "grab" : "pointer"}; text-align: center; transition: transform 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease; min-height: 74px; display: flex; flex-direction: column; justify-content: center; align-items: center; touch-action: none; user-select: none;">
            <div style="font-size: 11px; color: #bbb; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 4px;">${etichetta}</div>
            <div style="font-size: 22px; line-height: 1.1; opacity: ${pieno ? "1" : "0.35"};">${icona}</div>
            <div style="font-size: 12px; font-weight: bold; color: ${pieno ? "#ffcc00" : "#666"}; margin-top: 4px; max-width: 130px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                ${pieno ? oggetto.nome : "Vuoto"}
            </div>
            ${pieno ? `<div style="font-size: 10px; color: #aaa;">${peso}</div>` : ""}
        </div>
    `;
}

function renderizzaUIInventario(modal, database, stanzaId, mioNome) {
    const contenitore = document.getElementById("contenuto-inventario-eroe");
    if (!contenitore) return;

    const pesoAttuale = calcolaPesoTotaleInventario(statoCorrente);
    const pesoTrasportabile = statoCorrente.pesoTrasportabileCustom !== null
        ? statoCorrente.pesoTrasportabileCustom
        : Math.round(statoCorrente.forzaTotale * KG_PER_PUNTO_FORZA * 10) / 10;

    const sovraccarico = pesoAttuale > pesoTrasportabile;
    const eq = statoCorrente.equipaggiamento || {};

    let slotsZainoHtml = "";
    for (let i = 0; i < NUMERO_SLOT_ZAINO; i++) {
        const obj = statoCorrente.zaino[i] || null;
        if (obj) {
            const pesoTotObj = formattaPeso(getPesoOggetto(obj));
            const badgeQta = obj.quantita > 1
                ? `<span style="position: absolute; top: 3px; right: 5px; background: #ffcc00; color: #111; font-size: 10px; font-weight: bold; padding: 0 4px; border-radius: 3px;">x${obj.quantita}</span>`
                : "";
            slotsZainoHtml += `
                <div class="slot-zaino-box drop-zone-inv" data-drop-type="zaino" data-index="${i}" draggable="true"
                     title="${obj.nome} (${pesoTotObj}) - Trascina o clicca per opzioni"
                     style="position: relative; background: #2b2b2b; border: 1.5px solid #66ccff; border-radius: 6px; aspect-ratio: 1 / 1; min-height: 68px; padding: 6px; cursor: grab; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; box-sizing: border-box; touch-action: none; user-select: none;">
                    ${badgeQta}
                    <div style="font-size: 20px; line-height: 1.1;">${getIconaOggetto(obj)}</div>
                    <div style="font-size: 11px; font-weight: bold; color: #fff; margin-top: 4px; width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                        ${obj.nome}
                    </div>
                    <div style="font-size: 10px; color: #aaa;">${pesoTotObj}</div>
                </div>
            `;
        } else {
            slotsZainoHtml += `
                <div class="slot-zaino-box vuoto drop-zone-inv" data-drop-type="zaino" data-index="${i}" title="Slot zaino vuoto (${i + 1}/30) - Trascina qui per riporre"
                     style="background: #1b1b1b; border: 1.5px dashed #444; border-radius: 6px; aspect-ratio: 1 / 1; min-height: 68px; display: flex; align-items: center; justify-content: center; color: #3a3a3a; font-size: 11px; box-sizing: border-box;">
                    ${i + 1}
                </div>
            `;
        }
    }

    contenitore.innerHTML = `
        <!-- RIGA SUPERIORE: ORO (sinistra) + PESO TRASPORTABILE / ATTUALE (destra) -->
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: stretch; gap: 15px; margin-bottom: 18px;">
            <div style="background: #2a2416; border: 2px solid #ffcc00; border-radius: 8px; padding: 10px 16px; display: flex; align-items: center; gap: 10px; min-width: 200px;">
                <span style="font-size: 22px;">🪙</span>
                <div>
                    <div style="font-size: 11px; color: #ffcc00; text-transform: uppercase; font-weight: bold;">Oro</div>
                    <input type="number" id="input-oro-eroe" min="0" value="${statoCorrente.oro}"
                           style="width: 110px; background: #181818; color: #ffcc00; font-weight: bold; font-size: 17px; border: 1px solid #66521a; border-radius: 4px; padding: 4px 8px; margin-top: 2px;">
                </div>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
                <div style="background: #252525; border: 2px solid #66ccff; border-radius: 8px; padding: 10px 16px; min-width: 170px;">
                    <div style="font-size: 11px; color: #66ccff; text-transform: uppercase; font-weight: bold;">Peso trasportabile</div>
                    <div style="font-size: 18px; font-weight: bold; color: #fff; margin-top: 3px;">${formattaPeso(pesoTrasportabile)}</div>
                    <div style="font-size: 11px; color: #999;">Forza ${statoCorrente.forzaTotale} × ${KG_PER_PUNTO_FORZA} kg</div>
                </div>

                <div style="background: ${sovraccarico ? "#3b1c1c" : "#252525"}; border: 2px solid ${sovraccarico ? "#ff4d4d" : "#7bed9f"}; border-radius: 8px; padding: 10px 16px; min-width: 170px;">
                    <div style="font-size: 11px; color: ${sovraccarico ? "#ff6b6b" : "#7bed9f"}; text-transform: uppercase; font-weight: bold;">Peso attuale</div>
                    <div style="font-size: 18px; font-weight: bold; color: ${sovraccarico ? "#ff4d4d" : "#7bed9f"}; margin-top: 3px;">
                        ${formattaPeso(pesoAttuale)}
                    </div>
                    <div style="font-size: 11px; color: ${sovraccarico ? "#ff9999" : "#999"};">
                        ${sovraccarico ? "⚠️ Sovraccarico!" : `${Math.max(0, Math.round((pesoTrasportabile - pesoAttuale) * 10) / 10)} kg liberi`}
                    </div>
                </div>
            </div>
        </div>

        <!-- SEZIONE CENTRALE: EQUIPAGGIAMENTO ATTORNO AL PERSONAGGIO -->
        <div style="background: #252525; border: 1px solid #444; border-radius: 8px; padding: 16px; margin-bottom: 18px;">
            <div style="font-size: 13px; color: #ff9900; font-weight: bold; margin-bottom: 12px; text-transform: uppercase;">
                Equipaggiamento Indossato
            </div>

            <div style="display: grid; grid-template-columns: minmax(135px, 1fr) minmax(180px, 240px) minmax(135px, 1fr); gap: 14px; align-items: center;">
                <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${renderizzaSlotEquipaggiamento("armaPrimaria", "Arma primaria", "⚔️", eq.armaPrimaria)}
                    <div style="background: #1d1d1d; border: 1px solid #3c3c3c; border-radius: 8px; padding: 8px;">
                        <div style="font-size: 11px; color: #c58af9; font-weight: bold; text-align: center; margin-bottom: 6px; text-transform: uppercase;">Amuleti</div>
                        <div style="display: flex; flex-direction: column; gap: 8px;">
                            ${renderizzaSlotEquipaggiamento("amuleto1", "Amuleto 1", "📿", eq.amuleto1)}
                            ${renderizzaSlotEquipaggiamento("amuleto2", "Amuleto 2", "📿", eq.amuleto2)}
                            ${renderizzaSlotEquipaggiamento("amuleto3", "Amuleto 3", "📿", eq.amuleto3)}
                        </div>
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
                    ${costruisciSVGPersonaggio()}
                </div>

                <div style="display: flex; flex-direction: column; gap: 18px;">
                    ${renderizzaSlotEquipaggiamento("armatura", "Armatura", "🦺", eq.armatura)}
                    ${renderizzaSlotEquipaggiamento("armaSecondaria", "Arma secondaria / Scudo", "🛡️", eq.armaSecondaria)}
                </div>
            </div>
        </div>

        <!-- PANNELLO DETTAGLIO / AZIONI OGGETTO SELEZIONATO -->
        <div id="pannello-azione-oggetto" style="display: none; background: #2c2618; border: 1.5px solid #ffcc00; border-radius: 8px; padding: 12px 15px; margin-bottom: 16px;"></div>

        <!-- SEZIONE INFERIORE: 30 SLOT INVENTARIO DISPONIBILE -->
        <div style="background: #252525; border: 1px solid #444; border-radius: 8px; padding: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
                <div style="font-size: 13px; color: #ff9900; font-weight: bold; text-transform: uppercase;">
                    Zaino — Inventario Disponibile (${statoCorrente.zaino.length} / ${NUMERO_SLOT_ZAINO} slot occupati)
                </div>
                <div style="font-size: 12px; color: #aaa;">
                    Trascina (mouse o dito) o clicca su un oggetto per equipaggiarlo. Solo il Master aggiunge oggetti.
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 8px;">
                ${slotsZainoHtml}
            </div>
        </div>
    `;

    // Salvataggio Oro in tempo reale
    const inputOro = document.getElementById("input-oro-eroe");
    if (inputOro) {
        inputOro.addEventListener("change", () => {
            const nuovoOro = Math.max(0, parseInt(inputOro.value, 10) || 0);
            statoCorrente.oro = nuovoOro;
            salvaStatoSuFirebase(database, stanzaId, mioNome);
        });
    }

    collegaDragAndDrop(contenitore, database, stanzaId, mioNome, modal);
}

function eseguiSpostamentoOggetto(origine, destinazione, database, stanzaId, mioNome, modal) {
    if (!origine || !destinazione) return;

    // 1. Da Zaino -> Slot Equipaggiato
    if (origine.from === "zaino" && destinazione.to === "equip") {
        const idx = origine.index;
        const slotDest = destinazione.slot;
        const oggetto = statoCorrente.zaino[idx];
        if (!oggetto || !slotDest) return;

        const nuovoZaino = [...statoCorrente.zaino];
        const nuovoEquip = { ...statoCorrente.equipaggiamento };
        const precedente = nuovoEquip[slotDest];

        if (precedente) {
            nuovoZaino.splice(idx, 1, precedente);
        } else {
            nuovoZaino.splice(idx, 1);
        }
        nuovoEquip[slotDest] = oggetto;

        statoCorrente.zaino = nuovoZaino;
        statoCorrente.equipaggiamento = nuovoEquip;
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
        return;
    }

    // 2. Da Slot Equipaggiato -> Zaino
    if (origine.from === "equip" && destinazione.to === "zaino") {
        const slotOrig = origine.slot;
        const oggetto = statoCorrente.equipaggiamento[slotOrig];
        if (!oggetto) return;

        if (statoCorrente.zaino.length >= NUMERO_SLOT_ZAINO) {
            alert("Lo zaino è pieno (30/30 slot)!");
            return;
        }

        const nuovoEquip = { ...statoCorrente.equipaggiamento, [slotOrig]: null };
        const nuovoZaino = [...statoCorrente.zaino];
        const idxDest = typeof destinazione.index === "number" ? destinazione.index : nuovoZaino.length;

        if (nuovoZaino[idxDest]) {
            // Se droppi sopra un altro oggetto dello zaino, scambia con lo zaino e riponi l'equipaggiato
            const oggettoZaino = nuovoZaino[idxDest];
            nuovoZaino[idxDest] = oggetto;
            nuovoZaino.push(oggettoZaino);
        } else {
            nuovoZaino.push(oggetto);
        }

        statoCorrente.equipaggiamento = nuovoEquip;
        statoCorrente.zaino = nuovoZaino;
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
        return;
    }

    // 3. Da Slot Equipaggiato -> Altro Slot Equipaggiato
    if (origine.from === "equip" && destinazione.to === "equip") {
        const slotA = origine.slot;
        const slotB = destinazione.slot;
        if (!slotA || !slotB || slotA === slotB) return;

        const objA = statoCorrente.equipaggiamento[slotA];
        if (!objA) return;

        const nuovoEquip = { ...statoCorrente.equipaggiamento };
        const objB = nuovoEquip[slotB] || null;
        nuovoEquip[slotA] = objB;
        nuovoEquip[slotB] = objA;

        statoCorrente.equipaggiamento = nuovoEquip;
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
        return;
    }

    // 4. Da Zaino -> Altro Slot Zaino (riordino)
    if (origine.from === "zaino" && destinazione.to === "zaino") {
        const idxA = origine.index;
        const idxB = destinazione.index;
        if (typeof idxA !== "number" || typeof idxB !== "number" || idxA === idxB || !statoCorrente.zaino[idxA]) {
            return;
        }

        const nuovoZaino = [...statoCorrente.zaino];
        const [spostato] = nuovoZaino.splice(idxA, 1);
        const targetPos = Math.min(nuovoZaino.length, idxB);
        nuovoZaino.splice(targetPos, 0, spostato);

        statoCorrente.zaino = nuovoZaino;
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
    }
}

function evidenziaDropZone(el, attiva) {
    if (!el) return;
    if (attiva) {
        el.style.boxShadow = "0 0 0 2.5px #ffcc00";
        el.style.transform = "scale(1.03)";
    } else {
        el.style.boxShadow = "";
        el.style.transform = "";
    }
}

function collegaDragAndDrop(contenitore, database, stanzaId, mioNome, modal) {
    let dragOrigine = null;
    let ultimaDropEvidenziata = null;

    // --- DESKTOP (HTML5 Drag & Drop) ---
    contenitore.querySelectorAll('.slot-zaino-box:not(.vuoto)').forEach(el => {
        el.addEventListener("dragstart", (e) => {
            const index = parseInt(el.dataset.index, 10);
            dragOrigine = { from: "zaino", index };
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", JSON.stringify(dragOrigine));
            el.style.opacity = "0.5";
        });
        el.addEventListener("dragend", () => {
            el.style.opacity = "1";
            if (ultimaDropEvidenziata) evidenziaDropZone(ultimaDropEvidenziata, false);
            ultimaDropEvidenziata = null;
        });
    });

    contenitore.querySelectorAll('.slot-equip-box').forEach(el => {
        const slotKey = el.dataset.slot;
        if (!statoCorrente.equipaggiamento[slotKey]) return;

        el.addEventListener("dragstart", (e) => {
            dragOrigine = { from: "equip", slot: slotKey };
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", JSON.stringify(dragOrigine));
            el.style.opacity = "0.5";
        });
        el.addEventListener("dragend", () => {
            el.style.opacity = "1";
            if (ultimaDropEvidenziata) evidenziaDropZone(ultimaDropEvidenziata, false);
            ultimaDropEvidenziata = null;
        });
    });

    contenitore.querySelectorAll('.drop-zone-inv').forEach(zone => {
        zone.addEventListener("dragover", (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
            if (ultimaDropEvidenziata && ultimaDropEvidenziata !== zone) {
                evidenziaDropZone(ultimaDropEvidenziata, false);
            }
            ultimaDropEvidenziata = zone;
            evidenziaDropZone(zone, true);
        });

        zone.addEventListener("dragleave", () => {
            evidenziaDropZone(zone, false);
        });

        zone.addEventListener("drop", (e) => {
            e.preventDefault();
            evidenziaDropZone(zone, false);

            let origine = dragOrigine;
            if (!origine && e.dataTransfer) {
                try {
                    origine = JSON.parse(e.dataTransfer.getData("text/plain"));
                } catch (_) {
                    origine = null;
                }
            }

            const dropType = zone.dataset.dropType;
            const destinazione = dropType === "equip"
                ? { to: "equip", slot: zone.dataset.slot }
                : { to: "zaino", index: parseInt(zone.dataset.index, 10) };

            dragOrigine = null;
            eseguiSpostamentoOggetto(origine, destinazione, database, stanzaId, mioNome, modal);
        });
    });

    // --- MOBILE / TOUCH (Pointer Events con Ghost trascinabile) ---
    let ghostEl = null;
    let touchState = null;

    const rimuoviGhost = () => {
        if (ghostEl && ghostEl.parentNode) {
            ghostEl.parentNode.removeChild(ghostEl);
        }
        ghostEl = null;
        if (ultimaDropEvidenziata) {
            evidenziaDropZone(ultimaDropEvidenziata, false);
            ultimaDropEvidenziata = null;
        }
    };

    const avviaTouchDrag = (origine, oggetto, x, y, sourceEl) => {
        touchState = { origine, startX: x, startY: y, moved: false, sourceEl };
        ghostEl = document.createElement("div");
        ghostEl.style.cssText = `
            position: fixed; left: ${x - 28}px; top: ${y - 28}px; width: 56px; height: 56px;
            background: rgba(45, 40, 26, 0.95); border: 2px solid #ffcc00; border-radius: 10px;
            display: flex; align-items: center; justify-content: center; font-size: 26px;
            pointer-events: none; z-index: 2000; box-shadow: 0 6px 18px rgba(0,0,0,0.7);
        `;
        ghostEl.textContent = getIconaOggetto(oggetto);
        document.body.appendChild(ghostEl);
    };

    const onPointerMoveTouch = (e) => {
        if (!touchState) return;
        const dx = Math.abs(e.clientX - touchState.startX);
        const dy = Math.abs(e.clientY - touchState.startY);
        if (dx > 6 || dy > 6) {
            touchState.moved = true;
        }
        if (ghostEl) {
            ghostEl.style.left = `${e.clientX - 28}px`;
            ghostEl.style.top = `${e.clientY - 28}px`;
        }

        // Trova la drop-zone sotto il dito nascondendo temporaneamente il ghost
        if (ghostEl) ghostEl.style.display = "none";
        const target = document.elementFromPoint(e.clientX, e.clientY);
        if (ghostEl) ghostEl.style.display = "flex";

        const dropZone = target ? target.closest(".drop-zone-inv") : null;
        if (ultimaDropEvidenziata && ultimaDropEvidenziata !== dropZone) {
            evidenziaDropZone(ultimaDropEvidenziata, false);
        }
        ultimaDropEvidenziata = dropZone;
        if (dropZone) evidenziaDropZone(dropZone, true);
    };

    const onPointerUpTouch = (e) => {
        if (!touchState) return;
        window.removeEventListener("pointermove", onPointerMoveTouch);
        window.removeEventListener("pointerup", onPointerUpTouch);
        window.removeEventListener("pointercancel", onPointerUpTouch);

        const state = touchState;
        touchState = null;

        if (!state.moved) {
            rimuoviGhost();
            // Tap semplice -> apre il pannello azioni
            if (state.origine.from === "zaino") {
                const obj = statoCorrente.zaino[state.origine.index];
                if (obj) mostraAzioniZaino(obj, state.origine.index, database, stanzaId, mioNome, modal);
            } else if (state.origine.from === "equip") {
                const obj = statoCorrente.equipaggiamento[state.origine.slot];
                if (obj) mostraAzioniEquipaggiato(obj, state.origine.slot, database, stanzaId, mioNome, modal);
            }
            return;
        }

        if (ghostEl) ghostEl.style.display = "none";
        const target = document.elementFromPoint(e.clientX, e.clientY);
        const dropZone = target ? target.closest(".drop-zone-inv") : null;
        rimuoviGhost();

        if (dropZone) {
            const dropType = dropZone.dataset.dropType;
            const destinazione = dropType === "equip"
                ? { to: "equip", slot: dropZone.dataset.slot }
                : { to: "zaino", index: parseInt(dropZone.dataset.index, 10) };
            eseguiSpostamentoOggetto(state.origine, destinazione, database, stanzaId, mioNome, modal);
        }
    };

    contenitore.querySelectorAll('.slot-zaino-box:not(.vuoto)').forEach(el => {
        el.addEventListener("pointerdown", (e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            const index = parseInt(el.dataset.index, 10);
            const obj = statoCorrente.zaino[index];
            if (!obj) return;
            avviaTouchDrag({ from: "zaino", index }, obj, e.clientX, e.clientY, el);
            window.addEventListener("pointermove", onPointerMoveTouch);
            window.addEventListener("pointerup", onPointerUpTouch);
            window.addEventListener("pointercancel", onPointerUpTouch);
        });
    });

    contenitore.querySelectorAll('.slot-equip-box').forEach(el => {
        const slotKey = el.dataset.slot;
        const obj = statoCorrente.equipaggiamento[slotKey];
        if (!obj) return;

        el.addEventListener("pointerdown", (e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            avviaTouchDrag({ from: "equip", slot: slotKey }, obj, e.clientX, e.clientY, el);
            window.addEventListener("pointermove", onPointerMoveTouch);
            window.addEventListener("pointerup", onPointerUpTouch);
            window.addEventListener("pointercancel", onPointerUpTouch);
        });
    });
}

function salvaStatoSuFirebase(database, stanzaId, mioNome) {
    if (!database || !stanzaId || !mioNome) return;
    const pesoAttuale = calcolaPesoTotaleInventario(statoCorrente);
    update(ref(database, `stanze/${stanzaId}/personaggi/${mioNome}`), {
        oro: statoCorrente.oro,
        inventarioZaino: statoCorrente.zaino,
        equipaggiamento: statoCorrente.equipaggiamento,
        pesoAttuale: pesoAttuale
    }).catch(err => console.error("Errore salvataggio inventario:", err));
}

function equipaggiaDaZaino(indexZaino, slotDestinazione, database, stanzaId, mioNome, modal) {
    eseguiSpostamentoOggetto(
        { from: "zaino", index: indexZaino },
        { to: "equip", slot: slotDestinazione },
        database, stanzaId, mioNome, modal
    );
}

function disequipaggiaNelloZaino(slotOrigine, database, stanzaId, mioNome, modal) {
    eseguiSpostamentoOggetto(
        { from: "equip", slot: slotOrigine },
        { to: "zaino", index: statoCorrente.zaino.length },
        database, stanzaId, mioNome, modal
    );
}

function mostraAzioniZaino(oggetto, index, database, stanzaId, mioNome, modal) {
    const pannello = document.getElementById("pannello-azione-oggetto");
    if (!pannello) return;

    const tipo = normalizzaTipoOggetto(oggetto.tipo || oggetto.categoria);
    const pesoUnit = formattaPeso(oggetto.peso || 0);
    const pesoTot = formattaPeso(getPesoOggetto(oggetto));

    let bottoniEquip = "";
    if (tipo === "arma") {
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armaPrimaria" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Equipaggia Arma Primaria</button>`;
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armaSecondaria" style="background: #e0a800; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Equipaggia Arma Secondaria</button>`;
    } else if (tipo === "scudo") {
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armaSecondaria" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Equipaggia Scudo</button>`;
    } else if (tipo === "armatura") {
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armatura" style="background: #66ccff; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Indossa Armatura</button>`;
    } else if (tipo === "amuleto") {
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="amuleto1" style="background: #c58af9; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Slot Amuleto 1</button>`;
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="amuleto2" style="background: #c58af9; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Slot Amuleto 2</button>`;
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="amuleto3" style="background: #c58af9; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Slot Amuleto 3</button>`;
    } else {
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armaPrimaria" style="background: #555; color: #fff; border: 1px solid #888; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Metti in Mano Primaria</button>`;
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armaSecondaria" style="background: #555; color: #fff; border: 1px solid #888; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Metti in Mano Secondaria</button>`;
    }

    pannello.style.display = "block";
    pannello.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
            <div>
                <div style="font-size: 16px; font-weight: bold; color: #ffcc00;">
                    ${getIconaOggetto(oggetto)} ${oggetto.nome} ${oggetto.quantita > 1 ? `(x${oggetto.quantita})` : ""}
                </div>
                <div style="font-size: 12px; color: #ccc; margin-top: 3px;">
                    Tipo: <b>${oggetto.tipo || "Oggetto"}</b> &bull; Peso unitario: <b>${pesoUnit}</b> &bull; Peso totale: <b>${pesoTot}</b>
                    ${oggetto.danno ? ` &bull; Danno: <b>${oggetto.danno}</b>` : ""}
                    ${oggetto.ca ? ` &bull; CA: <b>${oggetto.ca}</b>` : ""}
                </div>
                ${oggetto.descrizione ? `<div style="font-size: 13px; color: #eee; margin-top: 6px;">${oggetto.descrizione}</div>` : ""}
            </div>
            <button type="button" id="btn-chiudi-dettaglio-obj" style="background: transparent; color: #aaa; border: 1px solid #666; border-radius: 4px; padding: 3px 8px; cursor: pointer;">✕</button>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
            ${bottoniEquip}
            ${oggetto.quantita > 1 ? `<button type="button" id="btn-consuma-uno" style="background: #28a745; color: #fff; border: none; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Usa 1 unità</button>` : ""}
            <button type="button" id="btn-scarta-oggetto" style="background: #d9534f; color: #fff; border: none; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Scarta oggetto</button>
        </div>
    `;

    document.getElementById("btn-chiudi-dettaglio-obj")?.addEventListener("click", () => {
        pannello.style.display = "none";
    });

    pannello.querySelectorAll(".btn-eq-azione").forEach(btn => {
        btn.addEventListener("click", () => {
            equipaggiaDaZaino(index, btn.dataset.target, database, stanzaId, mioNome, modal);
        });
    });

    document.getElementById("btn-consuma-uno")?.addEventListener("click", () => {
        const nuovoZaino = [...statoCorrente.zaino];
        if (nuovoZaino[index].quantita > 1) {
            nuovoZaino[index] = { ...nuovoZaino[index], quantita: nuovoZaino[index].quantita - 1 };
        } else {
            nuovoZaino.splice(index, 1);
        }
        statoCorrente.zaino = nuovoZaino;
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
    });

    document.getElementById("btn-scarta-oggetto")?.addEventListener("click", () => {
        if (!confirm(`Vuoi davvero scartare "${oggetto.nome}" dal tuo inventario?`)) return;
        const nuovoZaino = [...statoCorrente.zaino];
        nuovoZaino.splice(index, 1);
        statoCorrente.zaino = nuovoZaino;
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
    });
}

function mostraAzioniEquipaggiato(oggetto, slotKey, database, stanzaId, mioNome, modal) {
    const pannello = document.getElementById("pannello-azione-oggetto");
    if (!pannello) return;

    pannello.style.display = "block";
    pannello.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
            <div>
                <div style="font-size: 16px; font-weight: bold; color: #ffcc00;">
                    ${getIconaOggetto(oggetto)} ${oggetto.nome} <span style="font-size: 12px; color: #7bed9f;">(Equipaggiato)</span>
                </div>
                <div style="font-size: 12px; color: #ccc; margin-top: 3px;">
                    Peso: <b>${formattaPeso(getPesoOggetto(oggetto))}</b>
                    ${oggetto.danno ? ` &bull; Danno: <b>${oggetto.danno}</b>` : ""}
                    ${oggetto.ca ? ` &bull; CA: <b>${oggetto.ca}</b>` : ""}
                </div>
                ${oggetto.descrizione ? `<div style="font-size: 13px; color: #eee; margin-top: 6px;">${oggetto.descrizione}</div>` : ""}
            </div>
            <button type="button" id="btn-chiudi-dettaglio-obj" style="background: transparent; color: #aaa; border: 1px solid #666; border-radius: 4px; padding: 3px 8px; cursor: pointer;">✕</button>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
            <button type="button" id="btn-disequipaggia-obj" style="background: #66ccff; color: #111; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">
                Riponi nello Zaino
            </button>
        </div>
    `;

    document.getElementById("btn-chiudi-dettaglio-obj")?.addEventListener("click", () => {
        pannello.style.display = "none";
    });

    document.getElementById("btn-disequipaggia-obj")?.addEventListener("click", () => {
        disequipaggiaNelloZaino(slotKey, database, stanzaId, mioNome, modal);
    });
}

export function apriSchermataInventarioEroe(arg1, arg2, arg3) {
    let database = null;
    let stanzaId = null;
    let mioNome = "";

    if (typeof arg1 === "string") {
        mioNome = arg1;
        database = getDatabase();
        stanzaId = new URLSearchParams(window.location.search).get("stanza");
    } else {
        database = arg1 || getDatabase();
        stanzaId = arg2 || new URLSearchParams(window.location.search).get("stanza");
        mioNome = arg3 || localStorage.getItem("mioNomeDnd") || "";
    }

    let modalInventario = document.getElementById('modal-inventario-eroe');

    if (!modalInventario) {
        modalInventario = document.createElement('div');
        modalInventario.id = 'modal-inventario-eroe';
        modalInventario.style.cssText = `
            position: fixed; top: 6%; left: 8%; width: 84%; height: 88%;
            background: #1e1e1e; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 25px rgba(0,0,0,0.85); z-index: 1000; display: flex; flex-direction: column;
            font-family: sans-serif; box-sizing: border-box;
        `;

        modalInventario.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px; margin-bottom: 15px;">
                <h2 id="titolo-inventario-eroe" style="margin: 0; color: #ffcc00;">Inventario di Eroe</h2>
                <button id="chiudi-inventario-eroe" style="background: #d9534f; color: white; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>
            <div id="contenuto-inventario-eroe" style="flex: 1; overflow-y: auto; padding-right: 4px;">
                <p style="color: #aaa;">Caricamento inventario in corso...</p>
            </div>
        `;

        document.body.appendChild(modalInventario);

        document.getElementById('chiudi-inventario-eroe').addEventListener('click', () => {
            modalInventario.style.display = 'none';
            if (unsubscribeInventario) {
                unsubscribeInventario();
                unsubscribeInventario = null;
            }
        });
    }

    modalInventario.style.display = 'flex';
    document.getElementById('titolo-inventario-eroe').textContent = 'Inventario Personale di ' + mioNome;

    if (unsubscribeInventario) {
        unsubscribeInventario();
        unsubscribeInventario = null;
    }

    if (database && stanzaId && mioNome) {
        const pgRef = ref(database, `stanze/${stanzaId}/personaggi/${mioNome}`);
        unsubscribeInventario = onValue(pgRef, (snapshot) => {
            const dati = snapshot.val() || {};
            const eqSalvato = dati.equipaggiamento || {};

            statoCorrente = {
                oro: Math.max(0, parseInt(dati.oro, 10) || 0),
                zaino: normalizzaListaZaino(dati.inventarioZaino || dati.inventario),
                equipaggiamento: {
                    armaPrimaria: eqSalvato.armaPrimaria || null,
                    armaSecondaria: eqSalvato.armaSecondaria || null,
                    armatura: eqSalvato.armatura || null,
                    amuleto1: eqSalvato.amuleto1 || null,
                    amuleto2: eqSalvato.amuleto2 || null,
                    amuleto3: eqSalvato.amuleto3 || null
                },
                forzaTotale: calcolaForzaTotale(dati),
                pesoTrasportabileCustom: dati.pesoTrasportabile !== undefined ? Number(dati.pesoTrasportabile) : null
            };

            renderizzaUIInventario(modalInventario, database, stanzaId, mioNome);
        });
    } else {
        renderizzaUIInventario(modalInventario, database, stanzaId, mioNome);
    }
}
