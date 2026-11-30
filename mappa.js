// mappa.js - Mappa del mondo con immagine ./mappa.png, zoom, pan fluido e gestione libera dei pin

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const PERCORSO_IMMAGINE_MAPPA = "./mappa.png";
const LUOGHI_PREDEFINITI = [];

let statoMappa = {
    luoghi: [],
    tratti: []
};
let luogoSelezionatoId = "";
let modalitaEditor = "esplora"; // "esplora" | "aggiungi_luogo" | "disegna"
let staDisegnando = false;
let trattoCorrente = [];

// Stato zoom e trascinamento
let scalaMappa = 1;
let offsetXMappa = 0;
let offsetYMappa = 0;
let staTrascinandoMappa = false;
let dragStartX = 0;
let dragStartY = 0;

function estraiIdStanzaSicuro(stanzaPassata) {
    if (stanzaPassata && String(stanzaPassata).trim() !== "") {
        const raw = String(stanzaPassata).trim();
        const match = raw.match(/[?&]stanza=(\d+)|(\d{6,})/);
        return match ? (match[1] || match[2]) : raw;
    }
    const urlParams = new URLSearchParams(window.location.search);
    const daUrl = urlParams.get("stanza");
    if (daUrl && daUrl.trim() !== "") return daUrl.trim();

    const daStorage = localStorage.getItem("idStanzaPredefinita") || localStorage.getItem("stanzaIdAttuale") || "";
    if (daStorage && daStorage.trim() !== "") return daStorage.trim();

    return "locale";
}

function chiaveStorageMappa(stanzaId) {
    return `mappa_mondo_${stanzaId || "locale"}`;
}

function getIconaLuogo(tipo) {
    const t = String(tipo || "").toLowerCase();
    if (t.includes("città") || t.includes("citta") || t.includes("porto")) return "🏰";
    if (t.includes("pianura") || t.includes("valle")) return "🌾";
    if (t.includes("montagna") || t.includes("picchi")) return "⛰️";
    if (t.includes("foresta") || t.includes("bosco")) return "🌲";
    if (t.includes("oceano") || t.includes("mare")) return "🌊";
    return "📍";
}

function normalizzaLuoghi(raw) {
    if (!raw) return [];
    const lista = Array.isArray(raw)
        ? raw
        : (typeof raw === "object" ? Object.values(raw) : []);

    return lista
        .filter(item => item && typeof item === "object" && item.nome)
        .map((item, idx) => ({
            id: item.id || `luogo_${idx}_${Date.now()}`,
            nome: String(item.nome),
            tipo: String(item.tipo || "Città"),
            x: Math.max(0, Math.min(100, Number(item.x) || 50)),
            y: Math.max(0, Math.min(100, Number(item.y) || 50)),
            descrizione: String(item.descrizione || "")
        }));
}

function normalizzaTratti(raw) {
    if (!raw) return [];
    const lista = Array.isArray(raw)
        ? raw
        : (typeof raw === "object" ? Object.values(raw) : []);

    return lista
        .filter(tratto => Array.isArray(tratto) && tratto.length > 1)
        .map(tratto =>
            tratto
                .filter(p => p && typeof p.x === "number" && typeof p.y === "number")
                .map(p => ({
                    x: Math.max(0, Math.min(100, p.x)),
                    y: Math.max(0, Math.min(100, p.y))
                }))
        )
        .filter(tratto => tratto.length > 1);
}

function salvaInLocale(stanzaId) {
    try {
        localStorage.setItem(chiaveStorageMappa(stanzaId), JSON.stringify(statoMappa));
    } catch (_) {}
}

function caricaDaLocale(stanzaId) {
    try {
        const raw = localStorage.getItem(chiaveStorageMappa(stanzaId));
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return {
            luoghi: normalizzaLuoghi(parsed.luoghi),
            tratti: normalizzaTratti(parsed.tratti)
        };
    } catch (_) {
        return null;
    }
}

async function caricaUnaVoltaDaFirebase(database, stanzaId) {
    if (!database || !stanzaId || stanzaId === "locale") return null;
    try {
        const snap = await get(child(ref(database), `stanze/${stanzaId}/mappa`));
        const dati = snap.val();
        if (!dati) return { luoghi: [], tratti: [] };
        return {
            luoghi: normalizzaLuoghi(dati.luoghi),
            tratti: normalizzaTratti(dati.tratti)
        };
    } catch (err) {
        console.error("Errore lettura mappa da Firebase:", err);
        return null;
    }
}

async function sincronizzaSuFirebase(database, stanzaId) {
    if (!database || !stanzaId || stanzaId === "locale") {
        alert("Salvato in locale sul browser (nessuna stanza Firebase attiva).");
        return;
    }
    try {
        await update(ref(database, `stanze/${stanzaId}/mappa`), {
            luoghi: statoMappa.luoghi,
            tratti: statoMappa.tratti,
            aggiornatoIl: Date.now()
        });
        salvaInLocale(stanzaId);
        alert("Mappa inviata su Firebase per questa stanza!");
    } catch (err) {
        console.error("Errore salvataggio mappa su Firebase:", err);
        alert("Errore durante l'invio su Firebase: " + err.message);
    }
}

function applicaTrasformazioneMappa(duranteTrascinamento = false) {
    const canvas = document.getElementById("canvas-mappa-trasformabile");
    const labelZoom = document.getElementById("etichetta-zoom-mappa");
    if (canvas) {
        canvas.style.transition = duranteTrascinamento ? "none" : "transform 0.06s ease-out";
        canvas.style.transform = `translate3d(${offsetXMappa}px, ${offsetYMappa}px, 0) scale(${scalaMappa})`;
    }
    if (labelZoom) {
        labelZoom.textContent = `${Math.round(scalaMappa * 100)}%`;
    }
}

function impostaZoomMappa(nuovaScala) {
    scalaMappa = Math.max(0.5, Math.min(10, Math.round(nuovaScala * 100) / 100));
    if (scalaMappa === 1) {
        offsetXMappa = 0;
        offsetYMappa = 0;
    }
    applicaTrasformazioneMappa(false);
}

function costruisciSfondoETrattiMappa() {
    const lineeTratti = (statoMappa.tratti || [])
        .map(tratto => {
            const pts = tratto.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
            return `<polyline points="${pts}" fill="none" stroke="#ff9900" stroke-width="0.55" stroke-linecap="round" stroke-linejoin="round" opacity="0.92" />`;
        })
        .join("");

    return `
        <img id="img-mappa-mondo" src="${PERCORSO_IMMAGINE_MAPPA}" alt="Mappa del Mondo" draggable="false"
             style="width: 100%; height: 100%; object-fit: contain; display: block; user-select: none; -webkit-user-drag: none; pointer-events: none;">
        <svg id="svg-tratti-mappa" viewBox="0 0 100 100" preserveAspectRatio="none"
             style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 3;">
            <g id="layer-tratti-mappa">${lineeTratti}</g>
        </svg>
    `;
}

function renderizzaDettaglioLuogo(stanzaId) {
    const box = document.getElementById("dettaglio-luogo-mappa");
    if (!box) return;

    if (!statoMappa.luoghi || statoMappa.luoghi.length === 0) {
        box.innerHTML = `<span style="color: #aaa; font-size: 13px;">Nessun pin presente sulla mappa. Usa "+ Aggiungi Città / Luogo" per crearne uno.</span>`;
        return;
    }

    const luogo = statoMappa.luoghi.find(l => l.id === luogoSelezionatoId) || statoMappa.luoghi[0];
    luogoSelezionatoId = luogo.id;

    box.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
            <div>
                <div style="font-size: 16px; font-weight: bold; color: #ffcc00;">
                    ${getIconaLuogo(luogo.tipo)} ${luogo.nome}
                    <span style="font-size: 12px; background: #333; color: #66ccff; padding: 2px 8px; border-radius: 4px; margin-left: 6px;">${luogo.tipo}</span>
                </div>
                <p style="margin: 6px 0 0 0; font-size: 13px; color: #e5e5e5;">
                    ${luogo.descrizione || "Nessuna descrizione disponibile per questo luogo."}
                </p>
            </div>
            <button type="button" id="btn-elimina-luogo-mappa" style="background: #8b2626; color: #fff; border: 1px solid #d9534f; border-radius: 4px; padding: 5px 10px; cursor: pointer; font-size: 12px;">
                Rimuovi pin
            </button>
        </div>
    `;

    document.getElementById("btn-elimina-luogo-mappa")?.addEventListener("click", () => {
        statoMappa.luoghi = statoMappa.luoghi.filter(l => l.id !== luogo.id);
        luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
        salvaInLocale(stanzaId);
        renderizzaMappaInterattiva(stanzaId);
    });
}

function renderizzaMappaInterattiva(stanzaId) {
    const canvas = document.getElementById("canvas-mappa-trasformabile");
    if (!canvas) return;

    const markersHtml = (statoMappa.luoghi || []).map(luogo => {
        const selezionato = luogo.id === luogoSelezionatoId;
        return `
            <button type="button" class="pin-luogo-mappa" data-id="${luogo.id}"
                    title="${luogo.nome} (${luogo.tipo})"
                    style="position: absolute; left: ${luogo.x}%; top: ${luogo.y}%; transform: translate(-50%, -50%);
                           background: ${selezionato ? "#ffcc00" : "rgba(22, 22, 22, 0.9)"};
                           color: ${selezionato ? "#111" : "#fff"};
                           border: 2px solid ${selezionato ? "#fff" : "#ffcc00"};
                           border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: bold;
                           cursor: pointer; z-index: 5; box-shadow: 0 3px 10px rgba(0,0,0,0.65);
                           display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;">
                <span>${getIconaLuogo(luogo.tipo)}</span>
                <span>${luogo.nome}</span>
            </button>
        `;
    }).join("");

    canvas.innerHTML = `
        ${costruisciSfondoETrattiMappa()}
        <div id="layer-pin-mappa" style="position: absolute; inset: 0; pointer-events: none; z-index: 4;">
            ${markersHtml}
        </div>
    `;

    applicaTrasformazioneMappa(staTrascinandoMappa);

    canvas.querySelectorAll(".pin-luogo-mappa").forEach(btn => {
        btn.style.pointerEvents = "auto";
        btn.addEventListener("pointerdown", (e) => {
            e.stopPropagation();
        });
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (modalitaEditor !== "esplora") return;
            luogoSelezionatoId = btn.dataset.id;
            renderizzaMappaInterattiva(stanzaId);
            renderizzaDettaglioLuogo(stanzaId);
        });
    });

    renderizzaDettaglioLuogo(stanzaId);
}

function getPercentualiDaEvento(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 50, y: 50 };
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

function aggiornaAnteprimaTratto() {
    const layerTratti = document.getElementById("layer-tratti-mappa");
    if (!layerTratti || trattoCorrente.length < 2) return;

    const pts = trattoCorrente.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
    let anteprima = document.getElementById("tratto-anteprima-attivo");
    if (!anteprima) {
        anteprima = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        anteprima.setAttribute("id", "tratto-anteprima-attivo");
        anteprima.setAttribute("fill", "none");
        anteprima.setAttribute("stroke", "#ffcc00");
        anteprima.setAttribute("stroke-width", "0.65");
        anteprima.setAttribute("stroke-linecap", "round");
        anteprima.setAttribute("stroke-linejoin", "round");
        layerTratti.appendChild(anteprima);
    }
    anteprima.setAttribute("points", pts);
}

export function apriMappa(arg1, arg2) {
    let database = null;
    let stanzaId = "";

    if (arg1 && typeof arg1 === "object") {
        database = arg1;
        stanzaId = estraiIdStanzaSicuro(arg2);
    } else {
        database = getDatabase();
        stanzaId = estraiIdStanzaSicuro(arg1);
    }

    let modalMappa = document.getElementById("modal-mappa-gioco");

    if (!modalMappa) {
        modalMappa = document.createElement("div");
        modalMappa.id = "modal-mappa-gioco";
        modalMappa.style.cssText = `
            position: fixed; top: 5%; left: 6%; width: 88%; height: 90%;
            background: #1c1c1c; color: #fff; padding: 18px 20px; border-radius: 10px;
            box-shadow: 0 0 30px rgba(0,0,0,0.88); z-index: 1000; display: flex; flex-direction: column;
            font-family: sans-serif; box-sizing: border-box; user-select: none;
        `;

        modalMappa.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; border-bottom: 1px solid #3c3c3c; padding-bottom: 10px; margin-bottom: 12px; flex-wrap: wrap;">
                <div>
                    <h2 style="margin: 0; color: #ffcc00;">Mappa del Mondo</h2>
                    <div style="font-size: 12px; color: #7bed9f;">Rotellina o pulsanti per zoomare • Trascina in modalità Esplora per spostarti</div>
                </div>
                <div style="display: flex; gap: 6px; flex-wrap: wrap; align-items: center;">
                    <button type="button" id="btn-zoom-meno" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 9px; cursor: pointer;">➖</button>
                    <span id="etichetta-zoom-mappa" style="min-width: 48px; text-align: center; font-size: 12px; color: #ffcc00; font-weight: bold;">100%</span>
                    <button type="button" id="btn-zoom-piu" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 9px; cursor: pointer;">➕</button>
                    <button type="button" id="btn-zoom-reset" style="background: #333; color: #66ccff; border: 1px solid #66ccff; border-radius: 4px; padding: 6px 9px; cursor: pointer; font-size: 12px;">Centra</button>

                    <button type="button" id="btn-modo-esplora" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Esplora</button>
                    <button type="button" id="btn-modo-luogo" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">+ Aggiungi Città / Luogo</button>
                    <button type="button" id="btn-modo-disegna" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">✏️ Disegna sulla Mappa</button>
                    <button type="button" id="btn-pulisci-tratti" style="background: #333; color: #ff9999; border: 1px solid #8b2626; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Pulisci tratti</button>
                    <button type="button" id="btn-scarica-fb" style="background: #2b4c7e; color: #fff; border: 1px solid #66ccff; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Scarica da FB</button>
                    <button type="button" id="btn-salva-mappa-fb" style="background: #28a745; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">Salva su FB</button>
                    <button type="button" id="chiudi-mappa-gioco" style="background: #d9534f; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">Chiudi</button>
                </div>
            </div>

            <div id="barra-nuovo-luogo" style="display: none; background: #282419; border: 1px solid #ffcc00; border-radius: 8px; padding: 10px 12px; margin-bottom: 10px; gap: 8px; flex-wrap: wrap; align-items: center;">
                <span style="font-size: 13px; color: #ffcc00; font-weight: bold;">Clicca un punto della mappa per posizionarci:</span>
                <input type="text" id="input-nuovo-luogo-nome" placeholder="Nome (es. Baia d'Argento)" style="padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #161616; color: #fff; user-select: text;">
                <select id="select-nuovo-luogo-tipo" style="padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #161616; color: #fff;">
                    <option value="Città">Città</option>
                    <option value="Pianura">Pianura</option>
                    <option value="Montagna">Montagna</option>
                    <option value="Foresta">Foresta</option>
                    <option value="Oceano">Oceano</option>
                </select>
                <input type="text" id="input-nuovo-luogo-desc" placeholder="Breve nota sul luogo" style="flex: 1; min-width: 160px; padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #161616; color: #fff; user-select: text;">
            </div>

            <div id="viewport-mappa-mondo" style="flex: 1; min-height: 260px; position: relative; background: #12283d; border: 2px solid #444; border-radius: 8px; overflow: hidden; touch-action: none; user-select: none;">
                <div id="canvas-mappa-trasformabile" style="position: relative; width: 100%; height: 100%; transform-origin: center center; will-change: transform; user-select: none;"></div>
            </div>

            <div id="dettaglio-luogo-mappa" style="background: #252525; border: 1px solid #444; border-radius: 8px; padding: 10px 14px; margin-top: 10px;"></div>
        `;

        document.body.appendChild(modalMappa);

        const viewport = document.getElementById("viewport-mappa-mondo");
        const canvas = document.getElementById("canvas-mappa-trasformabile");

        const aggiornaBottoniModalita = () => {
            const bEsplora = document.getElementById("btn-modo-esplora");
            const bLuogo = document.getElementById("btn-modo-luogo");
            const bDisegna = document.getElementById("btn-modo-disegna");
            const barraLuogo = document.getElementById("barra-nuovo-luogo");

            if (bEsplora) {
                bEsplora.style.background = modalitaEditor === "esplora" ? "#ffcc00" : "#333";
                bEsplora.style.color = modalitaEditor === "esplora" ? "#111" : "#fff";
            }
            if (bLuogo) {
                bLuogo.style.background = modalitaEditor === "aggiungi_luogo" ? "#ffcc00" : "#333";
                bLuogo.style.color = modalitaEditor === "aggiungi_luogo" ? "#111" : "#fff";
            }
            if (bDisegna) {
                bDisegna.style.background = modalitaEditor === "disegna" ? "#ffcc00" : "#333";
                bDisegna.style.color = modalitaEditor === "disegna" ? "#111" : "#fff";
            }
            if (barraLuogo) {
                barraLuogo.style.display = modalitaEditor === "aggiungi_luogo" ? "flex" : "none";
            }
            if (viewport) {
                if (modalitaEditor === "esplora") {
                    viewport.style.cursor = staTrascinandoMappa ? "grabbing" : "grab";
                } else {
                    viewport.style.cursor = "crosshair";
                }
            }
        };

        document.getElementById("btn-zoom-piu").addEventListener("click", () => {
            impostaZoomMappa(scalaMappa + 0.4);
        });

        document.getElementById("btn-zoom-meno").addEventListener("click", () => {
            impostaZoomMappa(scalaMappa - 0.4);
        });

        document.getElementById("btn-zoom-reset").addEventListener("click", () => {
            scalaMappa = 1;
            offsetXMappa = 0;
            offsetYMappa = 0;
            applicaTrasformazioneMappa(false);
        });

        viewport.addEventListener("wheel", (e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.35 : -0.35;
            impostaZoomMappa(scalaMappa + delta);
        }, { passive: false });

        viewport.addEventListener("dragstart", (e) => {
            e.preventDefault();
        });

        document.getElementById("btn-modo-esplora").addEventListener("click", () => {
            modalitaEditor = "esplora";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-modo-luogo").addEventListener("click", () => {
            modalitaEditor = "aggiungi_luogo";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-modo-disegna").addEventListener("click", () => {
            modalitaEditor = "disegna";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-pulisci-tratti").addEventListener("click", () => {
            statoMappa.tratti = [];
            salvaInLocale(stanzaId);
            renderizzaMappaInterattiva(stanzaId);
        });

        document.getElementById("btn-scarica-fb").addEventListener("click", async () => {
            const datiFb = await caricaUnaVoltaDaFirebase(database, stanzaId);
            if (!datiFb) {
                alert("Errore o nessuna mappa salvata su Firebase per questa stanza.");
                return;
            }
            statoMappa = datiFb;
            luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
            salvaInLocale(stanzaId);
            renderizzaMappaInterattiva(stanzaId);
            alert("Mappa scaricata da Firebase e salvata in locale!");
        });

        document.getElementById("btn-salva-mappa-fb").addEventListener("click", () => {
            sincronizzaSuFirebase(database, stanzaId);
        });

        document.getElementById("chiudi-mappa-gioco").addEventListener("click", () => {
            staTrascinandoMappa = false;
            staDisegnando = false;
            modalMappa.style.display = "none";
        });

        viewport.addEventListener("pointerdown", (e) => {
            if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;

            if (modalitaEditor === "esplora") {
                e.preventDefault();
                staTrascinandoMappa = true;
                dragStartX = e.clientX - offsetXMappa;
                dragStartY = e.clientY - offsetYMappa;
                viewport.style.cursor = "grabbing";
                return;
            }

            const coords = getPercentualiDaEvento(canvas, e.clientX, e.clientY);

            if (modalitaEditor === "aggiungi_luogo") {
                const nomeInput = document.getElementById("input-nuovo-luogo-nome");
                const tipoSelect = document.getElementById("select-nuovo-luogo-tipo");
                const descInput = document.getElementById("input-nuovo-luogo-desc");

                const nome = (nomeInput?.value || "").trim() || `Luogo ${statoMappa.luoghi.length + 1}`;
                const tipo = tipoSelect?.value || "Città";
                const descrizione = (descInput?.value || "").trim();

                const nuovo = {
                    id: `luogo_${Date.now()}`,
                    nome,
                    tipo,
                    x: coords.x,
                    y: coords.y,
                    descrizione
                };

                statoMappa.luoghi = [...statoMappa.luoghi, nuovo];
                luogoSelezionatoId = nuovo.id;
                if (nomeInput) nomeInput.value = "";
                if (descInput) descInput.value = "";

                salvaInLocale(stanzaId);
                renderizzaMappaInterattiva(stanzaId);
                return;
            }

            if (modalitaEditor === "disegna") {
                e.preventDefault();
                staDisegnando = true;
                trattoCorrente = [coords];
            }
        });

        window.addEventListener("pointermove", (e) => {
            if (staTrascinandoMappa && modalitaEditor === "esplora") {
                if (e.buttons === 0 && e.pointerType === "mouse") {
                    staTrascinandoMappa = false;
                    applicaTrasformazioneMappa(false);
                    if (viewport) viewport.style.cursor = "grab";
                    return;
                }
                offsetXMappa = e.clientX - dragStartX;
                offsetYMappa = e.clientY - dragStartY;
                applicaTrasformazioneMappa(true);
                return;
            }

            if (!staDisegnando || modalitaEditor !== "disegna") return;
            const coords = getPercentualiDaEvento(canvas, e.clientX, e.clientY);
            trattoCorrente.push(coords);
            aggiornaAnteprimaTratto();
        });

        const rilasciaPuntatore = () => {
            if (staTrascinandoMappa) {
                staTrascinandoMappa = false;
                applicaTrasformazioneMappa(false);
                if (viewport) {
                    viewport.style.cursor = modalitaEditor === "esplora" ? "grab" : "crosshair";
                }
            }

            if (staDisegnando) {
                staDisegnando = false;
                if (trattoCorrente.length > 1) {
                    statoMappa.tratti = [...statoMappa.tratti, trattoCorrente];
                    salvaInLocale(stanzaId);
                    renderizzaMappaInterattiva(stanzaId);
                }
                trattoCorrente = [];
            }
        };

        window.addEventListener("pointerup", rilasciaPuntatore);
        window.addEventListener("pointercancel", rilasciaPuntatore);
        window.addEventListener("dragend", rilasciaPuntatore);
        window.addEventListener("blur", rilasciaPuntatore);

        aggiornaBottoniModalita();
    }

    const locale = caricaDaLocale(stanzaId);
    if (locale) {
        statoMappa = locale;
        luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
    } else {
        statoMappa = { luoghi: [...LUOGHI_PREDEFINITI], tratti: [] };
        luogoSelezionatoId = "";
    }

    modalMappa.style.display = "flex";
    renderizzaMappaInterattiva(stanzaId);
}
