// mappa.js - Mappa del mondo + galleria mappe interne + sincronizzazione Firebase in tempo reale per mappa

import { getDatabase, ref, get, child, update, onValue } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

let versioneMappa = "20261219-10";
const DEBOUNCE_DISEGNO_MS = 2000;

const CATALOGO_MAPPE = [
    { id: "mondo", titolo: "Mappa del Mondo", file: "./mappa.png", categoria: "Mondo" },
    { id: "santuario", titolo: "Santuario", file: "./Santuario.jpe", categoria: "Dungeon" },
    { id: "battlemap_gridded_1", titolo: "Battlemap Griglia 1", file: "./battlemap-gridded%20(1).png", categoria: "Tattiche" },
    { id: "battlemap_gridded_2", titolo: "Battlemap Griglia 2", file: "./battlemap-gridded(2).png", categoria: "Tattiche" },
    { id: "battlemap_gridded", titolo: "Battlemap Griglia", file: "./battlemap-gridded.png", categoria: "Tattiche" },
    { id: "capitale", titolo: "Capitale", file: "./capitale.jpg", categoria: "Città" },
    { id: "castello", titolo: "Castello", file: "./castello.jpeg", categoria: "Fortezze" },
    { id: "castello1", titolo: "Castello 1", file: "./castello1.jpg", categoria: "Fortezze" },
    { id: "cimitero", titolo: "Cimitero", file: "./cimitero.jpeg", categoria: "Esterni" },
    { id: "dungeon", titolo: "Dungeon", file: "./dungeon.jpeg", categoria: "Dungeon" },
    { id: "villaggio", titolo: "Villaggio", file: "./villaggio.jpeg", categoria: "Città" },
    { id: "villaggio1", titolo: "Villaggio 1", file: "./villaggio1.jpg", categoria: "Città" },
    { id: "villaggio2", titolo: "Villaggio 2", file: "./villaggio2.jpg", categoria: "Città" },
    { id: "villaggio3", titolo: "Villaggio 3", file: "./villaggio3.jpg", categoria: "Città" },
    { id: "sotterraneo", titolo: "sotterraneo", file: "./sotteraneo.jpg", categoria: "Città" }
];

const LUOGHI_PREDEFINITI = [];

let mappaAttivaId = CATALOGO_MAPPE[0].id;
let pannelloMappeAperto = false;
let nitidezzaAttiva = true;

let databaseAttivo = null;
let stanzaIdAttiva = "locale";
let unsubscribeMappaLive = null;
let ultimoInvioLocaleTs = 0;

let timerDisegnoFirebase = null;
let disegnoPendente = false;
let listenerUscitaRegistrati = false;

let statoMappa = {
    luoghi: [],
    tratti: [],
    token: []
};
let luogoSelezionatoId = "";
let tokenSelezionatoId = "";
let modalitaEditor = "esplora"; // "esplora" | "aggiungi_luogo" | "disegna" | "aggiungi_token"
let fazioneTokenSelezionata = "alleato"; // "alleato" | "nemico"
let staDisegnando = false;
let trattoCorrente = [];
let dragToken = null; // { id, pointerId, startClientX, startClientY, startX, startY, moved }

// Stato camera (zoom + pan in pixel relativi a #stage-mappa-mondo)
const ZOOM_MIN = 1;
const ZOOM_MAX = 6;
let camera = { scale: 1, tx: 0, ty: 0 };
let layoutMappa = { left: 0, top: 0, width: 1, height: 1, natW: 1000, natH: 600 };

// Tracciamento puntatori per pan + pinch-to-zoom
const puntatoriAttivi = new Map();
let gestoCamera = null;

function escapeHTML(testo) {
    return String(testo ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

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

function chiavePrefsMappa(stanzaId) {
    return `rpg_mappa_prefs_${stanzaId || "locale"}_v1`;
}

function salvaPrefsMappa(stanzaId) {
    try {
        localStorage.setItem(chiavePrefsMappa(stanzaId), JSON.stringify({
            mappaAttivaId,
            nitidezzaAttiva,
            ts: Date.now()
        }));
    } catch (_) {}
}

function caricaPrefsMappa(stanzaId) {
    try {
        const raw = localStorage.getItem(chiavePrefsMappa(stanzaId));
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return (parsed && typeof parsed === "object") ? parsed : null;
    } catch (_) {
        return null;
    }
}

function percorsoFirebaseMappa(stanzaId, mappaId = mappaAttivaId) {
    if (mappaId === "mondo") return `stanze/${stanzaId}/mappa`;
    return `stanze/${stanzaId}/mappe/${mappaId}`;
}

function fermaAscoltoMappaLive() {
    if (typeof unsubscribeMappaLive === "function") {
        unsubscribeMappaLive();
        unsubscribeMappaLive = null;
    }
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

function getSagomaSvg(fazione) {
    const isNemico = fazione === "nemico";
    const bg = isNemico ? "#7d1d1d" : "#185c37";
    const stroke = isNemico ? "#ff6b6b" : "#51cf66";
    const fill = isNemico ? "#ffe3e3" : "#d3f9d8";
    return `
        <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true" style="display:block;pointer-events:none;">
            <circle cx="32" cy="32" r="29" fill="${bg}" stroke="${stroke}" stroke-width="3.5" />
            <circle cx="32" cy="23" r="10" fill="${fill}" />
            <path d="M13 54c2-11 10-18 19-18s17 7 19 18" fill="${fill}" />
        </svg>
    `;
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

function normalizzaToken(raw) {
    if (!raw) return [];
    const lista = Array.isArray(raw)
        ? raw
        : (typeof raw === "object" ? Object.values(raw) : []);

    return lista
        .filter(item => item && typeof item === "object")
        .map((item, idx) => {
            const nome = String(item.nome || `Token ${idx + 1}`).trim() || `Token ${idx + 1}`;
            const fazione = item.fazione === "nemico" ? "nemico" : "alleato";
            return {
                id: item.id || `token_${idx}_${Date.now()}`,
                nome,
                fazione,
                x: Math.max(0, Math.min(100, Number(item.x) || 50)),
                y: Math.max(0, Math.min(100, Number(item.y) || 50))
            };
        });
}

function salvaInLocale(stanzaId, mappaId = mappaAttivaId) {
    try {
        localStorage.setItem(chiaveStorageMappa(stanzaId, mappaId), JSON.stringify({
            luoghi: statoMappa.luoghi,
            tratti: statoMappa.tratti,
            token: statoMappa.token,
            ts: Date.now()
        }));
    } catch (_) {}
}

function caricaDaLocale(stanzaId, mappaId = mappaAttivaId) {
    try {
        const raw = localStorage.getItem(chiaveStorageMappa(stanzaId, mappaId));
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return {
            luoghi: normalizzaLuoghi(parsed.luoghi),
            tratti: normalizzaTratti(parsed.tratti),
            token: normalizzaToken(parsed.token)
        };
    } catch (_) {
        return null;
    }
}

function flushDisegnoFirebase() {
    if (timerDisegnoFirebase) {
        clearTimeout(timerDisegnoFirebase);
        timerDisegnoFirebase = null;
    }
    if (!disegnoPendente) return;
    disegnoPendente = false;
    inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
}

function pianificaSyncDisegno(database = databaseAttivo, stanzaId = stanzaIdAttiva, mappaId = mappaAttivaId) {
    salvaInLocale(stanzaId, mappaId);
    disegnoPendente = true;

    if (timerDisegnoFirebase) clearTimeout(timerDisegnoFirebase);
    timerDisegnoFirebase = setTimeout(() => {
        timerDisegnoFirebase = null;
        if (!disegnoPendente) return;
        disegnoPendente = false;
        inviaStatoMappaLiveSuFirebase(database, stanzaId, mappaId);
    }, DEBOUNCE_DISEGNO_MS);
}

function registraListenerUscita() {
    if (listenerUscitaRegistrati || typeof window === "undefined") return;
    listenerUscitaRegistrati = true;
    window.addEventListener("pagehide", flushDisegnoFirebase);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flushDisegnoFirebase();
    });
}

async function caricaUnaVoltaDaFirebase(database, stanzaId, mappaId = mappaAttivaId) {
    if (!database || !stanzaId || stanzaId === "locale") return null;
    try {
        const snap = await get(child(ref(database), percorsoFirebaseMappa(stanzaId, mappaId)));
        const dati = snap.val();
        if (!dati) return null;
        return {
            luoghi: normalizzaLuoghi(dati.luoghi),
            tratti: normalizzaTratti(dati.tratti),
            token: normalizzaToken(dati.token)
        };
    } catch (err) {
        console.error("Errore lettura mappa da Firebase:", err);
        return null;
    }
}

async function inviaStatoMappaLiveSuFirebase(database = databaseAttivo, stanzaId = stanzaIdAttiva, mappaId = mappaAttivaId, { mostraAvviso = false } = {}) {
    salvaInLocale(stanzaId, mappaId);
    salvaPrefsMappa(stanzaId);

    if (!database || !stanzaId || stanzaId === "locale") {
        if (mostraAvviso) {
            alert("Salvato in locale sul browser (nessuna stanza Firebase attiva).");
        }
        return;
    }

    ultimoInvioLocaleTs = Date.now();

    try {
        await update(ref(database, percorsoFirebaseMappa(stanzaId, mappaId)), {
            luoghi: statoMappa.luoghi,
            tratti: statoMappa.tratti,
            token: statoMappa.token,
            mappaId,
            aggiornatoIl: ultimoInvioLocaleTs
        });
        if (mostraAvviso) {
            alert(`Mappa "${getMappaCorrente().titolo}" inviata su Firebase per questa stanza!`);
        }
    } catch (err) {
        console.error("Errore salvataggio mappa su Firebase:", err);
        if (mostraAvviso) {
            alert("Errore durante l'invio su Firebase: " + err.message);
        }
    }
}

function avviaAscoltoMappaLive(database, stanzaId, mappaId = mappaAttivaId) {
    fermaAscoltoMappaLive();

    if (!database || !stanzaId || stanzaId === "locale") return;

    const mappaAscoltataId = mappaId;
    const mappaRef = ref(database, percorsoFirebaseMappa(stanzaId, mappaAscoltataId));

    unsubscribeMappaLive = onValue(mappaRef, (snapshot) => {
        if (mappaAscoltataId !== mappaAttivaId) return;

        const dati = snapshot.val();
        if (!dati || typeof dati !== "object") return;

        if (dragToken || staDisegnando) return;

        const remoto = {
            luoghi: normalizzaLuoghi(dati.luoghi),
            tratti: normalizzaTratti(dati.tratti),
            token: normalizzaToken(dati.token)
        };

        // Se ci sono tratti disegnati in locale non ancora inviati, evita di sovrascriverli col vecchio snapshot
        if (disegnoPendente) return;

        const jsonLocale = JSON.stringify(statoMappa);
        const jsonRemoto = JSON.stringify(remoto);
        if (jsonLocale === jsonRemoto) return;

        statoMappa = remoto;
        if (!statoMappa.luoghi.some(l => l.id === luogoSelezionatoId)) {
            luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
        }
        if (!statoMappa.token.some(t => t.id === tokenSelezionatoId)) {
            tokenSelezionatoId = statoMappa.token[0]?.id || "";
        }

        salvaInLocale(stanzaId, mappaAscoltataId);

        const modalMappa = document.getElementById("modal-mappa-gioco");
        if (modalMappa && modalMappa.style.display !== "none") {
            renderizzaMappaInterattiva(stanzaId);
        }
    }, (err) => {
        console.error("Errore ascolto live mappa Firebase:", err);
    });
}

function caricaStatoMappaAttiva(stanzaId) {
    const locale = caricaDaLocale(stanzaId, mappaAttivaId);
    if (locale) {
        statoMappa = locale;
        luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
        tokenSelezionatoId = statoMappa.token[0]?.id || "";
    } else {
        statoMappa = { luoghi: [...LUOGHI_PREDEFINITI], tratti: [], token: [] };
        luogoSelezionatoId = "";
        tokenSelezionatoId = "";
    }
    dragToken = null;
    camera = { scale: 1, tx: 0, ty: 0 };
}

function aggiornaLayoutViewport(stage) {
    const viewport = document.getElementById("viewport-mappa-mondo");
    const img = document.getElementById("img-mappa-mondo");
    if (!stage || !viewport) return;

    const stageRect = stage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    const natW = (img && img.naturalWidth) ? img.naturalWidth : 1000;
    const natH = (img && img.naturalHeight) ? img.naturalHeight : 600;
    const ratio = natW / natH;
    const stageRatio = stageRect.width / stageRect.height;

    let width;
    let height;
    if (ratio > stageRatio) {
        width = stageRect.width;
        height = stageRect.width / ratio;
    } else {
        height = stageRect.height;
        width = stageRect.height * ratio;
    }

    const left = (stageRect.width - width) / 2;
    const top = (stageRect.height - height) / 2;

    layoutMappa = {
        left,
        top,
        width: Math.max(1, width),
        height: Math.max(1, height),
        natW,
        natH
    };

    viewport.style.left = `${left.toFixed(2)}px`;
    viewport.style.top = `${top.toFixed(2)}px`;
    viewport.style.width = `${width.toFixed(2)}px`;
    viewport.style.height = `${height.toFixed(2)}px`;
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

    const scaledW = layoutMappa.width * camera.scale;
    const scaledH = layoutMappa.height * camera.scale;

    if (scaledW <= rect.width) {
        camera.tx = (rect.width - scaledW) / 2 - layoutMappa.left;
    } else {
        const minTx = -layoutMappa.left + (rect.width - scaledW);
        const maxTx = -layoutMappa.left;
        camera.tx = Math.max(minTx, Math.min(maxTx, camera.tx));
    }

    if (scaledH <= rect.height) {
        camera.ty = (rect.height - scaledH) / 2 - layoutMappa.top;
    } else {
        const minTy = -layoutMappa.top + (rect.height - scaledH);
        const maxTy = -layoutMappa.top;
        camera.ty = Math.max(minTy, Math.min(maxTy, camera.ty));
    }
}

function applicaCamera() {
    const stage = document.getElementById("stage-mappa-mondo");
    const viewport = document.getElementById("viewport-mappa-mondo");
    if (!stage || !viewport) return;

    aggiornaLayoutViewport(stage);
    vincolaCamera(stage);
    viewport.style.transform = `translate3d(${camera.tx.toFixed(2)}px, ${camera.ty.toFixed(2)}px, 0) scale(${camera.scale.toFixed(4)})`;

    const invScale = 1 / Math.sqrt(camera.scale);
    stage.querySelectorAll(".pin-luogo-mappa").forEach(btn => {
        const selezionato = btn.dataset.id === luogoSelezionatoId;
        btn.style.transform = `translate(-50%, -50%) scale(${invScale.toFixed(3)})`;
        btn.style.zIndex = selezionato ? "8" : "5";
    });

    stage.querySelectorAll(".token-sagoma-mappa").forEach(el => {
        const selezionato = el.dataset.id === tokenSelezionatoId;
        const dragging = dragToken?.id === el.dataset.id;
        el.style.transform = `translate(-50%, -50%) scale(${(invScale * (dragging ? 1.12 : 1)).toFixed(3)})`;
        el.style.zIndex = dragging ? "16" : (selezionato ? "12" : "9");
    });

    const badge = document.getElementById("badge-zoom-mappa");
    if (badge) badge.textContent = `${Math.round(camera.scale * 100)}%`;
}

function resetCamera() {
    puntatoriAttivi.clear();
    gestoCamera = null;
    dragToken = null;
    camera = { scale: 1, tx: 0, ty: 0 };
    applicaCamera();
}

function zoomSuPunto(stage, clientX, clientY, fattore) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    aggiornaLayoutViewport(stage);

    const px = clientX - rect.left;
    const py = clientY - rect.top;

    const vecchioScale = camera.scale;
    const nuovoScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, vecchioScale * fattore));
    if (nuovoScale === vecchioScale) return;

    const worldX = (px - layoutMappa.left - camera.tx) / vecchioScale;
    const worldY = (py - layoutMappa.top - camera.ty) / vecchioScale;

    camera.scale = nuovoScale;
    camera.tx = px - layoutMappa.left - worldX * nuovoScale;
    camera.ty = py - layoutMappa.top - worldY * nuovoScale;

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
        btnMappe.style.background = pannelloMappeAperto ? "#ffcc00" : "#252525";
        btnMappe.style.color = pannelloMappeAperto ? "#1e1e1e" : "#fff";
        btnMappe.style.borderColor = "#ffcc00";
    }
    if (!pannelloMappeAperto) return;

    panel.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap;">
            <span style="font-size: 13px; font-weight: bold; color: #ffcc00;">Seleziona una mappa (clicca l'anteprima per aprirla):</span>
            <button type="button" id="btn-torna-mondo-rapido" style="background: #ffcc00; color: #1e1e1e; border: none; border-radius: 4px; padding: 4px 10px; font-weight: bold; cursor: pointer; font-size: 12px;">
                🌍 Mappa del Mondo
            </button>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 8px; max-height: 225px; overflow-y: auto; padding-right: 4px;">
            ${CATALOGO_MAPPE.map(m => {
                const attiva = m.id === mappaAttivaId;
                return `
                    <button type="button" class="card-anteprima-mappa" data-id="${escapeHTML(m.id)}"
                            style="text-align: left; background: ${attiva ? "#2f2a17" : "#181818"};
                                   border: 2px solid ${attiva ? "#ffcc00" : "#444"};
                                   border-radius: 6px; padding: 5px; cursor: pointer; color: #fff;
                                   display: flex; flex-direction: column; gap: 4px; box-sizing: border-box;">
                        <div style="width: 100%; aspect-ratio: 16 / 10; background: #141414; border-radius: 4px; overflow: hidden;">
                            <img src="${getUrlMappa(m)}" alt="${escapeHTML(m.titolo)}" loading="lazy" decoding="async"
                                 style="width: 100%; height: 100%; object-fit: cover; display: block;" />
                        </div>
                        <div style="font-size: 11px; font-weight: bold; color: ${attiva ? "#ffcc00" : "#fff"}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            ${escapeHTML(m.titolo)}
                        </div>
                        <div style="font-size: 10px; color: #aaa;">${escapeHTML(m.categoria)}</div>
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
    flushDisegnoFirebase();
    mappaAttivaId = nuovoId;
    stanzaIdAttiva = stanzaId || stanzaIdAttiva;
    pannelloMappeAperto = false;
    salvaPrefsMappa(stanzaIdAttiva);
    caricaStatoMappaAttiva(stanzaIdAttiva);
    aggiornaIntestazioneMappa();
    renderizzaPannelloMappe(stanzaIdAttiva);
    renderizzaMappaInterattiva(stanzaIdAttiva);
    avviaAscoltoMappaLive(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
}

function aggiornaIntestazioneMappa() {
    const titolo = document.getElementById("titolo-mappa-attiva");
    const mappa = getMappaCorrente();
    if (titolo) titolo.textContent = mappa.titolo;
}

function aggiornaStatoDockToken() {
    const btnAlleato = document.getElementById("btn-token-alleato");
    const btnNemico = document.getElementById("btn-token-nemico");
    const statoTxt = document.getElementById("stato-modalita-token");
    const attivoToken = modalitaEditor === "aggiungi_token";

    if (btnAlleato) {
        const on = attivoToken && fazioneTokenSelezionata === "alleato";
        btnAlleato.style.outline = on ? "2px solid #7bed9f" : "none";
        btnAlleato.style.background = on ? "#1f3d2b" : "#181818";
    }
    if (btnNemico) {
        const on = attivoToken && fazioneTokenSelezionata === "nemico";
        btnNemico.style.outline = on ? "2px solid #ff8787" : "none";
        btnNemico.style.background = on ? "#431b1b" : "#181818";
    }
    if (statoTxt) {
        if (attivoToken) {
            statoTxt.textContent = `Clicca sulla mappa per piazzare sagoma ${fazioneTokenSelezionata === "nemico" ? "ROSSA" : "VERDE"} (live)`;
            statoTxt.style.color = fazioneTokenSelezionata === "nemico" ? "#ff8787" : "#7bed9f";
        } else {
            statoTxt.textContent = "Tieni premuto il tasto sinistro su una sagoma per spostarla (sincronizzata in tempo reale)";
            statoTxt.style.color = "#bbb";
        }
    }
}

function renderizzaDettaglioLuogo(stanzaId) {
    const box = document.getElementById("dettaglio-luogo-mappa");
    if (!box) return;

    const tokenSel = (statoMappa.token || []).find(t => t.id === tokenSelezionatoId);
    const luogo = statoMappa.luoghi.find(l => l.id === luogoSelezionatoId);

    const tokenHtml = tokenSel ? `
        <div style="display: flex; align-items: center; gap: 8px; background: #181818; border: 1px solid ${tokenSel.fazione === "nemico" ? "#ff6b6b" : "#51cf66"}; border-radius: 6px; padding: 4px 10px;">
            <span style="font-size: 12px; font-weight: bold; color: ${tokenSel.fazione === "nemico" ? "#ff8787" : "#7bed9f"};">
                Sagoma ${tokenSel.fazione === "nemico" ? "Rossa" : "Verde"}: ${escapeHTML(tokenSel.nome)}
            </span>
            <button type="button" id="btn-rinomina-token-sel" style="background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 2px 7px; cursor: pointer; font-size: 11px;">Rinomina</button>
            <button type="button" id="btn-elimina-token-sel" style="background: #8b2626; color: #fff; border: 1px solid #d9534f; border-radius: 4px; padding: 2px 7px; cursor: pointer; font-size: 11px;">Rimuovi</button>
        </div>
    ` : "";

    const luogoHtml = luogo ? `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap; width: 100%;">
            <div>
                <div style="font-size: 15px; font-weight: bold; color: #ffcc00;">
                    ${getIconaLuogo(luogo.tipo)} ${escapeHTML(luogo.nome)}
                    <span style="font-size: 12px; background: #333; color: #66ccff; padding: 2px 8px; border-radius: 4px; margin-left: 6px;">${escapeHTML(luogo.tipo)}</span>
                </div>
                <p style="margin: 4px 0 0 0; font-size: 12px; color: #e5e5e5;">
                    ${escapeHTML(luogo.descrizione || "Nessuna descrizione disponibile per questo luogo.")}
                </p>
            </div>
            <button type="button" id="btn-elimina-luogo-mappa" style="background: #8b2626; color: #fff; border: 1px solid #d9534f; border-radius: 4px; padding: 4px 9px; cursor: pointer; font-size: 11px;">
                Rimuovi pin
            </button>
        </div>
    ` : `<span style="color: #aaa; font-size: 12px;">Nessun pin posizionato.</span>`;

    box.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
            ${tokenHtml}
            ${luogoHtml}
        </div>
    `;

    document.getElementById("btn-elimina-luogo-mappa")?.addEventListener("click", () => {
        statoMappa.luoghi = statoMappa.luoghi.filter(l => l.id !== luogo.id);
        luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
        inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaId, mappaAttivaId);
        renderizzaMappaInterattiva(stanzaId);
    });

    document.getElementById("btn-rinomina-token-sel")?.addEventListener("click", () => {
        if (!tokenSel) return;
        const nuovoNome = prompt("Nuovo nome per la sagoma:", tokenSel.nome);
        if (nuovoNome === null) return;
        const pulito = nuovoNome.trim();
        if (!pulito) return;
        tokenSel.nome = pulito;
        inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaId, mappaAttivaId);
        renderizzaMappaInterattiva(stanzaId);
    });

    document.getElementById("btn-elimina-token-sel")?.addEventListener("click", () => {
        if (!tokenSel) return;
        statoMappa.token = statoMappa.token.filter(t => t.id !== tokenSel.id);
        tokenSelezionatoId = statoMappa.token[0]?.id || "";
        inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaId, mappaAttivaId);
        renderizzaMappaInterattiva(stanzaId);
    });
}

function getLimitiPercentualiPixel(el) {
    const raggioPx = (el ? el.offsetWidth : 34) / 2;
    const minX = Math.min(50, (raggioPx / Math.max(1, layoutMappa.width)) * 100);
    const minY = Math.min(50, (raggioPx / Math.max(1, layoutMappa.height)) * 100);
    return {
        minX,
        maxX: Math.max(minX, 100 - minX),
        minY,
        maxY: Math.max(minY, 100 - minY)
    };
}

function renderizzaMappaInterattiva(stanzaId) {
    const stage = document.getElementById("stage-mappa-mondo");
    if (!stage) return;

    const mappa = getMappaCorrente();
    const renderingCss = nitidezzaAttiva ? "crisp-edges" : "auto";

    const markersHtml = statoMappa.luoghi.map(luogo => {
        const selezionato = luogo.id === luogoSelezionatoId;
        return `
            <button type="button" class="pin-luogo-mappa" data-id="${escapeHTML(luogo.id)}"
                    title="${escapeHTML(luogo.nome)} (${escapeHTML(luogo.tipo)})"
                    style="position: absolute; left: ${luogo.x}%; top: ${luogo.y}%; transform: translate(-50%, -50%);
                           background: ${selezionato ? "#ffcc00" : "rgba(24, 24, 24, 0.92)"};
                           color: ${selezionato ? "#1e1e1e" : "#fff"};
                           border: 2px solid ${selezionato ? "#fff" : "#ffcc00"};
                           border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: bold;
                           cursor: pointer; z-index: 5; box-shadow: 0 3px 10px rgba(0,0,0,0.65);
                           display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
                           transform-origin: center center;">
                <span>${getIconaLuogo(luogo.tipo)}</span>
                <span>${escapeHTML(luogo.nome)}</span>
            </button>
        `;
    }).join("");

    const tokensHtml = (statoMappa.token || []).map(tok => {
        const selezionato = tok.id === tokenSelezionatoId;
        const iniziale = String(tok.nome || "?").trim().charAt(0).toUpperCase() || "?";
        const isNemico = tok.fazione === "nemico";
        const badgeBg = isNemico ? "#c92a2a" : "#2b8a3e";
        const badgeBorder = selezionato ? "#ffcc00" : "#ffffff";

        return `
            <div class="token-sagoma-mappa" data-id="${escapeHTML(tok.id)}" data-full-name="${escapeHTML(tok.nome)}"
                 title="${escapeHTML(tok.nome)} (${isNemico ? "Nemico" : "Alleato"})"
                 style="position: absolute; left: ${tok.x}%; top: ${tok.y}%; transform: translate(-50%, -50%);
                        transform-origin: center center; pointer-events: auto; cursor: grab; user-select: none;
                        touch-action: none; display: inline-flex; align-items: center; justify-content: center;
                        z-index: ${selezionato ? "12" : "9"}; filter: drop-shadow(0 3px 8px rgba(0,0,0,0.75));">
                ${getSagomaSvg(tok.fazione)}
                <span class="etichetta-token-sagoma"
                      data-iniziale="${escapeHTML(iniziale)}"
                      style="position: absolute; bottom: -7px; left: 50%; transform: translateX(-50%);
                             background: ${badgeBg}; color: #fff; border: 1.5px solid ${badgeBorder};
                             border-radius: 999px; padding: 0 6px; min-width: 18px; height: 18px;
                             line-height: 15px; font-size: 11px; font-weight: bold; text-align: center;
                             white-space: nowrap; transition: all 0.12s ease;">
                    ${escapeHTML(iniziale)}
                </span>
            </div>
        `;
    }).join("");

    const urlImg = getUrlMappa(mappa);

    stage.innerHTML = `
        <div id="viewport-mappa-mondo"
             style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; transform-origin: 0 0; will-change: transform;">
            <img id="img-mappa-mondo" src="${urlImg}" alt="${escapeHTML(mappa.titolo)}" decoding="async"
                 style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill;
                        image-rendering: ${renderingCss}; background: #181818; user-select: none; -webkit-user-drag: none; z-index: 1;" />
            ${costruisciLayerTrattiSVG()}
            <div id="layer-pin-mappa" style="position: absolute; inset: 0; pointer-events: none; z-index: 5;">
                ${markersHtml}
            </div>
            <div id="layer-token-mappa" style="position: absolute; inset: 0; pointer-events: none; z-index: 9;">
                ${tokensHtml}
            </div>
        </div>
    `;

    const avviso = document.getElementById("avviso-immagine-mappa");
    const imgEl = document.getElementById("img-mappa-mondo");

    imgEl?.addEventListener("load", () => {
        if (avviso) {
            avviso.textContent = `Sfondo: ${mappa.file} (${imgEl.naturalWidth}x${imgEl.naturalHeight}) • Live sync attiva su "${mappa.titolo}"`;
            avviso.style.color = "#7bed9f";
        }
        applicaCamera();
    });

    imgEl?.addEventListener("error", () => {
        if (avviso) {
            avviso.textContent = `Errore caricamento ${mappa.file} (v=${versioneMappa}) — controlla file su GitHub o F12 Network`;
            avviso.style.color = "#ff7675";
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

    stage.querySelectorAll(".token-sagoma-mappa").forEach(el => {
        const badge = el.querySelector(".etichetta-token-sagoma");
        const nomeCompleto = el.dataset.fullName || "";
        const iniziale = badge?.dataset.iniziale || "?";

        el.addEventListener("pointerenter", () => {
            if (badge) badge.textContent = nomeCompleto;
            el.style.zIndex = "20";
        });

        el.addEventListener("pointerleave", () => {
            if (dragToken?.id === el.dataset.id) return;
            if (badge) badge.textContent = iniziale;
            el.style.zIndex = el.dataset.id === tokenSelezionatoId ? "12" : "9";
        });

        el.addEventListener("pointerdown", (e) => {
            if (e.button !== 0) return;
            e.stopPropagation();

            const tok = statoMappa.token.find(t => t.id === el.dataset.id);
            if (!tok) return;

            aggiornaLayoutViewport(stage);
            tokenSelezionatoId = el.dataset.id;
            dragToken = {
                id: el.dataset.id,
                pointerId: e.pointerId,
                startClientX: e.clientX,
                startClientY: e.clientY,
                startX: tok.x,
                startY: tok.y,
                moved: false
            };

            stage.setPointerCapture?.(e.pointerId);
            el.style.cursor = "grabbing";
            if (badge) badge.textContent = nomeCompleto;
            applicaCamera();
            renderizzaDettaglioLuogo(stanzaId);
        });
    });

    applicaCamera();
    renderizzaDettaglioLuogo(stanzaId);
}

function getPercentualiDaEvento(stage, clientX, clientY) {
    const stageRect = stage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return { x: 50, y: 50 };

    aggiornaLayoutViewport(stage);

    const localX = clientX - stageRect.left;
    const localY = clientY - stageRect.top;

    const viewX = (localX - layoutMappa.left - camera.tx) / camera.scale;
    const viewY = (localY - layoutMappa.top - camera.ty) / camera.scale;

    const x = (viewX / layoutMappa.width) * 100;
    const y = (viewY / layoutMappa.height) * 100;

    return {
        x: Math.max(0, Math.min(100, Math.round(x * 10) / 10)),
        y: Math.max(0, Math.min(100, Math.round(y * 10) / 10))
    };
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

    aggiornaLayoutViewport(stage);

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy) || 1;

    const midX = (p1.x + p2.x) / 2 - rect.left;
    const midY = (p1.y + p2.y) / 2 - rect.top;

    gestoCamera = {
        mode: "pinch",
        startDist: dist,
        startScale: camera.scale,
        worldX: (midX - layoutMappa.left - camera.tx) / camera.scale,
        worldY: (midY - layoutMappa.top - camera.ty) / camera.scale
    };
}

export function apriMappa(arg1, arg2) {
    registraListenerUscita();

    let database = null;
    let stanzaId = "";

    if (arg1 && typeof arg1 === "object") {
        database = arg1;
        stanzaId = estraiIdStanzaSicuro(arg2);
    } else {
        database = getDatabase();
        stanzaId = estraiIdStanzaSicuro(arg1);
    }

    databaseAttivo = database;
    stanzaIdAttiva = stanzaId;

    const prefs = caricaPrefsMappa(stanzaIdAttiva);
    if (prefs) {
        if (typeof prefs.mappaAttivaId === "string" && CATALOGO_MAPPE.some(m => m.id === prefs.mappaAttivaId)) {
            mappaAttivaId = prefs.mappaAttivaId;
        }
        if (typeof prefs.nitidezzaAttiva === "boolean") {
            nitidezzaAttiva = prefs.nitidezzaAttiva;
        }
    }

    let modalMappa = document.getElementById("modal-mappa-gioco");

    if (!modalMappa) {
        modalMappa = document.createElement("div");
        modalMappa.id = "modal-mappa-gioco";
        modalMappa.style.cssText = `
            position: fixed; top: 6%; left: 8%; width: 84%; height: 88%; max-height: 90vh;
            background: #1e1e1e; color: #fff; padding: 20px; border-radius: 10px;
            border: 1px solid #555; box-shadow: 0 0 28px rgba(0,0,0,0.85);
            z-index: 1200; display: flex; flex-direction: column;
            font-family: sans-serif; box-sizing: border-box; overflow: hidden;
        `;

        modalMappa.innerHTML = `
            <div style="position: relative; z-index: 20; flex-shrink: 0; display: flex; justify-content: space-between; align-items: center; gap: 10px; border-bottom: 1px solid #444; padding-bottom: 12px; margin-bottom: 12px; flex-wrap: wrap;">
                <div>
                    <h2 id="titolo-mappa-attiva" style="margin: 0; color: #ffcc00;">Mappa del Mondo</h2>
                    <div id="avviso-immagine-mappa" style="font-size: 12px; color: #7bed9f; margin-top: 2px;">Caricamento mappa...</div>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
                    <button type="button" id="btn-modo-esplora" style="background: #ffcc00; color: #1e1e1e; border: none; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">Esplora</button>
                    <button type="button" id="btn-galleria-mappe" style="background: #252525; color: #fff; border: 1px solid #ffcc00; border-radius: 4px; padding: 6px 10px; font-weight: bold; cursor: pointer;">🖼️ Mappe</button>
                    <button type="button" id="btn-modo-luogo" style="background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 6px 10px; cursor: pointer;">+ Aggiungi Città / Luogo</button>
                    <button type="button" id="btn-modo-disegna" style="background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 6px 10px; cursor: pointer;">✏️ Disegna sulla Mappa</button>
                    <button type="button" id="btn-pulisci-tratti" style="background: #333; color: #ff7675; border: 1px solid #8b2626; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Pulisci tratti</button>
                    <button type="button" id="btn-reset-zoom" style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Reset <span id="badge-zoom-mappa">100%</span></button>
                    <button type="button" id="btn-toggle-nitidezza" style="background: #252525; color: #7bed9f; border: 1px solid #7bed9f; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Nitido: On</button>
                    <button type="button" id="btn-ricarica-img" style="background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Ricarica img</button>
                    <button type="button" id="btn-scarica-fb" style="background: #252525; color: #66ccff; border: 1px solid #66ccff; border-radius: 4px; padding: 6px 10px; cursor: pointer;">Scarica da FB</button>
                    <button type="button" id="btn-salva-mappa-fb" style="background: #28a745; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">Salva su FB</button>
                    <button type="button" id="chiudi-mappa-gioco" style="background: #d9534f; color: #fff; border: none; border-radius: 4px; padding: 6px 14px; font-weight: bold; cursor: pointer;">Chiudi</button>
                </div>
            </div>

            <div id="pannello-galleria-mappe" style="flex-shrink: 0; display: none; background: #252525; border: 1px solid #ffcc00; border-radius: 8px; padding: 10px 12px; margin-bottom: 10px; box-sizing: border-box;"></div>

            <div id="barra-nuovo-luogo" style="flex-shrink: 0; display: none; background: #252525; border: 1px solid #ffcc00; border-radius: 8px; padding: 10px 12px; margin-bottom: 10px; gap: 8px; flex-wrap: wrap; align-items: center; box-sizing: border-box;">
                <span style="font-size: 13px; color: #ffcc00; font-weight: bold;">Clicca un punto della mappa per posizionarci:</span>
                <input type="text" id="input-nuovo-luogo-nome" placeholder="Nome (es. Baia d'Argento)" style="padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff; box-sizing: border-box; outline: none;">
                <select id="select-nuovo-luogo-tipo" style="padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff; box-sizing: border-box; outline: none;">
                    <option value="Regno">Regno</option>
                    <option value="Città">Città</option>
                    <option value="Pianura">Pianura</option>
                    <option value="Montagna">Montagna</option>
                    <option value="Foresta">Foresta</option>
                    <option value="Oceano">Oceano</option>
                </select>
                <input type="text" id="input-nuovo-luogo-desc" placeholder="Breve nota sul luogo" style="flex: 1; min-width: 160px; padding: 6px 8px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff; box-sizing: border-box; outline: none;">
            </div>

            <div style="flex: 1 1 auto; min-height: 0; position: relative; background: #181818; border: 1px solid #555; border-radius: 8px; overflow: hidden;">
                <div id="stage-mappa-mondo" style="position: relative; width: 100%; height: 100%; touch-action: none;"></div>
            </div>

            <div id="dock-token-mappa" style="flex-shrink: 0; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; background: #252525; border: 1px solid #444; border-radius: 8px; padding: 7px 12px; margin-top: 10px; box-sizing: border-box;">
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                    <button type="button" id="btn-token-alleato" title="Piazza sagoma verde (Alleato)"
                            style="display: inline-flex; align-items: center; gap: 7px; background: #181818; color: #d3f9d8; border: 1px solid #51cf66; border-radius: 999px; padding: 3px 11px 3px 4px; cursor: pointer; font-size: 12px; font-weight: bold;">
                        ${getSagomaSvg("alleato")}
                        <span>Alleato</span>
                    </button>
                    <button type="button" id="btn-token-nemico" title="Piazza sagoma rossa (Nemico)"
                            style="display: inline-flex; align-items: center; gap: 7px; background: #181818; color: #ffe3e3; border: 1px solid #ff6b6b; border-radius: 999px; padding: 3px 11px 3px 4px; cursor: pointer; font-size: 12px; font-weight: bold;">
                        ${getSagomaSvg("nemico")}
                        <span>Nemico</span>
                    </button>
                    <input type="text" id="input-nome-token" placeholder="Nome opzionale (es. Goblin)"
                           style="padding: 5px 9px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff; font-size: 12px; width: 170px; box-sizing: border-box; outline: none;">
                </div>
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                    <span id="stato-modalita-token" style="font-size: 12px; color: #bbb;">Tieni premuto il tasto sinistro su una sagoma per spostarla</span>
                    <button type="button" id="btn-pulisci-token" style="background: #2b1d1d; color: #ff7675; border: 1px solid #8b2626; border-radius: 4px; padding: 4px 9px; cursor: pointer; font-size: 11px;">Rimuovi sagome</button>
                </div>
            </div>

            <div id="dettaglio-luogo-mappa" style="flex-shrink: 0; max-height: 110px; overflow-y: auto; background: #252525; border: 1px solid #444; border-radius: 8px; padding: 10px 14px; margin-top: 8px; box-sizing: border-box;"></div>
        `;

        document.body.appendChild(modalMappa);

        ["input-nuovo-luogo-nome", "select-nuovo-luogo-tipo", "input-nuovo-luogo-desc", "input-nome-token"].forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener("focus", () => { el.style.borderColor = "#ffcc00"; });
            el.addEventListener("blur", () => { el.style.borderColor = "#555"; });
        });

        const aggiornaBottoniModalita = () => {
            const bEsplora = document.getElementById("btn-modo-esplora");
            const bLuogo = document.getElementById("btn-modo-luogo");
            const bDisegna = document.getElementById("btn-modo-disegna");
            const bNitidezza = document.getElementById("btn-toggle-nitidezza");
            const barraLuogo = document.getElementById("barra-nuovo-luogo");
            const stage = document.getElementById("stage-mappa-mondo");

            if (bEsplora) {
                bEsplora.style.background = modalitaEditor === "esplora" ? "#ffcc00" : "#333";
                bEsplora.style.color = modalitaEditor === "esplora" ? "#1e1e1e" : "#fff";
            }
            if (bLuogo) {
                bLuogo.style.background = modalitaEditor === "aggiungi_luogo" ? "#ffcc00" : "#333";
                bLuogo.style.color = modalitaEditor === "aggiungi_luogo" ? "#1e1e1e" : "#fff";
            }
            if (bDisegna) {
                bDisegna.style.background = modalitaEditor === "disegna" ? "#ffcc00" : "#333";
                bDisegna.style.color = modalitaEditor === "disegna" ? "#1e1e1e" : "#fff";
            }
            if (bNitidezza) {
                bNitidezza.textContent = nitidezzaAttiva ? "Nitido: On" : "Nitido: Off";
                bNitidezza.style.background = nitidezzaAttiva ? "#252525" : "#333";
                bNitidezza.style.color = nitidezzaAttiva ? "#7bed9f" : "#ccc";
                bNitidezza.style.borderColor = nitidezzaAttiva ? "#7bed9f" : "#555";
            }
            if (barraLuogo) {
                barraLuogo.style.display = modalitaEditor === "aggiungi_luogo" ? "flex" : "none";
            }
            if (stage) {
                stage.style.cursor = (modalitaEditor === "disegna" || modalitaEditor === "aggiungi_token")
                    ? "crosshair"
                    : (camera.scale > 1 ? "grab" : "default");
            }
            aggiornaStatoDockToken();
        };

        aggiornaBottoniModalita();

        document.getElementById("btn-modo-esplora").addEventListener("click", () => {
            modalitaEditor = "esplora";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-galleria-mappe").addEventListener("click", () => {
            pannelloMappeAperto = !pannelloMappeAperto;
            renderizzaPannelloMappe(stanzaIdAttiva);
        });

        document.getElementById("btn-modo-luogo").addEventListener("click", () => {
            modalitaEditor = "aggiungi_luogo";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-modo-disegna").addEventListener("click", () => {
            modalitaEditor = "disegna";
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-token-alleato").addEventListener("click", () => {
            if (modalitaEditor === "aggiungi_token" && fazioneTokenSelezionata === "alleato") {
                modalitaEditor = "esplora";
            } else {
                fazioneTokenSelezionata = "alleato";
                modalitaEditor = "aggiungi_token";
            }
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-token-nemico").addEventListener("click", () => {
            if (modalitaEditor === "aggiungi_token" && fazioneTokenSelezionata === "nemico") {
                modalitaEditor = "esplora";
            } else {
                fazioneTokenSelezionata = "nemico";
                modalitaEditor = "aggiungi_token";
            }
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-pulisci-token").addEventListener("click", () => {
            statoMappa.token = [];
            tokenSelezionatoId = "";
            inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
            renderizzaMappaInterattiva(stanzaIdAttiva);
        });

        document.getElementById("btn-reset-zoom").addEventListener("click", () => {
            resetCamera();
            aggiornaBottoniModalita();
        });

        document.getElementById("btn-toggle-nitidezza").addEventListener("click", () => {
            nitidezzaAttiva = !nitidezzaAttiva;
            salvaPrefsMappa(stanzaIdAttiva);
            aggiornaBottoniModalita();
            renderizzaMappaInterattiva(stanzaIdAttiva);
        });

        document.getElementById("btn-pulisci-tratti").addEventListener("click", () => {
            statoMappa.tratti = [];
            inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
            renderizzaMappaInterattiva(stanzaIdAttiva);
        });

        document.getElementById("btn-ricarica-img").addEventListener("click", () => {
            versioneMappa = String(Date.now());
            resetCamera();
            aggiornaBottoniModalita();
            renderizzaPannelloMappe(stanzaIdAttiva);
            renderizzaMappaInterattiva(stanzaIdAttiva);
        });

        document.getElementById("btn-scarica-fb").addEventListener("click", async () => {
            const datiFb = await caricaUnaVoltaDaFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
            if (!datiFb) {
                alert("Nessuna mappa salvata su Firebase per questa stanza.");
                return;
            }
            statoMappa = datiFb;
            luogoSelezionatoId = statoMappa.luoghi[0]?.id || "";
            tokenSelezionatoId = statoMappa.token[0]?.id || "";
            salvaInLocale(stanzaIdAttiva, mappaAttivaId);
            renderizzaMappaInterattiva(stanzaIdAttiva);
            alert("Mappa scaricata da Firebase e salvata in locale!");
        });

        document.getElementById("btn-salva-mappa-fb").addEventListener("click", () => {
            flushDisegnoFirebase();
            inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId, { mostraAvviso: true });
        });

        document.getElementById("chiudi-mappa-gioco").addEventListener("click", () => {
            flushDisegnoFirebase();
            modalMappa.style.display = "none";
            fermaAscoltoMappaLive();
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
                dragToken = null;
                avviaPinchSePossibile(stage);
                return;
            }

            const coords = getPercentualiDaEvento(stage, e.clientX, e.clientY);

            if (modalitaEditor === "aggiungi_token" && e.button === 0) {
                const inputNome = document.getElementById("input-nome-token");
                const predefinito = (inputNome?.value || "").trim();
                const labelDefault = fazioneTokenSelezionata === "nemico" ? "Nemico" : "Alleato";
                const inserito = predefinito || prompt(`Nome della sagoma ${fazioneTokenSelezionata === "nemico" ? "rossa" : "verde"}:`, labelDefault);
                if (inserito === null) return;
                const nome = inserito.trim() || labelDefault;

                const nuovoToken = {
                    id: `token_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                    nome,
                    fazione: fazioneTokenSelezionata,
                    x: coords.x,
                    y: coords.y
                };
                statoMappa.token = [...(statoMappa.token || []), nuovoToken];
                tokenSelezionatoId = nuovoToken.id;
                if (inputNome) inputNome.value = "";
                modalitaEditor = "esplora";
                inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
                aggiornaBottoniModalita();
                renderizzaMappaInterattiva(stanzaIdAttiva);
                return;
            }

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

                inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
                renderizzaMappaInterattiva(stanzaIdAttiva);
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

            if (dragToken && dragToken.pointerId === e.pointerId) {
                const tok = statoMappa.token.find(t => t.id === dragToken.id);
                if (tok) {
                    aggiornaLayoutViewport(stage);
                    const el = stage.querySelector(`.token-sagoma-mappa[data-id="${tok.id}"]`);
                    const lim = getLimitiPercentualiPixel(el);

                    const dxPct = ((e.clientX - dragToken.startClientX) / camera.scale / layoutMappa.width) * 100;
                    const dyPct = ((e.clientY - dragToken.startClientY) / camera.scale / layoutMappa.height) * 100;

                    tok.x = Math.max(lim.minX, Math.min(lim.maxX, dragToken.startX + dxPct));
                    tok.y = Math.max(lim.minY, Math.min(lim.maxY, dragToken.startY + dyPct));
                    dragToken.moved = true;

                    if (el) {
                        el.style.left = `${tok.x.toFixed(2)}%`;
                        el.style.top = `${tok.y.toFixed(2)}%`;
                    }
                }
                return;
            }

            if (puntatoriAttivi.size >= 2 && gestoCamera?.mode === "pinch") {
                const [p1, p2] = Array.from(puntatoriAttivi.values());
                const rect = stage.getBoundingClientRect();
                aggiornaLayoutViewport(stage);

                const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
                const midX = (p1.x + p2.x) / 2 - rect.left;
                const midY = (p1.y + p2.y) / 2 - rect.top;

                const nuovoScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, gestoCamera.startScale * (dist / gestoCamera.startDist)));
                camera.scale = nuovoScale;
                camera.tx = midX - layoutMappa.left - gestoCamera.worldX * nuovoScale;
                camera.ty = midY - layoutMappa.top - gestoCamera.worldY * nuovoScale;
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

            if (dragToken && dragToken.pointerId === e.pointerId) {
                const wasMoved = dragToken.moved;
                const draggedId = dragToken.id;
                dragToken = null;
                stage.releasePointerCapture?.(e.pointerId);
                if (wasMoved) {
                    inviaStatoMappaLiveSuFirebase(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
                }
                const el = stage.querySelector(`.token-sagoma-mappa[data-id="${draggedId}"]`);
                if (el) {
                    el.style.cursor = "grab";
                    const badge = el.querySelector(".etichetta-token-sagoma");
                    if (badge && !el.matches(":hover")) {
                        badge.textContent = badge.dataset.iniziale || "?";
                    }
                }
                applicaCamera();
                return;
            }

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
                    pianificaSyncDisegno(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
                    renderizzaMappaInterattiva(stanzaIdAttiva);
                }
                trattoCorrente = [];
            }
        };

        stage.addEventListener("pointerup", rilasciaPuntatore);
        stage.addEventListener("pointercancel", rilasciaPuntatore);
    }

    caricaStatoMappaAttiva(stanzaIdAttiva);
    aggiornaIntestazioneMappa();
    renderizzaPannelloMappe(stanzaIdAttiva);
    modalMappa.style.display = "flex";
    renderizzaMappaInterattiva(stanzaIdAttiva);
    avviaAscoltoMappaLive(databaseAttivo, stanzaIdAttiva, mappaAttivaId);
}
