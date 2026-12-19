// mappa.js - Mappa del mondo + galleria mappe interne (localStorage) + sincronizzazione Firebase solo su richiesta

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

let versioneMappa = "20261219-6";

const CATALOGO_MAPPE = [
    { id: "mondo", titolo: "Mappa del Mondo", file: "./mappa.png", categoria: "Mondo" },
    { id: "cabina", titolo: "Cabina", file: "./cabina.jpeg", categoria: "Interni" },
    { id: "capitale", titolo: "Capitale", file: "./capitale.jpg", categoria: "Città" },
    { id: "capitale1", titolo: "Capitale 1", file: "./capitale1.jpe", categoria: "Città" },
    { id: "capitale2", titolo: "Capitale 2", file: "./capitale2.jpe", categoria: "Città" },
    { id: "casa", titolo: "Casa", file: "./casa.jpeg", categoria: "Interni" },
    { id: "castello", titolo: "Castello", file: "./castello.jpeg", categoria: "Fortezze" },
    { id: "castello1", titolo: "Castello 1", file: "./castello1.jpg", categoria: "Fortezze" },
    { id: "cimitero", titolo: "Cimitero", file: "./cimitero.jpeg", categoria: "Esterni" },
    { id: "dungeon", titolo: "Dungeon", file: "./dungeon.jpeg", categoria: "Dungeon" },
    { id: "images", titolo: "Villaggio (Images)", file: "./images.jpe", categoria: "Città" },
    { id: "santuario", titolo: "Santuario", file: "./Santuario.jpe", categoria: "Dungeon" },
    { id: "tempio", titolo: "Tempio", file: "./tempio.jpeg", categoria: "Dungeon" },
    { id: "villaggio", titolo: "Villaggio", file: "./villaggio.jpeg", categoria: "Città" },
    { id: "battlemap_gridded", titolo: "Battlemap Griglia", file: "./battlemap-gridded.png", categoria: "Tattiche" },
    { id: "battlemap_gridded_1", titolo: "Battlemap Griglia 1", file: "./battlemap-gridded%20(1).png", categoria: "Tattiche" },
    { id: "battlemap_gridded_2", titolo: "Battlemap Griglia 2", file: "./battlemap-gridded(2).png", categoria: "Tattiche" }
];


const LUOGHI_PREDEFINITI = [];

let mappaAttivaId = CATALOGO_MAPPE[0].id;
let pannelloMappeAperto = false;
let nitidezzaAttiva = true;

let statoMappa = {
    luoghi: [],
    tratti: []
};
let luogoSelezionatoId = "";
let modalitaEditor = "esplora"; // "esplora" | "aggiungi_luogo" | "disegna"
let staDisegnando = false;
let trattoCorrente = [];

// Stato camera (zoom + pan in pixel relativi a #stage-mappa-mondo)
const ZOOM_MIN = 1;
const ZOOM_MAX = 6;
let camera = { scale: 1, tx: 0, ty: 0 };

// Tracciamento puntatori per pan + pinch-to-zoom
const puntatoriAttivi = new Map();
let gestoCamera = null;

function getMappaCorrente() {
    return CATALOGO_MAPPE.find(m => m.id === mappaAttivaId) || CATALOGO_MAPPE[0];
}

function getUrlMappa(mappaObj = getMappaCorrente()) {
    const base = new URL(mappaObj.file, import.meta.url).href;
    return `${base}?v=${encodeURIComponent(versioneMappa)}`;
}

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

function chiaveStorageMappa(stanzaId, mappaId = mappaAttivaId) {
    const stanza = stanzaId || "locale";
    if (mappaId === "mondo") return `mappa_mondo_${stanza}`;
    return `mappa_mondo_${stanza}__${mappaId}`;
}

function percorsoFirebaseMappa(stanzaId, mappaId = mappaAttivaId) {
    if (mappaId === "mondo") return `stanze/${stanzaId}/mappa`;
    return `stanze/${stanzaId}/mappe/${mappaId}`;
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
    if (!raw) return [];
    const lista = Array.isArray(raw)
        ? raw
        : (typeof raw === "object" ? Object.values(raw) : []);

    return lista
        .filter(item => item && typeof item === "object" && item.nome)
        .map((item, idx) => ({
            id: item.id || `luogo_${idx}_${Date.now()}`,
            nome: String(item.nome),
            tipo: String(item.tipo || "Regno"),
            x: Math.max(2, Math.min(98, Number(item.x) || 50)),
            y: Math.max(2, Math.min(98, Number(item.y) || 50)),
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
        localStorage.setItem(chiaveStorageMappa(stanzaId, mappaAttivaId), JSON.stringify(statoMappa));
    } catch (_) {}
}

function caricaDaLocale(stanzaId) {
    try {
        const raw = localStorage.getItem(chiaveStorageMappa(stanzaId, mappaAttivaId));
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
        const snap = await get(child(ref(database), percorsoFirebaseMappa(stanzaId, mappaAttivaId)));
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
        await update(ref(database, percorsoFirebaseMappa(stanzaId, mappaAttivaId)), {
            luoghi: statoMappa.luoghi,
            tratti: statoMappa.tratti,
            mappaId: mappaAttivaId,
            aggiornatoIl: Date.now()
        });
        salvaInLocale(stanzaId);
        alert(`Mappa "${getMappaCorrente().titolo}" inviata su Firebase per questa stanza!`);
    } catch (err) {
        console.error("Errore salvataggio mappa su Firebase:", err);
        alert("Errore durante l'invio su Firebase: " + err.message);
    }
}

function caricaStatoMappaAttiva(stanzaId) {
    const locale = caricaDaLocale(stanzaId);
    if (locale) {
        statoMappa = locale;
        luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
    } else {
        statoMappa = { luoghi: [...LUOGHI_PREDEFINITI], tratti: [] };
        luogoSelezionatoId = "";
    }
    camera = { scale: 1, tx: 0, ty: 0 };
}

function vincolaCamera(stage) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    camera.scale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Number(camera.scale) || 1));
    if (camera.scale <= 1.001) {
        camera.scale = 1;
        camera.tx = 0;
        camera.ty = 0;
        return;
    }

    const minTx = rect.width * (1 - camera.scale);
    const minTy = rect.height * (1 - camera.scale);
    camera.tx = Math.max(minTx, Math.min(0, camera.tx));
    camera.ty = Math.max(minTy, Math.min(0, camera.ty));
}

function applicaCamera() {
    const stage = document.getElementById("stage-mappa-mondo");
    const viewport = document.getElementById("viewport-mappa-mondo");
    if (!stage || !viewport) return;

    vincolaCamera(stage);
    viewport.style.transform = `translate3d(${camera.tx.toFixed(2)}px, ${camera.ty.toFixed(2)}px, 0) scale(${camera.scale.toFixed(4)})`;

    const invScale = 1 / Math.sqrt(camera.scale);
    stage.querySelectorAll(".pin-luogo-mappa").forEach(btn => {
        const selezionato = btn.dataset.id === luogoSelezionatoId;
        btn.style.transform = `translate(-50%, -50%) scale(${invScale.toFixed(3)})`;
        btn.style.zIndex = selezionato ? "8" : "5";
    });

    const badge = document.getElementById("badge-zoom-mappa");
    if (badge) badge.textContent = `${Math.round(camera.scale * 100)}%`;
}

function resetCamera() {
    puntatoriAttivi.clear();
    gestoCamera = null;
    camera = { scale: 1, tx: 0, ty: 0 };
    applicaCamera();
}

function zoomSuPunto(stage, clientX, clientY, fattore) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = clientX - rect.left;
    const py = clientY - rect.top;

    const vecchioScale = camera.scale;
    const nuovoScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, vecchioScale * fattore));
    if (nuovoScale === vecchioScale) return;

    const worldX = (px - camera.tx) / vecchioScale;
    const worldY = (py - camera.ty) / vecchioScale;

    camera.scale = nuovoScale;
    camera.tx = px - worldX * nuovoScale;
    camera.ty = py - worldY * nuovoScale;

    applicaCamera();
}

function costruisciLayerTrattiSVG() {
    const lineeTratti = (statoMappa.tratti || [])
        .map(tratto => {
            const pts = tratto.map(p => `${(p.x * 10).toFixed(1)},${(p.y * 6).toFixed(1)}`).join(" ");
            return `<polyline points="${pts}" fill="none" stroke="#ff9900" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.92" />`;
        })
        .join("");

    return `
        <svg id="svg-mappa-mondo" viewBox="0 0 1000 600" preserveAspectRatio="none"
             style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none; pointer-events: none; z-index: 3;">
            <g id="layer-tratti-mappa">${lineeTratti}</g>
        </svg>
    `;
}

function renderizzaPannelloMappe(stanzaId) {
    const panel = document.getElementById("pannello-galleria-mappe");
    const btnMappe = document.getElementById("btn-galleria-mappe");
    if (!panel) return;

    panel.style.display = pannelloMappeAperto ? "block" : "none";
    if (btnMappe) {
        btnMappe.style.background = pannelloMappeAperto ? "#ffcc00" : "#2d3a4b";
        btnMappe.style.color = pannelloMappeAperto ? "#111" : "#fff";
        btnMappe.style.borderColor = pannelloMappeAperto ? "#ffcc00" : "#66ccff";
    }
    if (!pannelloMappeAperto) return;

    panel.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap;">
            <span style="font-size: 13px; font-weight: bold; color: #ffcc00;">Seleziona una mappa (clicca l'anteprima per aprirla):</span>
            <button type="button" id="btn-torna-mondo-rapido" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 4px 10px; font-weight: bold; cursor: pointer; font-size: 12px;">
                🌍 Mappa del Mondo
            </button>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 8px; max-height: 225px; overflow-y: auto; padding-right: 4px;">
            ${CATALOGO_MAPPE.map(m => {
                const attiva = m.id === mappaAttivaId;
                return `
                    <button type="button" class="card-anteprima-mappa" data-id="${m.id}"
                            style="text-align: left; background: ${attiva ? "#2f2a17" : "#161616"};
                                   border: 2px solid ${attiva ? "#ffcc00" : "#444"};
                                   border-radius: 6px; padding: 5px; cursor: pointer; color: #fff;
                                   display: flex; flex-direction: column; gap: 4px;">
                        <div style="width: 100%; aspect-ratio: 16 / 10; background: #26323f; border-radius: 4px; overflow: hidden;">
                            <img src="${getUrlMappa(m)}" alt="${m.titolo}" loading="lazy" decoding="async"
                                 style="width: 100%; height: 100%; object-fit: cover; display: block;" />
                        </div>
                        <div style="font-size: 11px; font-weight: bold; color: ${attiva ? "#ffcc00" : "#fff"}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            ${m.titolo}
                        </div>
                        <div style="font-size: 10px; color: #9ab;">${m.categoria}</div>
                    </button>
                `;
            }).join("")}
        </div>
    `;

    document.getElementById("btn-torna-mondo-rapido")?.addEventListener("click", () => {
        selezionaMappa("mondo", stanzaId);
    });

    panel.querySelectorAll(".card-anteprima-mappa").forEach(card => {
        card.addEventListener("click", () => {
            selezionaMappa(card.dataset.id, stanzaId);
        });
    });
}

function selezionaMappa(nuovoId, stanzaId) {
    if (!CATALOGO_MAPPE.some(m => m.id === nuovoId)) return;
    mappaAttivaId = nuovoId;
    pannelloMappeAperto = false;
    caricaStatoMappaAttiva(stanzaId);
    aggiornaIntestazioneMappa();
    renderizzaPannelloMappe(stanzaId);
    renderizzaMappaInterattiva(stanzaId);
}

function aggiornaIntestazioneMappa() {
    const titolo = document.getElementById("titolo-mappa-attiva");
    const mappa = getMappaCorrente();
    if (titolo) titolo.textContent = mappa.titolo;
}

function renderizzaDettaglioLuogo(stanzaId) {
    const box = document.getElementById("dettaglio-luogo-mappa");
    if (!box) return;

    const luogo = statoMappa.luoghi.find(l => l.id === luogoSelezionatoId);
    if (!luogo) {
        box.innerHTML = `<span style="color: #aaa;">Nessun pin posizionato. Usa "+ Aggiungi Città / Luogo" per aggiungerne uno.</span>`;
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
        statoMappa.luoghi = statoMappa.luoghi.filter(l => l.id !== luogo.id);
        luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
        salvaInLocale(stanzaId);
        renderizzaMappaInterattiva(stanzaId);
    });
}

function renderizzaMappaInterattiva(stanzaId) {
    const stage = document.getElementById("stage-mappa-mondo");
    if (!stage) return;

    const mappa = getMappaCorrente();
    const renderingCss = nitidezzaAttiva ? "crisp-edges" : "auto";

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
                           display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
                           transform-origin: center center;">
                <span>${getIconaLuogo(luogo.tipo)}</span>
                <span>${luogo.nome}</span>
            </button>
        `;
    }).join("");

    const urlImg = getUrlMappa(mappa);

    stage.innerHTML = `
        <div id="viewport-mappa-mondo"
             style="position: relative; width: 100%; height: 100%; transform-origin: 0 0; will-change: transform;">
            <img id="img-mappa-mondo" src="${urlImg}" alt="${mappa.titolo}" decoding="async"
                 style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain;
                        image-rendering: ${renderingCss}; background: #4e6d8e; user-select: none; -webkit-user-drag: none; z-index: 1;" />
            ${costruisciLayerTrattiSVG()}
            <div id="layer-pin-mappa" style="position: absolute; inset: 0; pointer-events: none; z-index: 5;">
                ${markersHtml}
            </div>
        </div>
    `;

    const avviso = document.getElementById("avviso-immagine-mappa");
    const imgEl = document.getElementById("img-mappa-mondo");

    imgEl?.addEventListener("load", () => {
        if (avviso) {
            avviso.textContent = `Sfondo: ${mappa.file} (${imgEl.naturalWidth}x${imgEl.naturalHeight}) • Rotellina / Pinch zoom attivo`;
            avviso.style.color = "#7bed9f";
        }
    });

    imgEl?.addEventListener("error", () => {
        if (avviso) {
            avviso.textContent = `Errore caricamento ${mappa.file} (v=${versioneMappa}) — controlla file su GitHub o F12 Network`;
            avviso.style.color = "#ff9999";
        }
    });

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

    applicaCamera();
    renderizzaDettaglioLuogo(stanzaId);
}

function getPercentualiDaEvento(stage, clientX, clientY) {
    const img = document.getElementById("img-mappa-mondo");
    const stageRect = stage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return { x: 50, y: 50 };

    const camX = (clientX - stageRect.left - camera.tx) / camera.scale;
    const camY = (clientY - stageRect.top - camera.ty) / camera.scale;

    let left = 0;
    let top = 0;
    let width = stageRect.width;
    let height = stageRect.height;

    if (img && img.naturalWidth && img.naturalHeight) {
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = stageRect.width / stageRect.height;
        if (imgRatio > boxRatio) {
            width = stageRect.width;
            height = stageRect.width / imgRatio;
            top = (stageRect.height - height) / 2;
        } else {
            height = stageRect.height;
            width = stageRect.height * imgRatio;
            left = (stageRect.width - width) / 2;
        }
    }

    const x = Math.max(0, Math.min(100, ((camX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((camY - top) / height) * 100));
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

function avviaPinchSePossibile(stage) {
    if (puntatoriAttivi.size < 2) return;
    const [p1, p2] = Array.from(puntatoriAttivi.values());
    const rect = stage.getBoundingClientRect();

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy) || 1;

    const midX = (p1.x + p2.x) / 2 - rect.left;
    const midY = (p1.y + p2.y) / 2 - rect.top;

    gestoCamera = {
        mode: "pinch",
        startDist: dist,
        startScale: camera.scale,
        worldX: (midX - camera.tx) / camera.scale,
        worldY: (midY - camera.ty) / camera.scale
    };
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
            position: fixed; top: 5%; left: 6%; width: 88%; height: 90%; max-height: 90vh;
            background: #1c1c1c; color: #fff; padding: 18px 20px; border-radius: 10px;
            box-shadow: 0 0 30px rgba(0,0,0,0.88); z-index: 2000; display: flex; flex-direction: column;
            font-family: sans-serif; box-sizing: border-box; overflow: hidden;
        `;

        modalMappa.innerHTML = `
            <div style="position: relative; z-index: 20; flex-shrink: 0; display: flex; justify-content: space-between; align-items: center; gap: 10px; border-bottom: 1px solid #3c3c3c; padding-bottom: 10px; margin-bottom: 12px; flex-wrap: wrap;">
                <div>
                    <h2 id="titolo-mappa-attiva" style="margin: 0; color: #ffcc00;">Mappa del Mondo</h2>
                    <div id="avviso-immagine-mappa" style="font-size: 12px; color: #7bed9f;">Caricamento mappa...</div>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
                    <button type="button" id="btn-modo-esplora" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Esplora</button>
                    <button type="button" id="btn-galleria-mappe" style="background: #2d3a4b; color: #fff; border: 1px solid #66ccff; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">🖼️ Mappe</button>
                    <button type="button" id="btn-modo-luogo" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">+ Aggiungi Città / Luogo</button>
                    <button type="button" id="btn-modo-disegna" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">✏️ Disegna sulla Mappa</button>
                    <button type="button" id="btn-pulisci-tratti" style="background: #333; color: #ff9999; border: 1px solid #8b2626; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Pulisci tratti</button>
                    <button type="button" id="btn-reset-zoom" style="background: #333; color: #ffcc00; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Reset <span id="badge-zoom-mappa">100%</span></button>
                    <button type="button" id="btn-toggle-nitidezza" style="background: #2f4f4f; color: #fff; border: 1px solid #7bed9f; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Nitido: On</button>
                    <button type="button" id="btn-ricarica-img" style="background: #444; color: #fff; border: 1px solid #888; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Ricarica img</button>
                    <button type="button" id="btn-scarica-fb" style="background: #2b4c7e; color: #fff; border: 1px solid #66ccff; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Scarica da FB</button>
                    <button type="button" id="btn-salva-mappa-fb" style="background: #28a745; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">Salva su FB</button>
                    <button type="button" id="chiudi-mappa-gioco" style="background: #d9534f; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">Chiudi</button>
                </div>
            </div>

            <div id="pannello-galleria-mappe" style="flex-shrink: 0; display: none; background: #22262c; border: 1px solid #66ccff; border-radius: 8px; padding: 10px 12px; margin-bottom: 10px;"></div>

            <div id="barra-nuovo-luogo" style="flex-shrink: 0; display: none; background: #282419; border: 1px solid #ffcc00; border-radius: 8px; padding: 10px 12px; margin-bottom: 10px; gap: 8px; flex-wrap: wrap; align-items: center;">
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

            <div style="flex: 1 1 auto; min-height: 0; position: relative; background: #4e6d8e; border: 2px solid #444; border-radius: 8px; overflow: hidden;">
                <div id="stage-mappa-mondo" style="position: relative; width: 100%; height: 100%; touch-action: none;"></div>
            </div>

            <div id="dettaglio-luogo-mappa" style="flex-shrink: 0; max-height: 110px; overflow-y: auto; background: #252525; border: 1px solid #444; border-radius: 8px; padding: 10px 14px; margin-top: 10px;"></div>
        `;

        document.body.appendChild(modalMappa);

        const aggiornaBottoniModalita = () => {
            const bEsplora = document.getElementById("btn-modo-esplora");
            const bLuogo = document.getElementById("btn-modo-luogo");
            const bDisegna = document.getElementById("btn-modo-disegna");
            const bNitidezza = document.getElementById("btn-toggle-nitidezza");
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
            if (bNitidezza) {
                bNitidezza.textContent = nitidezzaAttiva ? "Nitido: On" : "Nitido: Off";
                bNitidezza.style.background = nitidezzaAttiva ? "#2f4f4f" : "#333";
                bNitidezza.style.borderColor = nitidezzaAttiva ? "#7bed9f" : "#666";
            }
            if (barraLuogo) {
                barraLuogo.style.display = modalitaEditor === "aggiungi_luogo" ? "flex" : "none";
            }
            if (stage) {
                stage.style.cursor = modalitaEditor === "disegna" ? "crosshair" : (camera.scale > 1 ? "grab" : "default");
            }
        };

        aggiornaBottoniModalita();

        document.getElementById("btn-modo-esplora").addEventListener("click", () => {
            modalitaEditor = "esplora";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-galleria-mappe").addEventListener("click", () => {
            pannelloMappeAperto = !pannelloMappeAperto;
            renderizzaPannelloMappe(stanzaId);
        });

        document.getElementById("btn-modo-luogo").addEventListener("click", () => {
            modalitaEditor = "aggiungi_luogo";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-modo-disegna").addEventListener("click", () => {
            modalitaEditor = "disegna";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-reset-zoom").addEventListener("click", () => {
            resetCamera();
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-toggle-nitidezza").addEventListener("click", () => {
            nitidezzaAttiva = !nitidezzaAttiva;
            aggiornaBottoniModalita();
            renderizzaMappaInterattiva(stanzaId);
        });

        document.getElementById("btn-pulisci-tratti").addEventListener("click", () => {
            statoMappa.tratti = [];
            salvaInLocale(stanzaId);
            renderizzaMappaInterattiva(stanzaId);
        });

        document.getElementById("btn-ricarica-img").addEventListener("click", () => {
            versioneMappa = String(Date.now());
            resetCamera();
            aggiornaBottoniModalita();
            renderizzaPannelloMappe(stanzaId);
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

        stage.addEventListener("wheel", (e) => {
            e.preventDefault();
            const fattore = e.deltaY < 0 ? 1.18 : 1 / 1.18;
            zoomSuPunto(stage, e.clientX, e.clientY, fattore);
            aggiornaBottoniModalita();
        }, { passive: false });

        stage.addEventListener("contextmenu", (e) => {
            if (camera.scale > 1) e.preventDefault();
        });

        stage.addEventListener("pointerdown", (e) => {
            puntatoriAttivi.set(e.pointerId, { x: e.clientX, y: e.clientY });
            stage.setPointerCapture?.(e.pointerId);

            if (puntatoriAttivi.size >= 2) {
                staDisegnando = false;
                trattoCorrente = [];
                avviaPinchSePossibile(stage);
                return;
            }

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

            const forzaPan = e.button === 1 || e.button === 2 || e.shiftKey;
            if (modalitaEditor === "disegna" && !forzaPan) {
                staDisegnando = true;
                trattoCorrente = [coords];
                return;
            }

            if (camera.scale > 1 || forzaPan) {
                gestoCamera = {
                    mode: "pan",
                    startX: e.clientX,
                    startY: e.clientY,
                    startTx: camera.tx,
                    startTy: camera.ty
                };
                stage.style.cursor = "grabbing";
            }
        });

        stage.addEventListener("pointermove", (e) => {
            if (puntatoriAttivi.has(e.pointerId)) {
                puntatoriAttivi.set(e.pointerId, { x: e.clientX, y: e.clientY });
            }

            if (puntatoriAttivi.size >= 2 && gestoCamera?.mode === "pinch") {
                const [p1, p2] = Array.from(puntatoriAttivi.values());
                const rect = stage.getBoundingClientRect();
                const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
                const midX = (p1.x + p2.x) / 2 - rect.left;
                const midY = (p1.y + p2.y) / 2 - rect.top;

                const nuovoScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, gestoCamera.startScale * (dist / gestoCamera.startDist)));
                camera.scale = nuovoScale;
                camera.tx = midX - gestoCamera.worldX * nuovoScale;
                camera.ty = midY - gestoCamera.worldY * nuovoScale;
                applicaCamera();
                return;
            }

            if (gestoCamera?.mode === "pan") {
                camera.tx = gestoCamera.startTx + (e.clientX - gestoCamera.startX);
                camera.ty = gestoCamera.startTy + (e.clientY - gestoCamera.startY);
                applicaCamera();
                return;
            }

            if (!staDisegnando || modalitaEditor !== "disegna") return;
            const coords = getPercentualiDaEvento(stage, e.clientX, e.clientY);
            trattoCorrente.push(coords);
            aggiornaAnteprimaTratto();
        });

        const rilasciaPuntatore = (e) => {
            puntatoriAttivi.delete(e.pointerId);

            if (puntatoriAttivi.size < 2 && gestoCamera?.mode === "pinch") {
                gestoCamera = null;
            }

            if (gestoCamera?.mode === "pan") {
                gestoCamera = null;
                aggiornaBottoniModalita();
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

        stage.addEventListener("pointerup", rilasciaPuntatore);
        stage.addEventListener("pointercancel", rilasciaPuntatore);
    }

    caricaStatoMappaAttiva(stanzaId);
    aggiornaIntestazioneMappa();
    renderizzaPannelloMappe(stanzaId);
    modalMappa.style.display = "flex";
    renderizzaMappaInterattiva(stanzaId);
}
