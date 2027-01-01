// inventario-eroe.js - Inventario dell'eroe con Oro, Peso, Equipaggiamento, 30 slot zaino, Drag & Drop, uso consumabili con cura PF e Firebase

import { getDatabase, ref, get, child, onValue, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";
import { calcolaPFMassimi, LIVELLO_MASSIMO } from "./scheda-eroe.js";

const NUMERO_SLOT_ZAINO = 30;
const KG_PER_PUNTO_FORZA = 7.5;
const DEBOUNCE_RIORDINO_MS = 2000;

const NOMI_SLOT_EQUIP = {
    armaPrimaria: "Arma primaria",
    armaSecondaria: "Arma secondaria / Scudo",
    armatura: "Armatura",
    amuleto1: "Amuleto 1",
    amuleto2: "Amuleto 2",
    amuleto3: "Amuleto 3"
};

let unsubscribeInventario = null;
let timerRiordinoFirebase = null;
let riordinoPendente = false;
let listenerUscitaRegistrati = false;

let contestoAttivo = {
    database: null,
    stanzaId: "",
    mioNome: ""
};

let metaPGCache = {
    livello: 1,
    pfMax: null,
    pfAttuali: null,
    datiPG: null
};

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

function storageDisponibile() {
    try {
        const k = "__test_inv_ls__";
        window.localStorage.setItem(k, "1");
        window.localStorage.removeItem(k);
        return true;
    } catch {
        return false;
    }
}

const HAS_LS = typeof window !== "undefined" && storageDisponibile();

function chiaveInventarioLS(stanzaId, mioNome) {
    return `rpg_inv_eroe_${stanzaId || "default"}_${mioNome || "anon"}_v1`;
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
        // Quota piena o modalità privata: ignora senza bloccare il gioco
    }
}

function salvaInventarioCacheLS(stanzaId, mioNome, stato, metaPG) {
    if (!stanzaId || !mioNome) return;
    scriviJSONLS(chiaveInventarioLS(stanzaId, mioNome), {
        stato,
        metaPG: metaPG ? {
            livello: metaPG.livello,
            pfMax: metaPG.pfMax,
            pfAttuali: metaPG.pfAttuali,
            datiPG: metaPG.datiPG
        } : null,
        ts: Date.now()
    });
}

function caricaInventarioCacheLS(stanzaId, mioNome) {
    if (!stanzaId || !mioNome) return null;
    const raw = leggiJSONLS(chiaveInventarioLS(stanzaId, mioNome), null);
    if (!raw || typeof raw !== "object" || !raw.stato) return null;
    return raw;
}

function normalizzaTipoOggetto(tipoRaw) {
    const t = String(tipoRaw || "").toLowerCase().trim();
    if (t.includes("armatura") || t.includes("corazza") || t.includes("veste")) return "armatura";
    if (t.includes("scudo")) return "scudo";
    if (t.includes("amuleto") || t.includes("anello") || t.includes("talismano") || t.includes("collana") || t.includes("gioiello")) return "amuleto";
    if (t.includes("arma") || t.includes("spada") || t.includes("ascia") || t.includes("arco") || t.includes("pugnale") || t.includes("bastone") || t.includes("mazza") || t.includes("lancia") || t.includes("stocco") || t.includes("martello") || t.includes("balestra")) return "arma";
    if (t.includes("pozione") || t.includes("consumabile") || t.includes("cibo") || t.includes("pergamena")) return "consumabile";
    return "oggetto";
}

function eEquipaggiabile(oggetto) {
    if (!oggetto) return false;
    const tipo = normalizzaTipoOggetto(oggetto.tipo || oggetto.categoria);
    return tipo === "arma" || tipo === "scudo" || tipo === "armatura" || tipo === "amuleto";
}

function eImpilabile(oggetto) {
    return !eEquipaggiabile(oggetto);
}

function puoAndareInSlotEquip(oggetto, slotDestinazione) {
    if (!oggetto || !slotDestinazione) return { valido: false, motivo: "Destinazione non valida." };

    const tipo = normalizzaTipoOggetto(oggetto.tipo || oggetto.categoria);
    const nomeSlot = NOMI_SLOT_EQUIP[slotDestinazione] || slotDestinazione;

    if (slotDestinazione === "armatura") {
        if (tipo === "armatura") return { valido: true };
        return { valido: false, motivo: `"${oggetto.nome}" (${oggetto.tipo || tipo}) non può essere indossato nello slot Armatura.` };
    }

    if (slotDestinazione === "amuleto1" || slotDestinazione === "amuleto2" || slotDestinazione === "amuleto3") {
        if (tipo === "amuleto") return { valido: true };
        return { valido: false, motivo: `"${oggetto.nome}" (${oggetto.tipo || tipo}) non può essere messo in ${nomeSlot}.` };
    }

    if (slotDestinazione === "armaPrimaria") {
        if (tipo === "arma" || tipo === "consumabile" || tipo === "oggetto") return { valido: true };
        if (tipo === "scudo") return { valido: false, motivo: `Uno scudo va nella mano secondaria, non in Arma primaria.` };
        if (tipo === "armatura") return { valido: false, motivo: `Un'armatura non può andare in Arma primaria.` };
        return { valido: false, motivo: `"${oggetto.nome}" non può andare in Arma primaria.` };
    }

    if (slotDestinazione === "armaSecondaria") {
        if (tipo === "arma" || tipo === "scudo" || tipo === "consumabile" || tipo === "oggetto") return { valido: true };
        if (tipo === "armatura") return { valido: false, motivo: `Un'armatura non può andare in Arma secondaria / Scudo.` };
        return { valido: false, motivo: `"${oggetto.nome}" non può andare in Arma secondaria / Scudo.` };
    }

    return { valido: false, motivo: `Slot "${nomeSlot}" non riconosciuto.` };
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
    const quantita = eImpilabile(oggetto) ? Math.max(1, parseInt(oggetto.quantita, 10) || 1) : 1;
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

function normalizzaOggettoEquip(oggetto) {
    if (!oggetto || typeof oggetto !== "object") return null;
    return {
        ...oggetto,
        quantita: 1
    };
}

function normalizzaListaZaino(rawZaino) {
    if (!rawZaino) return [];
    const risultati = [];

    const espandiItem = (item, idFallback) => {
        const base = {
            id: item.id || idFallback,
            nome: item.nome || "Oggetto",
            tipo: item.tipo || item.categoria || "oggetto",
            effettoTipo: item.effettoTipo === "curativo" ? "curativo" : "altro",
            curaPF: Math.max(0, parseInt(item.curaPF, 10) || 0),
            peso: parseFloat(String(item.peso ?? 0).replace(",", ".")) || 0,
            quantita: Math.max(1, parseInt(item.quantita, 10) || 1),
            costo: item.costo || "",
            descrizione: item.descrizione || "",
            danno: item.danno || "",
            ca: item.ca || "",
            bonus: item.bonus || "",
            icona: item.icona || ""
        };

        if (eImpilabile(base)) {
            risultati.push(base);
            return;
        }

        // Gli oggetti equipaggiabili non si impilano: li separiamo in singoli pezzi
        const copie = base.quantita;
        for (let c = 0; c < copie; c++) {
            risultati.push({
                ...base,
                id: copie > 1 ? `${base.id}_copy_${c}` : base.id,
                quantita: 1
            });
        }
    };

    if (Array.isArray(rawZaino)) {
        rawZaino.filter(Boolean).forEach((item, idx) => espandiItem(item, `item_${idx}_${Date.now()}`));
    } else if (typeof rawZaino === "object") {
        Object.entries(rawZaino)
            .filter(([, item]) => item && typeof item === "object")
            .forEach(([key, item]) => espandiItem(item, key));
    }

    return risultati;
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

function flushRiordinoZaino() {
    if (timerRiordinoFirebase) {
        clearTimeout(timerRiordinoFirebase);
        timerRiordinoFirebase = null;
    }
    if (!riordinoPendente) return;
    riordinoPendente = false;
    const { database, stanzaId, mioNome } = contestoAttivo;
    salvaStatoSuFirebase(database, stanzaId, mioNome);
}

function pianificaRiordinoZaino(database, stanzaId, mioNome) {
    contestoAttivo = { database, stanzaId, mioNome };
    riordinoPendente = true;
    salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);

    if (timerRiordinoFirebase) clearTimeout(timerRiordinoFirebase);
    timerRiordinoFirebase = setTimeout(() => {
        timerRiordinoFirebase = null;
        if (!riordinoPendente) return;
        riordinoPendente = false;
        salvaStatoSuFirebase(database, stanzaId, mioNome);
    }, DEBOUNCE_RIORDINO_MS);
}

function registraListenerUscita() {
    if (listenerUscitaRegistrati || typeof window === "undefined") return;
    listenerUscitaRegistrati = true;
    window.addEventListener("pagehide", flushRiordinoZaino);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flushRiordinoZaino();
    });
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
             title="${pieno ? `${oggetto.nome} (${peso}) - Trascina o clicca per gestire` : `${etichetta} (Vuoto) - Trascina qui un oggetto compatibile`}"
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
            const mostraBadgeQta = eImpilabile(obj) && obj.quantita > 1;
            const badgeQta = mostraBadgeQta
                ? `<span style="position: absolute; top: 3px; right: 5px; background: #ffcc00; color: #111; font-size: 10px; font-weight: bold; padding: 0 4px; border-radius: 3px;">x${obj.quantita}</span>`
                : "";
            const badgeCura = obj.effettoTipo === "curativo"
                ? `<span style="position: absolute; top: 3px; left: 5px; background: #173624; color: #7bed9f; border: 1px solid #7bed9f; font-size: 9px; font-weight: bold; padding: 0 3px; border-radius: 3px;">+${obj.curaPF}</span>`
                : "";
            slotsZainoHtml += `
                <div class="slot-zaino-box drop-zone-inv" data-drop-type="zaino" data-index="${i}" draggable="true"
                     title="${obj.nome} (${pesoTotObj}) - Trascina o clicca per opzioni"
                     style="position: relative; background: #2b2b2b; border: 1.5px solid #66ccff; border-radius: 6px; aspect-ratio: 1 / 1; min-height: 68px; padding: 6px; cursor: grab; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; box-sizing: border-box; touch-action: none; user-select: none;">
                    ${badgeCura}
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

        <div id="avviso-compatibilita-inv" style="display: none; background: #3b1c1c; border: 1.5px solid #ff6b6b; color: #ffb3b3; border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 13px;"></div>
        <div id="esito-uso-inv" style="display: none; background: #173624; border: 1.5px solid #7bed9f; color: #c8f7dc; border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 13px;"></div>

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

        <div id="pannello-azione-oggetto" style="display: none; background: #2c2618; border: 1.5px solid #ffcc00; border-radius: 8px; padding: 12px 15px; margin-bottom: 16px;"></div>

        <div style="background: #252525; border: 1px solid #444; border-radius: 8px; padding: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
                <div style="font-size: 13px; color: #ff9900; font-weight: bold; text-transform: uppercase;">
                    Zaino — Inventario Disponibile (${statoCorrente.zaino.length} / ${NUMERO_SLOT_ZAINO} slot occupati)
                </div>
                <div style="font-size: 12px; color: #aaa;">
                    Trascina (mouse o dito) o clicca su un oggetto per equipaggiarlo o usarlo. Solo il Master aggiunge oggetti.
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 8px;">
                ${slotsZainoHtml}
            </div>
        </div>
    `;

    const inputOro = document.getElementById("input-oro-eroe");
    if (inputOro) {
        inputOro.addEventListener("change", () => {
            const nuovoOro = Math.max(0, parseInt(inputOro.value, 10) || 0);
            statoCorrente.oro = nuovoOro;
            salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);
            salvaStatoSuFirebase(database, stanzaId, mioNome);
        });
    }

    collegaDragAndDrop(contenitore, database, stanzaId, mioNome, modal);
}

function mostraAvvisoCompatibilita(messaggio) {
    const box = document.getElementById("avviso-compatibilita-inv");
    if (!box) return;
    box.style.display = "block";
    box.textContent = `⚠️ ${messaggio}`;
}

function nascondiAvvisoCompatibilita() {
    const box = document.getElementById("avviso-compatibilita-inv");
    if (!box) return;
    box.style.display = "none";
    box.textContent = "";
}

function mostraEsitoUso(messaggio) {
    const box = document.getElementById("esito-uso-inv");
    if (!box) return;
    box.style.display = "block";
    box.textContent = `✅ ${messaggio}`;
}

function getOggettoDaOrigine(origine) {
    if (!origine) return null;
    if (origine.from === "zaino") return statoCorrente.zaino[origine.index] || null;
    if (origine.from === "equip") return statoCorrente.equipaggiamento[origine.slot] || null;
    return null;
}

function eseguiSpostamentoOggetto(origine, destinazione, database, stanzaId, mioNome, modal) {
    if (!origine || !destinazione) return;

    const oggettoOrigine = getOggettoDaOrigine(origine);
    if (!oggettoOrigine) return;

    if (origine.from === "zaino" && destinazione.to === "equip") {
        const idx = origine.index;
        const slotDest = destinazione.slot;
        const checkDest = puoAndareInSlotEquip(oggettoOrigine, slotDest);
        if (!checkDest.valido) {
            mostraAvvisoCompatibilita(checkDest.motivo);
            return;
        }

        const precedente = statoCorrente.equipaggiamento[slotDest];
        nascondiAvvisoCompatibilita();
        const nuovoZaino = [...statoCorrente.zaino];
        const nuovoEquip = { ...statoCorrente.equipaggiamento };

        const oggettoDaEquipaggiare = normalizzaOggettoEquip(oggettoOrigine);

        if (precedente) {
            nuovoZaino.splice(idx, 1, precedente);
        } else {
            nuovoZaino.splice(idx, 1);
        }
        nuovoEquip[slotDest] = oggettoDaEquipaggiare;

        statoCorrente.zaino = nuovoZaino;
        statoCorrente.equipaggiamento = nuovoEquip;
        riordinoPendente = false;
        if (timerRiordinoFirebase) {
            clearTimeout(timerRiordinoFirebase);
            timerRiordinoFirebase = null;
        }
        salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
        return;
    }

    if (origine.from === "equip" && destinazione.to === "zaino") {
        const slotOrig = origine.slot;
        if (statoCorrente.zaino.length >= NUMERO_SLOT_ZAINO) {
            mostraAvvisoCompatibilita("Lo zaino è pieno (30/30 slot).");
            return;
        }

        nascondiAvvisoCompatibilita();
        const nuovoEquip = { ...statoCorrente.equipaggiamento, [slotOrig]: null };
        const nuovoZaino = [...statoCorrente.zaino];
        const idxDest = typeof destinazione.index === "number" ? destinazione.index : nuovoZaino.length;

        const oggettoDaRiporre = normalizzaOggettoEquip(oggettoOrigine);

        if (nuovoZaino[idxDest]) {
            const oggettoZaino = nuovoZaino[idxDest];
            nuovoZaino[idxDest] = oggettoDaRiporre;
            nuovoZaino.push(oggettoZaino);
        } else {
            nuovoZaino.push(oggettoDaRiporre);
        }

        statoCorrente.equipaggiamento = nuovoEquip;
        statoCorrente.zaino = nuovoZaino;
        riordinoPendente = false;
        if (timerRiordinoFirebase) {
            clearTimeout(timerRiordinoFirebase);
            timerRiordinoFirebase = null;
        }
        salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
        return;
    }

    if (origine.from === "equip" && destinazione.to === "equip") {
        const slotA = origine.slot;
        const slotB = destinazione.slot;
        if (!slotA || !slotB || slotA === slotB) return;

        const objB = statoCorrente.equipaggiamento[slotB] || null;
        const checkAsuB = puoAndareInSlotEquip(oggettoOrigine, slotB);
        if (!checkAsuB.valido) {
            mostraAvvisoCompatibilita(checkAsuB.motivo);
            return;
        }
        if (objB) {
            const checkBsuA = puoAndareInSlotEquip(objB, slotA);
            if (!checkBsuA.valido) {
                mostraAvvisoCompatibilita(checkBsuA.motivo);
                return;
            }
        }

        nascondiAvvisoCompatibilita();
        const nuovoEquip = { ...statoCorrente.equipaggiamento };
        nuovoEquip[slotA] = objB ? normalizzaOggettoEquip(objB) : null;
        nuovoEquip[slotB] = normalizzaOggettoEquip(oggettoOrigine);

        statoCorrente.equipaggiamento = nuovoEquip;
        riordinoPendente = false;
        if (timerRiordinoFirebase) {
            clearTimeout(timerRiordinoFirebase);
            timerRiordinoFirebase = null;
        }
        salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);
        salvaStatoSuFirebase(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
        return;
    }

    if (origine.from === "zaino" && destinazione.to === "zaino") {
        const idxA = origine.index;
        const idxB = destinazione.index;
        if (typeof idxA !== "number" || typeof idxB !== "number" || idxA === idxB) return;

        nascondiAvvisoCompatibilita();
        const nuovoZaino = [...statoCorrente.zaino];
        const [spostato] = nuovoZaino.splice(idxA, 1);
        const targetPos = Math.min(nuovoZaino.length, idxB);
        nuovoZaino.splice(targetPos, 0, spostato);

        statoCorrente.zaino = nuovoZaino;
        pianificaRiordinoZaino(database, stanzaId, mioNome);
        renderizzaUIInventario(modal, database, stanzaId, mioNome);
    }
}

function valutaDestinazionePerOrigine(origine, zone) {
    const obj = getOggettoDaOrigine(origine);
    if (!obj || !zone) return true;
    if (zone.dataset.dropType === "equip") {
        return puoAndareInSlotEquip(obj, zone.dataset.slot).valido;
    }
    return true;
}

function evidenziaDropZone(el, attiva, consentita = true) {
    if (!el) return;
    if (attiva) {
        const colore = consentita ? "#ffcc00" : "#ff4d4d";
        el.style.boxShadow = `0 0 0 2.5px ${colore}`;
        el.style.transform = "scale(1.03)";
    } else {
        el.style.boxShadow = "";
        el.style.transform = "";
    }
}

function collegaDragAndDrop(contenitore, database, stanzaId, mioNome, modal) {
    let dragOrigine = null;
    let ultimaDropEvidenziata = null;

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
            const consentita = valutaDestinazionePerOrigine(dragOrigine, zone);
            e.dataTransfer.dropEffect = consentita ? "move" : "none";
            if (ultimaDropEvidenziata && ultimaDropEvidenziata !== zone) {
                evidenziaDropZone(ultimaDropEvidenziata, false);
            }
            ultimaDropEvidenziata = zone;
            evidenziaDropZone(zone, true, consentita);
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

        if (ghostEl) ghostEl.style.display = "none";
        const target = document.elementFromPoint(e.clientX, e.clientY);
        if (ghostEl) ghostEl.style.display = "flex";

        const dropZone = target ? target.closest(".drop-zone-inv") : null;
        if (ultimaDropEvidenziata && ultimaDropEvidenziata !== dropZone) {
            evidenziaDropZone(ultimaDropEvidenziata, false);
        }
        ultimaDropEvidenziata = dropZone;
        if (dropZone) {
            const consentita = valutaDestinazionePerOrigine(touchState.origine, dropZone);
            evidenziaDropZone(dropZone, true, consentita);
        }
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

async function usaConsumabileDaZaino(index, oggetto, database, stanzaId, mioNome, modal) {
    const nuovoZaino = [...statoCorrente.zaino];
    if (!nuovoZaino[index]) return;

    const isCurativo = oggetto.effettoTipo === "curativo";
    const curaPF = isCurativo ? Math.max(0, parseInt(oggetto.curaPF, 10) || 0) : 0;

    if (eImpilabile(oggetto) && nuovoZaino[index].quantita > 1) {
        nuovoZaino[index] = { ...nuovoZaino[index], quantita: nuovoZaino[index].quantita - 1 };
    } else {
        nuovoZaino.splice(index, 1);
    }

    const pesoAttuale = calcolaPesoTotaleInventario({
        ...statoCorrente,
        zaino: nuovoZaino
    });

    const payloadUpdate = {
        oro: statoCorrente.oro,
        inventarioZaino: nuovoZaino,
        equipaggiamento: statoCorrente.equipaggiamento,
        pesoAttuale
    };

    let messaggioCura = "";

    if (isCurativo && curaPF > 0 && database && stanzaId && mioNome) {
        let datiPG = metaPGCache.datiPG;
        if (!datiPG) {
            const snap = await get(child(ref(database), `stanze/${stanzaId}/personaggi/${mioNome}`));
            datiPG = snap.val() || {};
        }

        const livello = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(datiPG.livello ?? metaPGCache.livello, 10) || 1));
        const pfMax = parseInt(datiPG.pfMax ?? metaPGCache.pfMax, 10) || calcolaPFMassimi(datiPG, livello).pfMax;
        const pfAttualiRaw = datiPG.pfAttuali !== undefined && datiPG.pfAttuali !== null
            ? datiPG.pfAttuali
            : metaPGCache.pfAttuali;
        const pfAttuali = (pfAttualiRaw !== undefined && pfAttualiRaw !== null)
            ? Math.max(0, parseInt(pfAttualiRaw, 10) || 0)
            : pfMax;

        const nuoviPF = Math.min(pfMax, pfAttuali + curaPF);
        const curatiEffettivi = Math.max(0, nuoviPF - pfAttuali);

        payloadUpdate.pfAttuali = nuoviPF;
        payloadUpdate.pfMax = pfMax;

        metaPGCache = {
            livello,
            pfMax,
            pfAttuali: nuoviPF,
            datiPG: { ...datiPG, pfAttuali: nuoviPF, pfMax }
        };

        messaggioCura = ` — PF ricaricati: +${curatiEffettivi} (${pfAttuali} → ${nuoviPF}/${pfMax} PF)`;
    }

    statoCorrente.zaino = nuovoZaino;
    riordinoPendente = false;
    if (timerRiordinoFirebase) {
        clearTimeout(timerRiordinoFirebase);
        timerRiordinoFirebase = null;
    }
    salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);

    if (database && stanzaId && mioNome) {
        try {
            await update(ref(database, `stanze/${stanzaId}/personaggi/${mioNome}`), payloadUpdate);
        } catch (err) {
            console.error("Errore salvataggio consumabile/inventario:", err);
        }
    }

    renderizzaUIInventario(modal, database, stanzaId, mioNome);
    mostraEsitoUso(`Hai usato "${oggetto.nome}"${messaggioCura}.`);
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
    const isConsumabile = tipo === "consumabile";
    const isCurativo = oggetto.effettoTipo === "curativo";
    const curaPF = Math.max(0, parseInt(oggetto.curaPF, 10) || 0);
    const pesoUnit = formattaPeso(oggetto.peso || 0);
    const pesoTot = formattaPeso(getPesoOggetto(oggetto));
    const qtaVisibile = eImpilabile(oggetto) ? oggetto.quantita : 1;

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
    } else if (!isConsumabile) {
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armaPrimaria" style="background: #555; color: #fff; border: 1px solid #888; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Metti in Mano Primaria</button>`;
        bottoniEquip += `<button type="button" class="btn-eq-azione" data-target="armaSecondaria" style="background: #555; color: #fff; border: 1px solid #888; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Metti in Mano Secondaria</button>`;
    }

    const labelUsa = isCurativo && curaPF > 0
        ? `Usa (Cura +${curaPF} PF)`
        : "Usa";

    pannello.style.display = "block";
    pannello.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
            <div>
                <div style="font-size: 16px; font-weight: bold; color: #ffcc00;">
                    ${getIconaOggetto(oggetto)} ${oggetto.nome} ${qtaVisibile > 1 ? `(x${qtaVisibile})` : ""}
                </div>
                <div style="font-size: 12px; color: #ccc; margin-top: 3px;">
                    Tipo: <b>${oggetto.tipo || "Oggetto"}</b>
                    &bull; Effetto: <b>${isCurativo ? `Curativo (+${curaPF} PF)` : "Altro"}</b>
                    &bull; Peso unitario: <b>${pesoUnit}</b> &bull; Peso totale: <b>${pesoTot}</b>
                    ${oggetto.costo ? ` &bull; Costo: <b>${oggetto.costo}</b>` : ""}
                    ${oggetto.danno ? ` &bull; Danno: <b>${oggetto.danno}</b>` : ""}
                    ${oggetto.ca ? ` &bull; CA: <b>${oggetto.ca}</b>` : ""}
                </div>
                ${oggetto.descrizione ? `<div style="font-size: 13px; color: #eee; margin-top: 6px;">${oggetto.descrizione}</div>` : ""}
            </div>
            <button type="button" id="btn-chiudi-dettaglio-obj" style="background: transparent; color: #aaa; border: 1px solid #666; border-radius: 4px; padding: 3px 8px; cursor: pointer;">✕</button>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
            ${isConsumabile ? `<button type="button" id="btn-usa-consumabile" style="background: #28a745; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">${labelUsa}</button>` : ""}
            ${bottoniEquip}
            <button type="button" id="btn-scarta-oggetto" style="background: #d9534f; color: #fff; border: none; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Scarta oggetto</button>
        </div>
    `;

    document.getElementById("btn-chiudi-dettaglio-obj")?.addEventListener("click", () => {
        pannello.style.display = "none";
    });

    document.getElementById("btn-usa-consumabile")?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
            await usaConsumabileDaZaino(index, oggetto, database, stanzaId, mioNome, modal);
        } finally {
            if (btn) btn.disabled = false;
        }
    });

    pannello.querySelectorAll(".btn-eq-azione").forEach(btn => {
        btn.addEventListener("click", () => {
            equipaggiaDaZaino(index, btn.dataset.target, database, stanzaId, mioNome, modal);
        });
    });

    document.getElementById("btn-scarta-oggetto")?.addEventListener("click", () => {
        if (!confirm(`Vuoi davvero scartare "${oggetto.nome}" dal tuo inventario?`)) return;
        const nuovoZaino = [...statoCorrente.zaino];
        nuovoZaino.splice(index, 1);
        statoCorrente.zaino = nuovoZaino;
        riordinoPendente = false;
        if (timerRiordinoFirebase) {
            clearTimeout(timerRiordinoFirebase);
            timerRiordinoFirebase = null;
        }
        salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);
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
                    ${oggetto.costo ? ` &bull; Costo: <b>${oggetto.costo}</b>` : ""}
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
    registraListenerUscita();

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

    contestoAttivo = { database, stanzaId: stanzaId || "", mioNome: mioNome || "" };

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
            flushRiordinoZaino();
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

    // Ripristina subito la cache localStorage prima di attendere Firebase
    const cacheLS = caricaInventarioCacheLS(stanzaId, mioNome);
    if (cacheLS && cacheLS.stato) {
        statoCorrente = {
            oro: Math.max(0, parseInt(cacheLS.stato.oro, 10) || 0),
            zaino: normalizzaListaZaino(cacheLS.stato.zaino),
            equipaggiamento: {
                armaPrimaria: normalizzaOggettoEquip(cacheLS.stato.equipaggiamento?.armaPrimaria),
                armaSecondaria: normalizzaOggettoEquip(cacheLS.stato.equipaggiamento?.armaSecondaria),
                armatura: normalizzaOggettoEquip(cacheLS.stato.equipaggiamento?.armatura),
                amuleto1: normalizzaOggettoEquip(cacheLS.stato.equipaggiamento?.amuleto1),
                amuleto2: normalizzaOggettoEquip(cacheLS.stato.equipaggiamento?.amuleto2),
                amuleto3: normalizzaOggettoEquip(cacheLS.stato.equipaggiamento?.amuleto3)
            },
            forzaTotale: Math.max(1, parseInt(cacheLS.stato.forzaTotale, 10) || 10),
            pesoTrasportabileCustom: cacheLS.stato.pesoTrasportabileCustom ?? null
        };
        if (cacheLS.metaPG) {
            metaPGCache = cacheLS.metaPG;
        }
        renderizzaUIInventario(modalInventario, database, stanzaId, mioNome);
    }

    if (database && stanzaId && mioNome) {
        const pgRef = ref(database, `stanze/${stanzaId}/personaggi/${mioNome}`);
        unsubscribeInventario = onValue(pgRef, (snapshot) => {
            const dati = snapshot.val() || {};
            const eqSalvato = dati.equipaggiamento || {};

            metaPGCache = {
                livello: Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(dati.livello, 10) || 1)),
                pfMax: dati.pfMax !== undefined ? Number(dati.pfMax) : null,
                pfAttuali: dati.pfAttuali !== undefined ? Number(dati.pfAttuali) : null,
                datiPG: dati
            };

            const zainoDB = normalizzaListaZaino(dati.inventarioZaino || dati.inventario);
            const statoDB = {
                oro: Math.max(0, parseInt(dati.oro, 10) || 0),
                zaino: riordinoPendente ? statoCorrente.zaino : zainoDB,
                equipaggiamento: {
                    armaPrimaria: normalizzaOggettoEquip(eqSalvato.armaPrimaria),
                    armaSecondaria: normalizzaOggettoEquip(eqSalvato.armaSecondaria),
                    armatura: normalizzaOggettoEquip(eqSalvato.armatura),
                    amuleto1: normalizzaOggettoEquip(eqSalvato.amuleto1),
                    amuleto2: normalizzaOggettoEquip(eqSalvato.amuleto2),
                    amuleto3: normalizzaOggettoEquip(eqSalvato.amuleto3)
                },
                forzaTotale: calcolaForzaTotale(dati),
                pesoTrasportabileCustom: dati.pesoTrasportabile !== undefined ? Number(dati.pesoTrasportabile) : null
            };

            statoCorrente = statoDB;
            salvaInventarioCacheLS(stanzaId, mioNome, statoCorrente, metaPGCache);
            renderizzaUIInventario(modalInventario, database, stanzaId, mioNome);
        });
    } else {
        renderizzaUIInventario(modalInventario, database, stanzaId, mioNome);
    }
}
