// mappa.js - Mappa del mondo su mappa.png con fallback SVG + localStorage + sync Firebase su richiesta

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const URL_MAPPA_LOCALE = new URL("./mappa.png", import.meta.url).href;
const URL_MAPPA_RAW = "https://raw.githubusercontent.com/mingollachristian71-afk/D-D/main/mappa.png";

const LUOGHI_PREDEFINITI = [
    {
        id: "drakova",
        nome: "Drakova",
        tipo: "Regno",
        x: 24,
        y: 23,
        descrizione: "Territorio settentrionale affacciato sui canali e sulle isole artiche."
    },
    {
        id: "tormund",
        nome: "Tormund",
        tipo: "Regno",
        x: 28,
        y: 38,
        descrizione: "Regno interno del continente occidentale, crocevia tra coste e entroterra."
    },
    {
        id: "oristam",
        nome: "Oristam",
        tipo: "Regno",
        x: 59,
        y: 31,
        descrizione: "Dominio settentrionale del continente orientale, vicino ai passaggi fluviali."
    },
    {
        id: "ironwall",
        nome: "Ironwall",
        tipo: "Regno",
        x: 53,
        y: 77,
        descrizione: "Bastione meridionale fortificato affacciato sui mari del sud."
    },
    {
        id: "xiloth",
        nome: "Xiloth",
        tipo: "Regno",
        x: 75,
        y: 80,
        descrizione: "Regione sud-orientale estesa lungo la costa meridionale."
    }
];

let statoMappa = {
    luoghi: [...LUOGHI_PREDEFINITI],
    tratti: []
};
let luogoSelezionatoId = LUOGHI_PREDEFINITI[0].id;
let modalitaEditor = "esplora"; // "esplora" | "aggiungi_luogo" | "disegna"
let staDisegnando = false;
let trattoCorrente = [];
let statoSfondo = { modalita: "loading", url: "" };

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
    if (t.includes("città") || t.includes("citta") || t.includes("porto") || t.includes("regno")) return "🏰";
    if (t.includes("pianura") || t.includes("valle")) return "🌾";
    if (t.includes("montagna") || t.includes("picchi")) return "⛰️";
    if (t.includes("foresta") || t.includes("bosco")) return "🌲";
    if (t.includes("oceano") || t.includes("mare")) return "🌊";
    return "📍";
}

function normalizzaLuoghi(raw) {
    if (!raw) return [...LUOGHI_PREDEFINITI];
    const lista = Array.isArray(raw)
        ? raw
        : (typeof raw === "object" ? Object.values(raw) : []);

    const puliti = lista
        .filter(item => item && typeof item === "object" && item.nome)
        .map((item, idx) => ({
            id: item.id || `luogo_${idx}_${Date.now()}`,
            nome: String(item.nome),
            tipo: String(item.tipo || "Regno"),
            x: Math.max(2, Math.min(98, Number(item.x) || 50)),
            y: Math.max(2, Math.min(98, Number(item.y) || 50)),
            descrizione: String(item.descrizione || "")
        }));

    return puliti.length > 0 ? puliti : [...LUOGHI_PREDEFINITI];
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
        if (!dati) return null;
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

function testaImmagine(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

async function risolviSfondoMappa() {
    if (statoSfondo.modalita === "img" && statoSfondo.url) return statoSfondo;

    const urlCacheBusted = `${URL_MAPPA_LOCALE}${URL_MAPPA_LOCALE.includes("?") ? "&" : "?"}t=${Date.now()}`;
    if (await testaImmagine(urlCacheBusted)) {
        statoSfondo = { modalita: "img", url: URL_MAPPA_LOCALE };
        return statoSfondo;
    }

    const rawCacheBusted = `${URL_MAPPA_RAW}?t=${Date.now()}`;
    if (await testaImmagine(rawCacheBusted)) {
        statoSfondo = { modalita: "img", url: URL_MAPPA_RAW };
        return statoSfondo;
    }

    statoSfondo = { modalita: "svg", url: "" };
    return statoSfondo;
}

function costruisciSVGBackup(lineeTratti) {
    return `
        <svg id="svg-mappa-mondo" viewBox="0 0 1000 600" preserveAspectRatio="none"
             style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none; z-index: 1;">
            <rect x="0" y="0" width="1000" height="600" fill="#4e6d8e" />
            <path d="M180,150 Q350,80 510,140 Q690,90 840,210 Q870,380 740,510 Q520,540 310,470 Q170,370 180,150 Z"
                  fill="#7da856" stroke="#3c5a27" stroke-width="4" opacity="0.7" />
            <text x="500" y="300" text-anchor="middle" fill="#eef6ff" font-size="22" opacity="0.85">
                Fallback SVG attivo (mappa.png non accessibile)
            </text>
            <g id="layer-tratti-mappa" style="pointer-events: none;">${lineeTratti}</g>
        </svg>
    `;
}

function costruisciLayerTrattiSVG() {
    const lineeTratti = (statoMappa.tratti || [])
        .map(tratto => {
            const pts = tratto.map(p => `${(p.x * 10).toFixed(1)},${(p.y * 6).toFixed(1)}`).join(" ");
            return `<polyline points="${pts}" fill="none" stroke="#ff9900" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.92" />`;
        })
        .join("");

    if (statoSfondo.modalita === "svg") {
        return costruisciSVGBackup(lineeTratti);
    }

    return `
        <img id="img-mappa-mondo" src="${statoSfondo.url || URL_MAPPA_LOCALE}" alt="Mappa del Mondo"
             style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain;
                    background: #4e6d8e; user-select: none; -webkit-user-drag: none; z-index: 1;" />
        <svg id="svg-mappa-mondo" viewBox="0 0 1000 600" preserveAspectRatio="none"
             style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none; pointer-events: none; z-index: 3;">
            <g id="layer-tratti-mappa">${lineeTratti}</g>
        </svg>
    `;
}

function renderizzaDettaglioLuogo(stanzaId) {
    const box = document.getElementById("dettaglio-luogo-mappa");
    if (!box) return;

    const luogo = statoMappa.luoghi.find(l => l.id === luogoSelezionatoId) || statoMappa.luoghi[0];
    if (!luogo) {
        box.innerHTML = `<span style="color: #aaa;">Nessun luogo selezionato.</span>`;
        return;
    }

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
        if (statoMappa.luoghi.length <= 1) {
            alert("Lascia almeno un luogo sulla mappa.");
            return;
        }
        statoMappa.luoghi = statoMappa.luoghi.filter(l => l.id !== luogo.id);
        luogoSelezionatoId = statoMappa.luoghi[0].id;
        salvaInLocale(stanzaId);
        renderizzaMappaInterattiva(stanzaId);
    });
}

function renderizzaMappaInterattiva(stanzaId) {
    const stage = document.getElementById("stage-mappa-mondo");
    if (!stage) return;

    const markersHtml = statoMappa.luoghi.map(luogo => {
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

    stage.innerHTML = `
        ${costruisciLayerTrattiSVG()}
        <div id="layer-pin-mappa" style="position: absolute; inset: 0; pointer-events: none; z-index: 5;">
            ${markersHtml}
        </div>
    `;

    const avviso = document.getElementById("avviso-immagine-mappa");
    if (avviso) {
        if (statoSfondo.modalita === "img") {
            avviso.textContent = "Sfondo: mappa.png caricato • Salvataggio locale + sync Firebase su richiesta";
            avviso.style.color = "#7bed9f";
        } else if (statoSfondo.modalita === "svg") {
            avviso.textContent = 'mappa.png non caricata (controlla Console F12 / file nel repo) • Fallback SVG attivo';
            avviso.style.color = "#ffcc00";
        }
    }

    stage.querySelectorAll(".pin-luogo-mappa").forEach(btn => {
        btn.style.pointerEvents = "auto";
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

function getPercentualiDaEvento(stage, clientX, clientY) {
    const img = document.getElementById("img-mappa-mondo");
    const stageRect = stage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return { x: 50, y: 50 };

    let left = stageRect.left;
    let top = stageRect.top;
    let width = stageRect.width;
    let height = stageRect.height;

    if (img && img.naturalWidth && img.naturalHeight) {
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = stageRect.width / stageRect.height;
        if (imgRatio > boxRatio) {
            width = stageRect.width;
            height = stageRect.width / imgRatio;
            top = stageRect.top + (stageRect.height - height) / 2;
        } else {
            height = stageRect.height;
            width = stageRect.height * imgRatio;
            left = stageRect.left + (stageRect.width - width) / 2;
        }
    }

    const x = Math.max(0, Math.min(100, ((clientX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - top) / height) * 100));
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

function aggiornaAnteprimaTratto() {
    const layerTratti = document.getElementById("layer-tratti-mappa");
    if (!layerTratti || trattoCorrente.length < 2) return;

    const pts = trattoCorrente.map(p => `${(p.x * 10).toFixed(1)},${(p.y * 6).toFixed(1)}`).join(" ");
    let anteprima = document.getElementById("tratto-anteprima-attivo");
    if (!anteprima) {
        anteprima = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        anteprima.setAttribute("id", "tratto-anteprima-attivo");
        anteprima.setAttribute("fill", "none");
        anteprima.setAttribute("stroke", "#ffcc00");
        anteprima.setAttribute("stroke-width", "4.5");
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
            font-family: sans-serif; box-sizing: border-box;
        `;

        modalMappa.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; border-bottom: 1px solid #3c3c3c; padding-bottom: 10px; margin-bottom: 12px; flex-wrap: wrap;">
                <div>
                    <h2 style="margin: 0; color: #ffcc00;">Mappa del Mondo</h2>
                    <div id="avviso-immagine-mappa" style="font-size: 12px; color: #7bed9f;">Caricamento mappa.png...</div>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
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
                <input type="text" id="input-nuovo-luogo-nome" placeholder="Nome (es. Baia d'Argento)" style="padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #161616; color: #fff;">
                <select id="select-nuovo-luogo-tipo" style="padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #161616; color: #fff;">
                    <option value="Regno">Regno</option>
                    <option value="Città">Città</option>
                    <option value="Pianura">Pianura</option>
                    <option value="Montagna">Montagna</option>
                    <option value="Foresta">Foresta</option>
                    <option value="Oceano">Oceano</option>
                </select>
                <input type="text" id="input-nuovo-luogo-desc" placeholder="Breve nota sul luogo" style="flex: 1; min-width: 160px; padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #161616; color: #fff;">
            </div>

            <div style="flex: 1; min-height: 260px; position: relative; background: #4e6d8e; border: 2px solid #444; border-radius: 8px; overflow: hidden;">
                <div id="stage-mappa-mondo" style="position: relative; width: 100%; height: 100%; touch-action: none;"></div>
            </div>

            <div id="dettaglio-luogo-mappa" style="background: #252525; border: 1px solid #444; border-radius: 8px; padding: 10px 14px; margin-top: 10px;"></div>
        `;

        document.body.appendChild(modalMappa);

        const aggiornaBottoniModalita = () => {
            const bEsplora = document.getElementById("btn-modo-esplora");
            const bLuogo = document.getElementById("btn-modo-luogo");
            const bDisegna = document.getElementById("btn-modo-disegna");
            const barraLuogo = document.getElementById("barra-nuovo-luogo");
            const stage = document.getElementById("stage-mappa-mondo");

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
            if (stage) {
                stage.style.cursor = modalitaEditor === "esplora" ? "default" : "crosshair";
            }
        };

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
                alert("Nessuna mappa salvata su Firebase per questa stanza.");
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
            modalMappa.style.display = "none";
        });

        const stage = document.getElementById("stage-mappa-mondo");
        stage.addEventListener("pointerdown", (e) => {
            const coords = getPercentualiDaEvento(stage, e.clientX, e.clientY);

            if (modalitaEditor === "aggiungi_luogo") {
                const nomeInput = document.getElementById("input-nuovo-luogo-nome");
                const tipoSelect = document.getElementById("select-nuovo-luogo-tipo");
                const descInput = document.getElementById("input-nuovo-luogo-desc");

                const nome = (nomeInput?.value || "").trim() || `Luogo ${statoMappa.luoghi.length + 1}`;
                const tipo = tipoSelect?.value || "Regno";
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
                staDisegnando = true;
                trattoCorrente = [coords];
                stage.setPointerCapture?.(e.pointerId);
            }
        });

        stage.addEventListener("pointermove", (e) => {
            if (!staDisegnando || modalitaEditor !== "disegna") return;
            const coords = getPercentualiDaEvento(stage, e.clientX, e.clientY);
            trattoCorrente.push(coords);
            aggiornaAnteprimaTratto();
        });

        const chiudiTratto = () => {
            if (!staDisegnando) return;
            staDisegnando = false;
            if (trattoCorrente.length > 1) {
                statoMappa.tratti = [...statoMappa.tratti, trattoCorrente];
                salvaInLocale(stanzaId);
                renderizzaMappaInterattiva(stanzaId);
            }
            trattoCorrente = [];
        };

        stage.addEventListener("pointerup", chiudiTratto);
        stage.addEventListener("pointercancel", chiudiTratto);
    }

    const locale = caricaDaLocale(stanzaId);
    if (locale) {
        statoMappa = locale;
        luogoSelezionatoId = statoMappa.luoghi[0]?.id || luogoSelezionatoId;
    }

    modalMappa.style.display = "flex";
    renderizzaMappaInterattiva(stanzaId);
    risolviSfondoMappa().then(() => {
        renderizzaMappaInterattiva(stanzaId);
    });
}
