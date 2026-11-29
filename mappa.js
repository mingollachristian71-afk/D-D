// mappa.js - Mappa del mondo in locale (localStorage) + sincronizzazione Firebase solo su richiesta

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const LUOGHI_PREDEFINITI = [
    {
        id: "valle_aurora",
        nome: "Valle d'Aurora",
        tipo: "Pianura",
        x: 34,
        y: 44,
        descrizione: "Ampie distese erbose attraversate da fiumi tranquilli, ideali per viaggi e avamposti."
    },
    {
        id: "porto_mare_azzurro",
        nome: "Porto del Mare Azzurro",
        tipo: "Città",
        x: 24,
        y: 63,
        descrizione: "Città costiera affacciata sul mare aperto, punto di snodo per navi mercantili e rotte oceaniche."
    },
    {
        id: "roccaforte_picchi_alti",
        nome: "Rocca dei Picchi Alti",
        tipo: "Città",
        x: 68,
        y: 28,
        descrizione: "Città fortificata tra le montagne settentrionali, nota per miniere e passaggi alpini."
    },
    {
        id: "grande_oceano_ovest",
        nome: "Grande Oceano Occidentale",
        tipo: "Oceano",
        x: 11,
        y: 36,
        descrizione: "Acque profonde e correnti imprevedibili oltre le coste occidentali."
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
    if (!raw) return [...LUOGHI_PREDEFINITI];
    const lista = Array.isArray(raw)
        ? raw
        : (typeof raw === "object" ? Object.values(raw) : []);

    const puliti = lista
        .filter(item => item && typeof item === "object" && item.nome)
        .map((item, idx) => ({
            id: item.id || `luogo_${idx}_${Date.now()}`,
            nome: String(item.nome),
            tipo: String(item.tipo || "Città"),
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

function costruisciSVGDelMondo() {
    const lineeTratti = (statoMappa.tratti || [])
        .map(tratto => {
            const pts = tratto.map(p => `${(p.x * 10).toFixed(1)},${(p.y * 6).toFixed(1)}`).join(" ");
            return `<polyline points="${pts}" fill="none" stroke="#ff9900" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" />`;
        })
        .join("");

    return `
        <svg id="svg-mappa-mondo" viewBox="0 0 1000 600" style="width: 100%; height: 100%; display: block; user-select: none;">
            <defs>
                <linearGradient id="gradOceano" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#143d66" />
                    <stop offset="55%" stop-color="#1b548a" />
                    <stop offset="100%" stop-color="#113354" />
                </linearGradient>
                <linearGradient id="gradPianura" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#7da856" />
                    <stop offset="100%" stop-color="#5d873c" />
                </linearGradient>
                <linearGradient id="gradCosta" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#d8c38a" />
                    <stop offset="100%" stop-color="#bfa66b" />
                </linearGradient>
            </defs>

            <rect x="0" y="0" width="1000" height="600" fill="url(#gradOceano)" />
            <path d="M0,470 Q180,445 360,485 T720,475 T1000,495 L1000,600 L0,600 Z" fill="#1f639e" opacity="0.55" />
            <text x="145" y="210" fill="#9ad0ff" font-size="22" font-style="italic" opacity="0.7">Oceano Occidentale</text>
            <text x="510" y="545" fill="#9ad0ff" font-size="20" font-style="italic" opacity="0.7">Mare del Sud</text>

            <path d="M210,120 Q340,75 520,95 Q710,70 845,155 Q915,245 865,375 Q790,465 620,445 Q470,480 310,435 Q195,380 185,260 Q175,175 210,120 Z"
                  fill="url(#gradCosta)" stroke="#8c7342" stroke-width="3" />

            <path d="M235,145 Q350,105 515,122 Q685,100 815,175 Q875,250 830,360 Q760,435 610,418 Q470,448 325,408 Q225,360 218,255 Q212,190 235,145 Z"
                  fill="url(#gradPianura)" stroke="#47692d" stroke-width="2" />

            <path d="M885,435 Q945,420 965,465 Q950,515 895,505 Q865,475 885,435 Z"
                  fill="url(#gradPianura)" stroke="#8c7342" stroke-width="2.5" />

            <path d="M350,155 Q395,215 365,275 Q335,330 250,378"
                  fill="none" stroke="#3988cc" stroke-width="7" stroke-linecap="round" opacity="0.85" />

            <g fill="#7c7670" stroke="#4d4843" stroke-width="2">
                <polygon points="560,185 600,115 640,185" />
                <polygon points="620,190 665,105 710,190" />
                <polygon points="680,195 720,130 760,195" />
                <polygon points="645,235 685,165 725,235" />
            </g>
            <g fill="#f0f6fc" opacity="0.85">
                <polygon points="600,115 586,140 614,140" />
                <polygon points="665,105 649,134 681,134" />
                <polygon points="720,130 707,153 733,153" />
            </g>

            <g fill="#2d5a27" stroke="#1b3818" stroke-width="1.5">
                <circle cx="455" cy="235" r="18" />
                <circle cx="480" cy="225" r="21" />
                <circle cx="505" cy="240" r="17" />
                <circle cx="472" cy="255" r="19" />
                <circle cx="435" cy="255" r="15" />
            </g>

            <text x="315" y="210" fill="#e9f5d8" font-size="18" font-weight="bold" opacity="0.8">Pianure Centrali</text>
            <text x="445" y="292" fill="#d8f0c0" font-size="15" font-style="italic" opacity="0.85">Selva Verde</text>
            <text x="615" y="255" fill="#e6e2dc" font-size="15" font-weight="bold" opacity="0.85">Picchi Alti</text>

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
        ${costruisciSVGDelMondo()}
        <div id="layer-pin-mappa" style="position: absolute; inset: 0; pointer-events: none;">
            ${markersHtml}
        </div>
    `;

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
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 50, y: 50 };
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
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
        anteprima.setAttribute("stroke-width", "4");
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
                    <div style="font-size: 12px; color: #7bed9f;">Modalità locale attiva: zero letture/scritture continue su Firebase</div>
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
                    <option value="Città">Città</option>
                    <option value="Pianura">Pianura</option>
                    <option value="Montagna">Montagna</option>
                    <option value="Foresta">Foresta</option>
                    <option value="Oceano">Oceano</option>
                </select>
                <input type="text" id="input-nuovo-luogo-desc" placeholder="Breve nota sul luogo" style="flex: 1; min-width: 160px; padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #161616; color: #fff;">
            </div>

            <div style="flex: 1; min-height: 260px; position: relative; background: #12283d; border: 2px solid #444; border-radius: 8px; overflow: hidden;">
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
}
