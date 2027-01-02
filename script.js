import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getDatabase, ref, set, get, onValue, update, child } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
import { apriSchermataRegole } from './rules.js';
import { apriSchermataAbilita } from './abilities.js';
import { apriSchermataEnciclopedia } from './encyclopedia.js';
import { apriSchermataBestiario } from './bestiario.js';
import { apriSchermataAppunti, raccogliESalvaAppunti } from './appunti.js';
import { apriSchermataOggettiMaster } from './oggetti-master.js';
import { apriSchermataInventarioEroe } from './inventario-eroe.js';
import { apriSchermataSchedaEroe } from './scheda-eroe.js';
import { apriMappa } from './mappa.js';
import { apriSchermataDadi } from './dadi.js';
import { apriSchermataDiagnostica, importaCampagnaJSON, esportaCampagnaJSON } from './diagnostica.js';

function estraiIdStanzaDaLink(link = window.location.href) {
    try {
        const url = new URL(link);
        const param = url.searchParams.get("stanza");
        if (param) {
            const matchParam = String(param).match(/(\d+)\s*$/);
            if (matchParam) return matchParam[1];
        }
    } catch (_) {}

    const matchFinale = String(link || "").match(/[?&]stanza=(\d+)(?:[&#]|$)|(\d{6,})\s*$/);
    return matchFinale ? (matchFinale[1] || matchFinale[2]) : "";
}

function ottieniIdStanzaAttivo(fallbackStanzaId = "") {
    return (
        fallbackStanzaId ||
        stanzaCampagnaCaricataId ||
        estraiIdStanzaDaLink(window.location.href) ||
        stanzaIdDaUrl ||
        localStorage.getItem('idStanzaPredefinita') ||
        ""
    );
}

function costruisciLinkStanza(stanzaId) {
    return `${window.location.origin}${window.location.pathname}?stanza=${encodeURIComponent(stanzaId)}`;
}

function impostaPulsanteAttivoSidebar(btnAttivo) {
    const toolbar = document.querySelector('#gioco-screen .toolbar-gioco');
    if (!toolbar) return;
    toolbar.querySelectorAll('button').forEach(b => b.classList.remove('is-active'));
    if (btnAttivo) btnAttivo.classList.add('is-active');
}

function applicaLayoutGiocoStabile() {
    const giocoScreen = document.getElementById('gioco-screen');
    const toolbar = document.querySelector('#gioco-screen .toolbar-gioco');
    const workspace = document.getElementById('workspace-schede');

    document.body.classList.add('in-gioco');

    if (giocoScreen) {
        giocoScreen.style.setProperty('display', 'grid', 'important');
        giocoScreen.style.setProperty('grid-template-columns', '240px minmax(0, 1fr)', 'important');
        giocoScreen.style.setProperty('align-items', 'start', 'important');
    }

    if (toolbar) {
        toolbar.style.setProperty('display', 'flex', 'important');
        toolbar.style.setProperty('flex-direction', 'column', 'important');
        toolbar.style.setProperty('position', 'sticky', 'important');
        toolbar.style.setProperty('top', '0', 'important');
        toolbar.style.setProperty('left', '0', 'important');
        toolbar.style.setProperty('transform', 'none', 'important');
        toolbar.style.setProperty('visibility', 'visible', 'important');
        toolbar.style.setProperty('z-index', '30', 'important');
    }

    if (workspace) {
        workspace.style.setProperty('min-width', '0', 'important');
        workspace.style.setProperty('overflow-y', 'auto', 'important');
    }
}

function chiudiPannelloAbilitaFallback() {
    const modal = document.getElementById("modal-abilita");
    if (modal) modal.style.setProperty("display", "none", "important");

    const screen = document.getElementById("abilita-screen");
    if (screen) {
        screen.classList.remove("is-aperto");
        screen.style.setProperty("display", "none", "important");
    }
    document.getElementById("btn-abilita")?.classList.remove("is-active");
}

function assicuraModalAbilitaFallback() {
    let modal = document.getElementById("modal-abilita");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modal-abilita";
        modal.style.cssText = [
            "position:fixed",
            "top:5%",
            "left:16%",
            "width:80%",
            "height:88%",
            "background:linear-gradient(135deg,#1f232b,#171a20)",
            "color:#f5f5f5",
            "padding:20px",
            "border:2px solid #485064",
            "border-radius:12px",
            "box-shadow:0 12px 32px rgba(0,0,0,0.65)",
            "z-index:1100",
            "overflow-y:auto",
            "box-sizing:border-box",
            "display:none"
        ].join(";");

        modal.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid #353b4a;padding-bottom:10px;">
                <h2 style="margin:0;">Abilità</h2>
                <button type="button" id="btnChiudiModalAbilita" style="padding:6px 14px;cursor:pointer;">Chiudi</button>
            </div>
            <div id="modal-abilita-contenuto"></div>
        `;
        document.body.appendChild(modal);

        modal.querySelector("#btnChiudiModalAbilita").addEventListener("click", () => {
            chiudiPannelloAbilitaFallback();
        });
    }
    return modal;
}

function sincronizzaContenutoAbilitaFallback(isMaster) {
    const modal = assicuraModalAbilitaFallback();
    const target = modal.querySelector("#modal-abilita-contenuto");
    const sorgente =
        document.getElementById("lista-abilita-container") ||
        document.getElementById("abilita-screen");

    if (sorgente && sorgente.innerHTML.trim() !== "") {
        target.innerHTML = sorgente.innerHTML;
    } else {
        target.innerHTML = `<p>Scheda Abilità (${isMaster ? "Master" : "Giocatore"}). Se l'elenco non appare, controlla il modulo <code>abilities.js</code> o la risorsa 404 in Network.</p>`;
    }

    modal.style.setProperty("display", "block", "important");
}

function setAbilitaAperta(aperta, isMaster = (mioNome === "Master")) {
    const btn = document.getElementById("btn-abilita");
    if (!aperta) {
        chiudiPannelloAbilitaFallback();
        return;
    }

    applicaLayoutGiocoStabile();

    const screen = document.getElementById("abilita-screen");
    if (screen) {
        const host = screen.parentElement;
        if (host) {
            host.scrollTop = 0;
            host.style.setProperty("overflow-y", "auto", "important");
        }

        screen.classList.add("is-aperto");
        screen.style.setProperty("display", "block", "important");
        screen.style.setProperty("position", "relative", "important");
        screen.style.setProperty("top", "0", "important");
        screen.style.setProperty("margin-top", "0", "important");
        screen.style.setProperty("min-width", "0", "important");
        screen.style.setProperty("max-width", "100%", "important");
        screen.style.setProperty("max-height", "calc(100vh - 48px)", "important");
        screen.style.setProperty("overflow-y", "auto", "important");

        requestAnimationFrame(() => {
            screen.scrollTop = 0;
            screen.scrollIntoView({ block: "start" });
        });
    }

    // Se abilities.js non ha reso visibile alcun pannello, apri il fallback
    setTimeout(() => {
        const visibileScreen = screen && getComputedStyle(screen).display !== "none" && screen.getBoundingClientRect().height > 0;
        const altroVisibile = Array.from(document.querySelectorAll('[id*="abilita"]')).some(el => {
            if (el.id === "btn-abilita" || el.id === "modal-abilita") return false;
            const cs = getComputedStyle(el);
            return cs.display !== "none" && el.getBoundingClientRect().height > 40;
        });

        if (!visibileScreen && !altroVisibile) {
            sincronizzaContenutoAbilitaFallback(isMaster);
        }
    }, 50);

    if (btn) btn.classList.add("is-active");
}

function resetStatoLocaleStanza(mostraHome = true) {
    stanzaCampagnaCaricataId = "";
    staCreandoNuovoPGCampagna = false;
    haSceltoPGCampagnaCaricata = false;
    localStorage.removeItem('idStanzaPredefinita');
    nascondiTutteSchermate();
    if (mostraHome) {
        const homeScr = document.getElementById('home-screen');
        if (homeScr) homeScr.style.display = 'block';
    }
}

// Funzione per collegare i pulsanti quando la schermata di gioco è attiva
function inizializzaPulsantiGioco(stanzaIdAttiva = "") {
    const idStanzaCorrente = ottieniIdStanzaAttivo(stanzaIdAttiva);
    applicaLayoutGiocoStabile();

    const btnEnciclopedia = document.getElementById('btn-enciclopedia');
    if (btnEnciclopedia) {
        btnEnciclopedia.onclick = () => {
            setAbilitaAperta(false);
            impostaPulsanteAttivoSidebar(btnEnciclopedia);
            apriSchermataEnciclopedia();
        };
    }

    const btnAbilita = document.getElementById('btn-abilita');
    if (btnAbilita) {
        btnAbilita.onclick = () => {
            const isMaster = (mioNome === "Master");
            impostaPulsanteAttivoSidebar(btnAbilita);
            apriSchermataAbilita(isMaster);
            setAbilitaAperta(true, isMaster);
        };
    }

    const btnRegole = document.getElementById('btn-regole');
    if (btnRegole) {
        btnRegole.onclick = () => {
            setAbilitaAperta(false);
            impostaPulsanteAttivoSidebar(btnRegole);
            apriSchermataRegole();
        };
    }

    const btnBestiario = document.getElementById('btn-bestiario');
    if (btnBestiario) {
        btnBestiario.onclick = () => {
            setAbilitaAperta(false);
            impostaPulsanteAttivoSidebar(btnBestiario);
            apriSchermataBestiario();
        };
    }

    const btnAppunti = document.getElementById('btn-appunti');
    if (btnAppunti) {
        btnAppunti.onclick = () => {
            const isMaster = (mioNome === "Master");
            setAbilitaAperta(false);
            impostaPulsanteAttivoSidebar(btnAppunti);
            apriSchermataAppunti(database, idStanzaCorrente, mioNome, isMaster);
        };
    }

    // --- NUOVO PULSANTE DADI (Accessibile a tutti con sincronizzazione live) ---
    const btnDadi = document.getElementById('btn-dadi');
    if (btnDadi) {
        btnDadi.onclick = () => {
            const idStanzaAttiva = ottieniIdStanzaAttivo(idStanzaCorrente);
            setAbilitaAperta(false);
            impostaPulsanteAttivoSidebar(btnDadi);
            apriSchermataDadi(database, idStanzaAttiva, mioNome);
        };
    }

    // --- PULSANTE MAPPA (Accessibile a PG e Master) ---
    const btnMappa =
        document.getElementById('btn-mappa') ||
        document.getElementById('btnMappa') ||
        document.getElementById('btn-mappa-master') ||
        document.getElementById('btn-apri-mappa') ||
        Array.from(document.querySelectorAll('button')).find(b =>
            b.textContent.trim().toLowerCase().includes('mappa')
        );

    if (btnMappa) {
        btnMappa.style.display = 'inline-block';
        btnMappa.onclick = () => {
            const idStanzaAttiva = ottieniIdStanzaAttivo(idStanzaCorrente);
            setAbilitaAperta(false);
            impostaPulsanteAttivoSidebar(btnMappa);
            apriMappa(database, idStanzaAttiva);
        };
    } else {
        console.warn("Pulsante mappa non trovato nel DOM");
    }

    // --- PULSANTI OGGETTI / INVENTARIO / SCHEDA / DIAGNOSTICA / SALVA CAMPAGNA ---
    const btnOggettiMaster = document.getElementById('btn-oggetti-master');
    const btnDiagnostica = document.getElementById('btn-diagnostica');
    const btnSalvaCampagnaToolbar = document.getElementById('btn-salva-campagna');
    const btnInventarioEroe = document.getElementById('btn-inventario-eroe');
    const btnSchedaEroe = document.getElementById('btn-scheda-eroe');

    if (mioNome === "Master") {
        if (btnOggettiMaster) {
            btnOggettiMaster.style.display = 'inline-block';
            btnOggettiMaster.onclick = () => {
                setAbilitaAperta(false);
                impostaPulsanteAttivoSidebar(btnOggettiMaster);
                apriSchermataOggettiMaster();
            };
        }
        if (btnDiagnostica) {
            btnDiagnostica.style.display = 'inline-block';
            btnDiagnostica.onclick = () => {
                const idStanzaAttiva = ottieniIdStanzaAttivo(idStanzaCorrente);
                setAbilitaAperta(false);
                impostaPulsanteAttivoSidebar(btnDiagnostica);
                apriSchermataDiagnostica(database, idStanzaAttiva);
            };
        }
        if (btnSalvaCampagnaToolbar) {
            btnSalvaCampagnaToolbar.style.display = 'inline-block';
            btnSalvaCampagnaToolbar.onclick = () => {
                const idStanzaAttiva = ottieniIdStanzaAttivo(idStanzaCorrente);
                esportaCampagnaJSON(database, idStanzaAttiva, btnSalvaCampagnaToolbar);
            };
        }
        if (btnInventarioEroe) {
            btnInventarioEroe.style.display = 'none';
        }
        if (btnSchedaEroe) {
            btnSchedaEroe.style.display = 'none';
        }
    } else {
        if (btnOggettiMaster) {
            btnOggettiMaster.style.display = 'none';
        }
        if (btnDiagnostica) {
            btnDiagnostica.style.display = 'none';
        }
        if (btnSalvaCampagnaToolbar) {
            btnSalvaCampagnaToolbar.style.display = 'none';
        }
        if (btnInventarioEroe) {
            btnInventarioEroe.style.display = 'inline-block';
            btnInventarioEroe.onclick = () => {
                setAbilitaAperta(false);
                impostaPulsanteAttivoSidebar(btnInventarioEroe);
                apriSchermataInventarioEroe(mioNome);
            };
        }
        if (btnSchedaEroe) {
            btnSchedaEroe.style.display = 'inline-block';
            btnSchedaEroe.onclick = () => {
                setAbilitaAperta(false);
                impostaPulsanteAttivoSidebar(btnSchedaEroe);
                apriSchermataSchedaEroe(database, idStanzaCorrente, mioNome);
            };
        }
    }
}

const firebaseConfig = {
    apiKey: "AIzaSyAZq5MjHGMUJm6r_zZWvToPl76vbwVVJnU",
    authDomain: "dnd-toolset-ac6d4.firebaseapp.com",
    databaseURL: "https://dnd-toolset-ac6d4-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "dnd-toolset-ac6d4",
    storageBucket: "dnd-toolset-ac6d4.firebasestorage.app",
    messagingSenderId: "647425557017",
    appId: "1:647425557017:web:17b1e903ef0e9e60e3e088",
    measurementId: "G-1F0K331B7Z"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const analytics = getAnalytics(app);

let isListening = false;
let mioNome = localStorage.getItem('mioNomeDnd') || "";
let stanzaCampagnaCaricataId = "";
let staCreandoNuovoPGCampagna = false;
let haSceltoPGCampagnaCaricata = false;
const params = new URLSearchParams(window.location.search);
const stanzaIdDaUrl = params.get('stanza');

function nascondiTutteSchermate() {
    const schermate = ['home-screen', 'creazione-personaggio-screen', 'login-giocatore-screen', 'gioco-screen', 'disclaimer-screen'];
    schermate.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    document.body.classList.remove('in-gioco');
    setAbilitaAperta(false);
}

function mostraSchermataSceltaPGCampagna(dati, stanzaId, linkStanza = "") {
    nascondiTutteSchermate();
    const homeEl = document.getElementById('home-screen');
    if (!homeEl) return;

    homeEl.style.display = 'block';
    stanzaCampagnaCaricataId = stanzaId;
    localStorage.setItem('idStanzaPredefinita', stanzaId);

    const personaggi = (dati && dati.personaggi && typeof dati.personaggi === 'object') ? dati.personaggi : {};
    const vociPG = Object.entries(personaggi).filter(([chiave, pg]) => pg && typeof pg === 'object' && chiave !== "Master");

    const listaHtml = vociPG.length
        ? vociPG.map(([chiave, pg]) => {
            const nomeVisuale = pg.nomePG ? `${pg.nomePG} (${chiave})` : chiave;
            const dettaglio = [pg.razza, pg.classe].filter(Boolean).join(" • ");
            return `
                <li style="margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px; background: #1e1e1e; border: 1px solid #444; border-radius: 6px; padding: 8px 12px;">
                    <div>
                        <b>${nomeVisuale}</b>
                        ${dettaglio ? `<div style="font-size: 12px; color: #bbb;">${dettaglio}</div>` : ""}
                    </div>
                    <button type="button" class="btn-scegli-pg-invito" data-pg-key="${encodeURIComponent(chiave)}" style="background: #ffcc00; color: #1e1e1e; border: none; border-radius: 4px; padding: 6px 12px; font-weight: bold; cursor: pointer;">Scegli PG</button>
                </li>
            `;
        }).join('')
        : `<p style="color: #aaa;">Nessun personaggio salvato in questa campagna.</p>`;

    homeEl.innerHTML = `
        <h1>${dati.nome || "Campagna Caricata"}</h1>
        ${linkStanza ? `<p>Link d'invito: <b>${linkStanza}</b></p>` : ""}
        <h3>Scegli il tuo personaggio:</h3>
        <ul style="list-style: none; padding: 0; max-width: 520px;">${listaHtml}</ul>
        <hr style="border-color: #444; max-width: 520px; margin: 16px 0;">
        <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; max-width: 520px;">
            <input type="text" id="inputNomeNuovoPGInvito" placeholder="Nome nuovo giocatore / PG..." style="flex: 1 1 220px; padding: 8px; border-radius: 4px; border: 1px solid #555; background: #181818; color: #fff;">
            <button type="button" id="btnCreaNuovoPGInvito" style="background: #2ecc71; color: #111; border: none; border-radius: 4px; padding: 8px 14px; font-weight: bold; cursor: pointer;">Crea nuovo PG</button>
        </div>
    `;

    homeEl.querySelectorAll('.btn-scegli-pg-invito').forEach(btn => {
        btn.addEventListener('click', () => {
            const chiavePG = decodeURIComponent(btn.dataset.pgKey || "");
            if (!chiavePG) return;

            mioNome = chiavePG;
            staCreandoNuovoPGCampagna = false;
            haSceltoPGCampagnaCaricata = true;
            localStorage.setItem('mioNomeDnd', mioNome);
            localStorage.setItem('idStanzaPredefinita', stanzaId);

            update(ref(database, `stanze/${stanzaId}/giocatori`), { [mioNome]: "Giocatore" }).then(() => {
                if (dati.stato === 'gioco_attivo') {
                    aggiornaUIStanza(dati, stanzaId, linkStanza);
                } else {
                    nascondiTutteSchermate();
                    homeEl.style.display = 'block';
                    homeEl.innerHTML = `<h2>Personaggio selezionato: ${mioNome}</h2><p>In attesa che il Master avvii la sessione di gioco...</p>`;
                }
            });
        });
    });

    const btnNuovo = document.getElementById('btnCreaNuovoPGInvito');
    if (btnNuovo) {
        btnNuovo.addEventListener('click', () => {
            const inputNome = document.getElementById('inputNomeNuovoPGInvito');
            const nomeNuovo = (inputNome?.value || prompt("Inserisci il nome del nuovo giocatore:") || "").trim();
            if (!nomeNuovo) return alert("Inserisci un nome per creare il nuovo personaggio.");

            mioNome = nomeNuovo;
            staCreandoNuovoPGCampagna = true;
            haSceltoPGCampagnaCaricata = true;
            localStorage.setItem('mioNomeDnd', mioNome);
            localStorage.setItem('idStanzaPredefinita', stanzaId);

            set(ref(database, `stanze/${stanzaId}/inAttesaCreazionePG/${mioNome}`), true);
            update(ref(database, `stanze/${stanzaId}/giocatori`), { [mioNome]: "Giocatore" });

            nascondiTutteSchermate();
            homeEl.style.display = 'block';
            homeEl.innerHTML = `<h2>Richiesta inviata per ${mioNome}</h2><p>In attesa che il Master prema "Avanzare alla creazione PG" per sbloccare la creazione del personaggio...</p>`;
        });
    }
}

// Gestione del pulsante del disclaimer
const btnChiudi = document.getElementById('btnChiudiDisclaimer');
if (btnChiudi) {
    btnChiudi.addEventListener('click', () => {
        nascondiTutteSchermate();

        if (stanzaIdDaUrl) {
            if (!isListening) {
                isListening = true;
                onValue(ref(database, 'stanze/' + stanzaIdDaUrl), (snapshot) => {
                    const val = snapshot.val();
                    if (!val) {
                        resetStatoLocaleStanza(false);
                        const homeScr = document.getElementById('home-screen');
                        if (homeScr) {
                            homeScr.style.display = 'block';
                            homeScr.innerHTML = `<h2>Stanza non trovata</h2><p>La stanza <b>${stanzaIdDaUrl}</b> non esiste o è stata eliminata su Firebase.</p>`;
                        }
                        return;
                    }
                    const linkStanza = costruisciLinkStanza(stanzaIdDaUrl);
                    if (val.campagnaCaricata && mioNome !== "Master" && !haSceltoPGCampagnaCaricata && !staCreandoNuovoPGCampagna) {
                        mostraSchermataSceltaPGCampagna(val, stanzaIdDaUrl, linkStanza);
                        return;
                    }
                    if (val.giocatori && (mioNome === "Master" || haSceltoPGCampagnaCaricata || (mioNome && val.giocatori[mioNome]))) {
                        aggiornaUIStanza(val, stanzaIdDaUrl, linkStanza);
                    } else {
                        nascondiTutteSchermate();
                        const loginScr = document.getElementById('login-giocatore-screen');
                        if (loginScr) {
                            loginScr.style.display = 'block';
                        } else {
                            aggiornaUIStanza(val, stanzaIdDaUrl, linkStanza);
                        }
                    }
                });
            }
        } else {
            resetStatoLocaleStanza(true);
        }
    });
}

if (stanzaIdDaUrl && !isListening) {
    isListening = true;
    onValue(ref(database, 'stanze/' + stanzaIdDaUrl), (snapshot) => {
        const val = snapshot.val();
        if (!val) {
            resetStatoLocaleStanza(false);
            const homeScr = document.getElementById('home-screen');
            if (homeScr) {
                homeScr.style.display = 'block';
                homeScr.innerHTML = `<h2>Stanza non trovata</h2><p>La stanza <b>${stanzaIdDaUrl}</b> non esiste o è stata eliminata su Firebase.</p>`;
            }
            return;
        }
        const linkStanza = costruisciLinkStanza(stanzaIdDaUrl);
        if (val.campagnaCaricata && mioNome !== "Master" && !haSceltoPGCampagnaCaricata && !staCreandoNuovoPGCampagna) {
            mostraSchermataSceltaPGCampagna(val, stanzaIdDaUrl, linkStanza);
            return;
        }
        if (val.giocatori && (mioNome === "Master" || haSceltoPGCampagnaCaricata || (mioNome && val.giocatori[mioNome]))) {
            aggiornaUIStanza(val, stanzaIdDaUrl, linkStanza);
        } else {
            nascondiTutteSchermate();
            const loginScr = document.getElementById('login-giocatore-screen');
            if (loginScr) {
                loginScr.style.display = 'block';
            } else {
                aggiornaUIStanza(val, stanzaIdDaUrl, linkStanza);
            }
        }
    });
}

function aggiornaUIStanza(dati, stanzaId, linkStanza = "") {
    if (!dati || !dati.giocatori) {
        resetStatoLocaleStanza(true);
        return;
    }

    const isMaster = (mioNome === "Master");
    const linkEffettivo = linkStanza || costruisciLinkStanza(stanzaId);
    const isCampagnaCaricata = Boolean(dati.campagnaCaricata);
    const inAttesaCreazione = Boolean(dati.inAttesaCreazionePG && dati.inAttesaCreazionePG[mioNome]);

    if (isCampagnaCaricata && !isMaster && !haSceltoPGCampagnaCaricata && !staCreandoNuovoPGCampagna) {
        mostraSchermataSceltaPGCampagna(dati, stanzaId, linkEffettivo);
        return;
    }

    nascondiTutteSchermate();

    if (dati.stato === 'attesa') {
        if (staCreandoNuovoPGCampagna && !isMaster && !dati.sbloccaCreazionePG && inAttesaCreazione) {
            document.getElementById('home-screen').style.display = 'block';
            document.getElementById('home-screen').innerHTML = `<h2>In attesa del Master...</h2><p>Potrai creare il tuo personaggio solo dopo che il Master avrà premuto "Avanzare alla creazione PG".</p>`;
            return;
        }

        if (staCreandoNuovoPGCampagna && !isMaster && (!isCampagnaCaricata || dati.sbloccaCreazionePG)) {
            document.getElementById('creazione-personaggio-screen').style.display = 'block';
            return;
        }

        document.getElementById('home-screen').style.display = 'block';
        const lista = Object.entries(dati.giocatori).map(([nome, ruolo]) => {
            return `<li>${ruolo === "Master" ? "Master" : nome}</li>`;
        }).join('');

        const avvisoCampagna = isCampagnaCaricata
            ? `<p style="font-size: 13px; color: #ccc; max-width: 560px; margin: 8px auto 14px;">aspetta che i pg selezionino i loro pg e poi premi su avanzare alla creazione per permettere a chi non ha il pg di crearselo e i pg che scelgono di crearlo solo dopo che il master preme avanzare i pg possono creare il loro personaggio</p>`
            : "";

        const btnAvanzare = isMaster ? `<button id="btnAvanzaGioco">AVANZARE ALLA CREAZIONE PG</button>` : "";

        document.getElementById('home-screen').innerHTML = `
            <h1>${dati.nome}</h1>
            ${linkEffettivo ? `<p>Link d'invito: <b>${linkEffettivo}</b></p>` : ""}
            ${avvisoCampagna}
            <h3>Giocatori presenti:</h3>
            <ul>${lista}</ul>
            <p>Stato in attesa dei giocatori...</p>
            ${btnAvanzare}
        `;

        const btnAvanza = document.getElementById('btnAvanzaGioco');
        if (btnAvanza) {
            btnAvanza.addEventListener('click', () => {
                update(ref(database, 'stanze/' + stanzaId), {
                    stato: 'creazione',
                    sbloccaCreazionePG: true
                });
            });
        }
    }
    else if (dati.stato === 'creazione') {
        if (isMaster) {
            document.getElementById('home-screen').style.display = 'block';
            const lista = Object.entries(dati.giocatori).map(([nome, ruolo]) => {
                return `<li>${ruolo === "Master" ? "Master" : nome} - ${dati.personaggi && dati.personaggi[nome] && dati.personaggi[nome].creato ? "✅ PG Creato" : "⏳ In creazione..."}</li>`;
            }).join('');

            document.getElementById('home-screen').innerHTML = `
                <h1>${dati.nome}</h1>
                ${linkEffettivo ? `<p>Link d'invito: <b>${linkEffettivo}</b></p>` : ""}
                <h3>Giocatori e Stato Personaggi:</h3>
                <ul>${lista}</ul>
                <p>Fase di creazione personaggio in corso...</p>
                <button id="btnVaiAlGioco">AVVIA LA SESSIONE DI GIOCO</button>
            `;

            const btnVaiGioco = document.getElementById('btnVaiAlGioco');
            if (btnVaiGioco) {
                btnVaiGioco.addEventListener('click', () => {
                    update(ref(database, 'stanze/' + stanzaId), { stato: 'gioco_attivo' });
                });
            }
        } else {
            const haCreatoPG = dati.personaggi && dati.personaggi[mioNome] && dati.personaggi[mioNome].creato;

            if (haCreatoPG && !staCreandoNuovoPGCampagna) {
                document.getElementById('home-screen').style.display = 'block';
                document.getElementById('home-screen').innerHTML = `<h2>Personaggio salvato!</h2><p>In attesa che il Master avvii la sessione di gioco...</p>`;
            } else if (isCampagnaCaricata && staCreandoNuovoPGCampagna && !dati.sbloccaCreazionePG && inAttesaCreazione) {
                document.getElementById('home-screen').style.display = 'block';
                document.getElementById('home-screen').innerHTML = `<h2>In attesa del Master...</h2><p>Potrai creare il tuo personaggio solo dopo che il Master avrà premuto "Avanzare alla creazione PG".</p>`;
            } else {
                document.getElementById('creazione-personaggio-screen').style.display = 'block';
            }
        }
    }
    else if (dati.stato === 'gioco_attivo') {
        if (staCreandoNuovoPGCampagna && !isMaster) {
            document.getElementById('creazione-personaggio-screen').style.display = 'block';
            return;
        }
        nascondiTutteSchermate();
        const giocoScreen = document.getElementById('gioco-screen');
        if (giocoScreen) {
            applicaLayoutGiocoStabile();
            inizializzaPulsantiGioco(stanzaId);
        }
    }
}

const btnCaricaCampagna = document.getElementById('btnCaricaCampagna');
const inputCaricaCampagna = document.getElementById('inputCaricaCampagna');
if (btnCaricaCampagna && inputCaricaCampagna) {
    btnCaricaCampagna.addEventListener('click', async () => {
        const file = inputCaricaCampagna.files?.[0];
        await importaCampagnaJSON(database, file, async (stanzaId, datiStanza) => {
            mioNome = "Master";
            staCreandoNuovoPGCampagna = false;
            haSceltoPGCampagnaCaricata = true;
            stanzaCampagnaCaricataId = stanzaId;
            localStorage.setItem('mioNomeDnd', mioNome);
            localStorage.setItem('idStanzaPredefinita', stanzaId);

            const giocatoriAggiornati = {
                ...(datiStanza.giocatori && typeof datiStanza.giocatori === 'object' ? datiStanza.giocatori : {}),
                "Master": "Master"
            };
            const statoIniziale = 'attesa';

            await update(ref(database, `stanze/${stanzaId}`), {
                campagnaCaricata: true,
                giocatori: giocatoriAggiornati,
                stato: statoIniziale
            });

            const stanzaRef = ref(database, `stanze/${stanzaId}`);
            const linkStanza = costruisciLinkStanza(stanzaId);
            const datiStanzaMaster = {
                ...datiStanza,
                campagnaCaricata: true,
                giocatori: giocatoriAggiornati,
                stato: statoIniziale
            };

            isListening = true;
            aggiornaUIStanza(datiStanzaMaster, stanzaId, linkStanza);

            onValue(stanzaRef, (snapshot) => {
                const datiAggiornati = snapshot.val();
                if (!datiAggiornati) {
                    resetStatoLocaleStanza(true);
                    return;
                }
                aggiornaUIStanza(datiAggiornati, stanzaId, linkStanza);
            });
        });
    });
}

document.getElementById('btnCreaAvventura').addEventListener('click', () => {
    const nomeAvventura = document.getElementById('nuovaAvventuraNome').value;
    const numGiocatori = document.getElementById('numeroGiocatori').value;
    if (nomeAvventura.trim() === "" || numGiocatori < 2) return alert("Inserisci dati validi!");

    mioNome = "Master";
    staCreandoNuovoPGCampagna = false;
    haSceltoPGCampagnaCaricata = false;
    localStorage.setItem('mioNomeDnd', mioNome);

    const stanzaIdGrezzo = Date.now().toString();
    const idStanzaCorrente = estraiIdStanzaDaLink(`?stanza=${stanzaIdGrezzo}`);
    stanzaCampagnaCaricataId = idStanzaCorrente;
    localStorage.setItem('idStanzaPredefinita', idStanzaCorrente);

    const stanzaRef = ref(database, 'stanze/' + idStanzaCorrente);
    const linkStanza = costruisciLinkStanza(idStanzaCorrente);

    const datiIniziali = {
        nome: nomeAvventura,
        giocatori: { "Master": "Master" },
        stato: 'attesa'
    };

    set(stanzaRef, datiIniziali).then(() => {
        isListening = true;
        aggiornaUIStanza(datiIniziali, idStanzaCorrente, linkStanza);

        onValue(stanzaRef, (snapshot) => {
            const datiAggiornati = snapshot.val();
            if (!datiAggiornati) {
                resetStatoLocaleStanza(true);
                return;
            }
            aggiornaUIStanza(datiAggiornati, idStanzaCorrente, linkStanza);
        });
    });
});

document.getElementById('btnEntraStanza').addEventListener('click', () => {
    mioNome = document.getElementById('inputNomeGiocatore').value;
    if (mioNome.trim() === "") return alert("Inserisci un nome!");

    staCreandoNuovoPGCampagna = false;
    haSceltoPGCampagnaCaricata = true;
    localStorage.setItem('mioNomeDnd', mioNome);

    document.getElementById('login-giocatore-screen').style.display = 'none';
    document.getElementById('home-screen').style.display = 'block';

    update(ref(database, 'stanze/' + stanzaIdDaUrl + '/giocatori'), { [mioNome]: "Giocatore" });

    if (!isListening) {
        isListening = true;
        onValue(ref(database, 'stanze/' + stanzaIdDaUrl), (snapshot) => {
            const val = snapshot.val();
            if (!val) {
                resetStatoLocaleStanza(true);
                return;
            }
            aggiornaUIStanza(val, stanzaIdDaUrl);
        });
    }
});

document.querySelectorAll('#caratteristiche-container .stat').forEach(select => {
    select.addEventListener('change', (e) => {
        const val = e.target.value;
        document.querySelectorAll('#caratteristiche-container .stat').forEach(s => {
            if (s !== e.target && s.value === val && val !== "") {
                alert("Valore già assegnato!");
                e.target.value = "";
            }
        });
    });
});

const TUTTE_LE_ABILITA = [
    "Acrobazia", "Addestramento Animali", "Arcano", "Atletica",
    "Falsificare", "Furtività", "Indagare", "Inganno",
    "Intimidazione", "Intrattenere", "Intuizione", "Medicina",
    "Natura", "Percezione", "Persuasione", "Rapidità di Mano",
    "Religione", "Sopravvivenza", "Storia"
];

const NOMI_CARATTERISTICHE = {
    forza: "Forza",
    costituzione: "Costituzione",
    destrezza: "Destrezza",
    intelligenza: "Intelligenza",
    saggezza: "Saggezza",
    carisma: "Carisma"
};

const TUTTE_LE_CARATTERISTICHE = Object.keys(NOMI_CARATTERISTICHE);

const abilitaClassi = {
    "Artefice": {
        scelte: 2,
        lista: [
            "Arcano", "Storia", "Indagare", "Medicina",
            "Percezione", "Furtività", "Rapidità di Mano"
        ]
    },
    "Barbaro": {
        scelte: 2,
        lista: [
            "Addestramento Animali", "Atletica", "Intimidazione",
            "Natura", "Percezione", "Sopravvivenza"
        ]
    },
    "Bardo": {
        scelte: 3,
        lista: [...TUTTE_LE_ABILITA]
    },
    "Chierico": {
        scelte: 2,
        lista: [
            "Storia", "Intuizione", "Medicina", "Persuasione", "Religione"
        ]
    },
    "Druido": {
        scelte: 2,
        lista: [
            "Arcano", "Addestramento Animali", "Intuizione", "Medicina",
            "Natura", "Percezione", "Religione", "Sopravvivenza"
        ]
    },
    "Evocatore": {
        scelte: 2,
        lista: [
            "Addestramento Animali", "Arcano", "Intimidazione",
            "Intuizione", "Natura", "Percezione", "Sopravvivenza"
        ]
    },
    "Guerriero": {
        scelte: 2,
        lista: [
            "Acrobazia", "Addestramento Animali", "Atletica", "Intimidazione",
            "Intuizione", "Percezione", "Sopravvivenza", "Storia"
        ]
    },
    "Ladro": {
        scelte: 4,
        lista: [
            "Acrobazia", "Atletica", "Furtività", "Indagare",
            "Intrattenere", "Intuizione", "Percezione", "Persuasione",
            "Rapidità di Mano", "Inganno", "Falsificare"
        ]
    },
    "Mago": {
        scelte: 2,
        lista: [
            "Arcano", "Storia", "Indagare", "Intuizione", "Medicina", "Religione"
        ]
    },
    "Monaco": {
        scelte: 2,
        lista: [
            "Acrobazia", "Atletica", "Furtività", "Intimidazione",
            "Intuizione", "Religione", "Storia"
        ]
    },
    "Oracolo": {
        scelte: 2,
        lista: [
            "Religione", "Arcano", "Intuizione",
            "Persuasione", "Storia", "Percezione"
        ]
    },
    "Paladino": {
        scelte: 2,
        lista: [
            "Atletica", "Intimidazione", "Intuizione",
            "Medicina", "Religione", "Persuasione"
        ]
    },
    "Ranger": {
        scelte: 3,
        lista: [
            "Addestramento Animali", "Atletica", "Furtività", "Indagare",
            "Intuizione", "Natura", "Percezione", "Sopravvivenza"
        ]
    },
    "Stregone": {
        scelte: 2,
        lista: [
            "Arcano", "Inganno", "Intimidazione",
            "Intuizione", "Persuasione", "Religione"
        ]
    },
    "Warlock": {
        scelte: 2,
        lista: [
            "Arcano", "Storia", "Indagare", "Intimidazione",
            "Natura", "Religione", "Inganno"
        ]
    }
};

const abilitaRazze = {
    "Umano": {
        scelte: 1,
        lista: [...TUTTE_LE_ABILITA]
    },
    "Elfo": {
        fisse: ["Percezione"]
    },
    "Mezzelfo": {
        scelte: 2,
        lista: [...TUTTE_LE_ABILITA]
    },
    "Mezzorco": {
        fisse: ["Intimidazione"]
    }
};

const regoleBoostRazze = {
    "Umano": {
        varianti: {
            "Umano Standard": {
                fissi: { forza: 1, costituzione: 1, destrezza: 1, intelligenza: 1, saggezza: 1, carisma: 1 },
                scelte: []
            },
            "Umano Variante": {
                fissi: {},
                scelte: [
                    { id: "var_1", valore: 1, etichetta: "Primo +1", consentite: TUTTE_LE_CARATTERISTICHE },
                    { id: "var_2", valore: 1, etichetta: "Secondo +1", consentite: TUTTE_LE_CARATTERISTICHE }
                ]
            }
        }
    },
    "Elfo": {
        fissi: { destrezza: 2 },
        varianti: {
            "Elfo Alto": { fissi: { intelligenza: 1 }, scelte: [] },
            "Elfo dei Boschi": { fissi: { saggezza: 1 }, scelte: [] },
            "Elfo Scuro": { fissi: { carisma: 1 }, scelte: [] }
        }
    },
    "Nano": {
        fissi: { costituzione: 2 },
        varianti: {
            "Nano delle Colline": { fissi: { saggezza: 1 }, scelte: [] },
            "Nano delle Montagne": { fissi: { forza: 1 }, scelte: [] }
        }
    },
    "Halfling": {
        fissi: { destrezza: 2 },
        varianti: {
            "Halfling Piedelesto": { fissi: { carisma: 1 }, scelte: [] },
            "Halfling Cuorforte": { fissi: { costituzione: 1 }, scelte: [] }
        }
    },
    "Gnomo": {
        fissi: { intelligenza: 2 },
        varianti: {
            "Gnomo delle Foreste": { fissi: { destrezza: 1 }, scelte: [] },
            "Gnomo delle Rocce": { fissi: { costituzione: 1 }, scelte: [] }
        }
    },
    "Mezzelfo": {
        fissi: { carisma: 2 },
        varianti: {
            "Mezzelfo Standard": {
                fissi: {},
                scelte: [
                    { id: "mez_1", valore: 1, etichetta: "Primo +1", consentite: ["forza", "costituzione", "destrezza", "intelligenza", "saggezza"] },
                    { id: "mez_2", valore: 1, etichetta: "Secondo +1", consentite: ["forza", "costituzione", "destrezza", "intelligenza", "saggezza"] }
                ]
            }
        }
    },
    "Mezzorco": {
        fissi: { forza: 2, costituzione: 1 },
        varianti: {
            "Mezzorco Standard": { fissi: {}, scelte: [] }
        }
    },
    "Tiefling": {
        varianti: {
            "Tiefling Standard (Asmodeus)": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] },
            "Baalzebul": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] },
            "Dispater": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] },
            "Fierna": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] },
            "Glasya": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] },
            "Levistus": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] },
            "Mammon": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] },
            "Mephistopheles": { fissi: { carisma: 2, intelligenza: 1 }, scelte: [] }
        }
    },
    "Dragonide": {
        fissi: {},
        varianteDefault: {
            fissi: {},
            scelte: [
                { id: "drag_2", valore: 2, etichetta: "Boost +2 (o primo +1)", consentite: TUTTE_LE_CARATTERISTICHE },
                { id: "drag_1", valore: 1, etichetta: "Boost +1 (o secondo +1)", consentite: TUTTE_LE_CARATTERISTICHE }
            ]
        }
    },
    "Orco": {
        fissi: {},
        varianti: {
            "Orco Standard": {
                fissi: {},
                scelte: [
                    { id: "orco_2", valore: 2, etichetta: "Boost +2 (o primo +1)", consentite: TUTTE_LE_CARATTERISTICHE },
                    { id: "orco_1", valore: 1, etichetta: "Boost +1 (o secondo +1)", consentite: TUTTE_LE_CARATTERISTICHE }
                ]
            }
        }
    }
};

function ottieniRegolaBoostAttuale(razza, variante) {
    const cfg = regoleBoostRazze[razza];
    if (!cfg) return { fissi: {}, scelte: [] };

    const varCfg = (variante && cfg.varianti && cfg.varianti[variante])
        ? cfg.varianti[variante]
        : (cfg.varianteDefault || { fissi: {}, scelte: [] });

    const fissi = { ...(cfg.fissi || {}), ...(varCfg.fissi || {}) };
    const scelte = Array.isArray(varCfg.scelte) ? varCfg.scelte : [];
    return { fissi, scelte };
}

function leggiBoostSceltiDallaUI() {
    const scelti = {};
    document.querySelectorAll('.select-boost-razza').forEach(sel => {
        if (sel.value) {
            scelti[sel.dataset.boostId] = {
                caratteristica: sel.value,
                valore: Number(sel.dataset.boostValore)
            };
        }
    });
    return scelti;
}

function aggiornaControlliBoostRazza() {
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const varianteSelezionata = document.getElementById('varianteRazzaPG').value;
    const container = document.getElementById('boostRazzaContainer');
    if (!container) return;

    const { scelte } = ottieniRegolaBoostAttuale(razzaSelezionata, varianteSelezionata);

    if (!razzaSelezionata || scelte.length === 0) {
        container.style.display = 'none';
        container.innerHTML = "";
        aggiornaBonusCaratteristicheUI();
        return;
    }

    let html = `<h4>Scegli dove assegnare i boost della razza/variante</h4><div style="display: flex; flex-wrap: wrap; gap: 12px;">`;
    scelte.forEach(item => {
        const opzioni = item.consentite
            .map(stat => `<option value="${stat}">${NOMI_CARATTERISTICHE[stat]}</option>`)
            .join("");
        html += `
            <div>
                <label>${item.etichetta} (+${item.valore}):
                    <select class="select-boost-razza" data-boost-id="${item.id}" data-boost-valore="${item.valore}">
                        <option value="">-</option>
                        ${opzioni}
                    </select>
                </label>
            </div>
        `;
    });
    html += `</div>`;

    container.innerHTML = html;
    container.style.display = 'block';

    container.querySelectorAll('.select-boost-razza').forEach(sel => {
        sel.addEventListener('change', (e) => {
            const scelta = e.target.value;
            if (scelta) {
                const giaUsata = Array.from(container.querySelectorAll('.select-boost-razza'))
                    .some(altro => altro !== e.target && altro.value === scelta);
                if (giaUsata) {
                    alert("Hai già assegnato un boost a questa caratteristica!");
                    e.target.value = "";
                }
            }
            aggiornaBonusCaratteristicheUI();
        });
    });

    aggiornaBonusCaratteristicheUI();
}

function calcolaBonusCaratteristiche(razza, variante) {
    const totale = {};
    const { fissi } = ottieniRegolaBoostAttuale(razza, variante);

    Object.entries(fissi).forEach(([stat, val]) => {
        totale[stat] = (totale[stat] || 0) + Number(val);
    });

    const scelti = leggiBoostSceltiDallaUI();
    Object.values(scelti).forEach(({ caratteristica, valore }) => {
        if (caratteristica) {
            totale[caratteristica] = (totale[caratteristica] || 0) + Number(valore);
        }
    });

    return totale;
}

function aggiornaBonusCaratteristicheUI() {
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const varianteSelezionata = document.getElementById('varianteRazzaPG').value;
    const bonusCalcolati = calcolaBonusCaratteristiche(razzaSelezionata, varianteSelezionata);

    document.querySelectorAll('.bonus-caratteristica').forEach(span => {
        const stat = span.dataset.bonusFor;
        const val = bonusCalcolati[stat];
        if (typeof val === "number" && val !== 0) {
            span.textContent = `(${val > 0 ? "+" + val : val})`;
        } else {
            span.textContent = "";
        }
    });
}

const variantiRazze = {
    "Umano": {
        "Umano Standard": "<h4>Umano Standard</h4><p><b>Aumento Caratteristiche:</b> +1 a tutte e sei le caratteristiche.</p><p><b>Abilità:</b> 1 abilità a scelta dalla lista generale.</p><p><b>Linguaggi:</b> Comune e 1 linguaggio a scelta.</p>",
        "Umano Variante": "<h4>Umano Variante</h4><p><b>Aumento Caratteristiche:</b> +1 a due caratteristiche differenti a scelta.</p><p><b>Abilità:</b> 1 abilità a scelta dalla lista di classe.</p><p><b>Talento:</b> 1 Talento a tua scelta.</p><p><b>Linguaggi:</b> Comune e 1 linguaggio a scelta.</p>"
    },
    "Elfo": {
        "Elfo Alto": "<h4>Elfo Alto</h4><p><b>Aumento Caratteristica:</b> +1 Intelligenza.</p><p><b>Trucchetto:</b> 1 trucchetto da Mago (Intelligenza).</p><p><b>Linguaggio Extra:</b> 1 linguaggio a scelta.</p><p><b>Armi Elfiche:</b> Spada lunga, spada corta, arco corto, arco lungo.</p>",
        "Elfo dei Boschi": "<h4>Elfo dei Boschi</h4><p><b>Aumento Caratteristica:</b> +1 Saggezza.</p><p><b>Velocità:</b> 10,5 metri.</p><p><b>Mascherarsi tra i Fogliami:</b> Puoi tentare di nasconderti anche quando sei solo debolmente oscurato da fenomeni naturali.</p><p><b>Armi Elfiche:</b> Spada lunga, spada corta, arco corto, arco lungo.</p>",
        "Elfo Scuro": "<h4>Elfo Scuro</h4><p><b>Aumento Caratteristica:</b> +1 Carisma.</p><p><b>Scurovisione Superiore:</b> 36 metri.</p><p><b>Sensibilità alla Luce del Sole:</b> Svantaggio ai tiri per colpire e alle prove di Percezione basate sulla vista alla luce del sole diretta.</p><p><b>Magia dei Drow:</b> Luce Danzante; al 3° livello Fuoco Faerie 1/riposo lungo; al 5° livello Oscurità 1/riposo lungo (Carisma).</p><p><b>Armi Drow:</b> Stocco, spada corta, balestre a mano.</p>"
    },
    "Nano": {
        "Nano delle Colline": "<h4>Nano delle Colline</h4><p><b>Aumento Caratteristica:</b> +1 Saggezza.</p><p><b>Tenacia Nana:</b> +1 PF massimi, e +1 ogni volta che sali di livello.</p>",
        "Nano delle Montagne": "<h4>Nano delle Montagne</h4><p><b>Aumento Caratteristica:</b> +1 Forza.</p><p><b>Armature Nane:</b> Competenza nelle armature leggere e medie.</p>"
    },
    "Halfling": {
        "Halfling Piedelesto": "<h4>Halfling Piedelesto</h4><p><b>Aumento Caratteristica:</b> +1 Carisma.</p><p><b>Furtività Naturale:</b> Puoi tentare di nasconderti anche celato solo da una creatura di almeno una taglia più grande di te.</p>",
        "Halfling Cuorforte": "<h4>Halfling Cuorforte</h4><p><b>Aumento Caratteristica:</b> +1 Costituzione.</p><p><b>Resilienza dei Cuorforte:</b> Vantaggio ai TS contro i veleni e Resistenza ai danni da veleno.</p>"
    },
    "Gnomo": {
        "Gnomo delle Foreste": "<h4>Gnomo delle Foreste</h4><p><b>Aumento Caratteristica:</b> +1 Destrezza.</p><p><b>Illusionista Naturale:</b> Conosci Illusione Minore (Intelligenza).</p><p><b>Parlare con Piccole Bestie:</b> Comunichi idee semplici a piccole bestie tramite suoni e gesti.</p>",
        "Gnomo delle Rocce": "<h4>Gnomo delle Rocce</h4><p><b>Aumento Caratteristica:</b> +1 Costituzione.</p><p><b>Esperto Artigiano:</b> Doppio Bonus di Competenza su Storia legata a oggetti magici, alchemici o tecnologici.</p><p><b>Tinker (Costruttore):</b> Strumenti da costruttore; con 1 ora di lavoro e 10 mo di materiali grezzi, puoi costruire un minuscolo dispositivo meccanico a scelta (durata 24 ore).</p>"
    },
    "Mezzelfo": {
        "Mezzelfo Standard": "<h4>Mezzelfo Standard</h4><p>+2 Carisma e +1 a due caratteristiche diverse a scelta, Scurovisione, Ascendenza Fatata, Versilità nelle Abilità (2 abilità a scelta) e Comune, Elfico + 1 linguaggio extra.</p>"
    },
    "Mezzorco": {
        "Mezzorco Standard": "<h4>Mezzorco Standard</h4><p>+2 Forza, +1 Costituzione, Scurovisione, Minaccioso (Intimidazione), Resilienza Sferzata, Attacchi Selvaggi e Comune, Orco.</p>"
    },
    "Tiefling": {
        "Tiefling Standard (Asmodeus)": "<h4>Tiefling Standard (Asmodeus)</h4><p>+2 Carisma, +1 Intelligenza, Resistenza al Fuoco, Taumaturgia, Eufonia Infernale (3° liv.) e Oscurità (5° liv.).</p>",
        "Baalzebul": "<h4>Stirpe di Baalzebul</h4><p>Variante di stirpe infernale legata a Baalzebul (sostituisce la magia base dell'Eredità Infernale secondo la variante scelta).</p>",
        "Dispater": "<h4>Stirpe di Dispater</h4><p>Variante di stirpe infernale legata a Dispater (sostituisce la magia base dell'Eredità Infernale secondo la variante scelta).</p>",
        "Fierna": "<h4>Stirpe di Fierna</h4><p>Variante di stirpe infernale legata a Fierna (sostituisce la magia base dell'Eredità Infernale secondo la variante scelta).</p>",
        "Glasya": "<h4>Stirpe di Glasya</h4><p>Variante di stirpe infernale legata a Glasya (sostituisce la magia base dell'Eredità Infernale secondo la variante scelta).</p>",
        "Levistus": "<h4>Stirpe di Levistus</h4><p>Variante di stirpe infernale legata a Levistus (sostituisce la magia base dell'Eredità Infernale secondo la variante scelta).</p>",
        "Mammon": "<h4>Stirpe di Mammon</h4><p>Variante di stirpe infernale legata a Mammon (sostituisce la magia base dell'Eredità Infernale secondo la variante scelta).</p>",
        "Mephistopheles": "<h4>Stirpe di Mephistopheles</h4><p>Variante di stirpe infernale legata a Mephistopheles (sostituisce la magia base dell'Eredità Infernale secondo la variante scelta).</p>"
    },
    "Dragonide": {
        "Dragonide Nero": "<h4>Dragonide Nero</h4><p><b>Tipo di Drago:</b> Nero | <b>Danno:</b> Acido | <b>Area:</b> Linea di 1,5 x 9 metri | <b>TS:</b> Destrezza | <b>Resistenza:</b> Acido.</p>",
        "Dragonide Blu": "<h4>Dragonide Blu</h4><p><b>Tipo di Drago:</b> Blu | <b>Danno:</b> Fulmine | <b>Area:</b> Linea di 1,5 x 9 metri | <b>TS:</b> Destrezza | <b>Resistenza:</b> Fulmine.</p>",
        "Dragonide Ottone": "<h4>Dragonide Ottone</h4><p><b>Tipo di Drago:</b> Ottone | <b>Danno:</b> Fuoco | <b>Area:</b> Linea di 1,5 x 9 metri | <b>TS:</b> Destrezza | <b>Resistenza:</b> Fuoco.</p>",
        "Dragonide Bronzo": "<h4>Dragonide Bronzo</h4><p><b>Tipo di Drago:</b> Bronzo | <b>Danno:</b> Fulmine | <b>Area:</b> Linea di 1,5 x 9 metri | <b>TS:</b> Destrezza | <b>Resistenza:</b> Fulmine.</p>",
        "Dragonide Rame": "<h4>Dragonide Rame</h4><p><b>Tipo di Drago:</b> Rame | <b>Danno:</b> Acido | <b>Area:</b> Linea di 1,5 x 9 metri | <b>TS:</b> Destrezza | <b>Resistenza:</b> Acido.</p>",
        "Dragonide Oro": "<h4>Dragonide Oro</h4><p><b>Tipo di Drago:</b> Oro | <b>Danno:</b> Fuoco | <b>Area:</b> Cono di 4,5 metri | <b>TS:</b> Destrezza | <b>Resistenza:</b> Fuoco.</p>",
        "Dragonide Verde": "<h4>Dragonide Verde</h4><p><b>Tipo di Drago:</b> Verde | <b>Danno:</b> Veleno | <b>Area:</b> Cono di 4,5 metri | <b>TS:</b> Costituzione | <b>Resistenza:</b> Veleno.</p>",
        "Dragonide Rosso": "<h4>Dragonide Rosso</h4><p><b>Tipo di Drago:</b> Rosso | <b>Danno:</b> Fuoco | <b>Area:</b> Cono di 4,5 metri | <b>TS:</b> Destrezza | <b>Resistenza:</b> Fuoco.</p>",
        "Dragonide Argento": "<h4>Dragonide Argento</h4><p><b>Tipo di Drago:</b> Argento | <b>Danno:</b> Freddo | <b>Area:</b> Cono di 4,5 metri | <b>TS:</b> Costituzione | <b>Resistenza:</b> Freddo.</p>",
        "Dragonide Bianco": "<h4>Dragonide Bianco</h4><p><b>Tipo di Drago:</b> Bianco | <b>Danno:</b> Freddo | <b>Area:</b> Cono di 4,5 metri | <b>TS:</b> Costituzione | <b>Resistenza:</b> Freddo.</p>"
    },
    "Orco": {
        "Orco Standard": "<h4>Orco Standard</h4><p>+2/+1 oppure +1/+1/+1 a scelta (tradizionalmente Forza e Costituzione), Scurovisione, Aggressività, Resistenza Implacabile e Comune, Orco.</p>"
    }
};

const descrizioniClassi = {
    "Artefice": `
        <h4>Artefice</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da artefice dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Costituzione e Intelligenza</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcano, Storia, Indagare, Medicina, Percezione, Furtività e Rapidità di Mano</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi; armi semplici</p>
        <p><b>Strumenti:</b> Strumenti da ladro, strumenti da artista o un set di strumenti da artigiano a scelta, più uno strumento da artigiano aggiuntivo</p>
    `,
    "Barbaro": `
        <h4>Barbaro</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 12 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +7 per ogni livello da barbaro dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Costituzione</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Addestramento Animali, Atletica, Intimidazione, Natura, Percezione e Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi; armi semplici e armi da guerra</p>
    `,
    "Bardo": `
        <h4>Bardo</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da bardo dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Destrezza e Carisma</p>
        <p><b>3 Competenze nelle Abilità tra:</b> ${TUTTE_LE_ABILITA.join(", ")}</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici, balestre a mano, spade corte, spade lunghe e stocchi</p>
        <p><b>Strumenti:</b> Tre strumenti musicali a tua scelta</p>
    `,
    "Chierico": `
        <h4>Chierico</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da chierico dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Storia, Intuizione, Medicina, Persuasione e Religione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi e armi semplici (alcuni Domini Divini sbloccano la competenza nelle armature pesanti e armi da guerra)</p>
    `,
    "Druido": `
        <h4>Druido</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da druido dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Intelligenza e Saggezza</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Addestramento Animali, Intuizione, Medicina, Natura, Percezione, Religione, Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi (i druidi non indossano armature o scudi fatti di metallo); bastoni ferrati, pugnali, dardi, giavellotti, lance, mazze, falcetti, fionde, cimitarre</p>
        <p><b>Strumenti:</b> Borsa da Erborista</p>
        <p><b>Linguaggi:</b> Druidico (linguaggio segreto dei druidi)</p>
    `,
    "Evocatore": `
        <h4>Evocatore</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Costituzione</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Addestramento Animali, Arcana, Intimidire, Intuizione, Natura, Percezione e Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici</p>
        <p><b>Privilegio di Classe:</b> L'evocatore può soggiogare delle creature per rievocarle in seguito; più il nemico è ferito più è facile il soggiogamento, ma è impossibile soggiogare persone anche se nemiche. Si possono usare un massimo di 3 soggiogamenti riusciti ogni giorno e si resettano ogni riposo lungo fino ad un massimo di 9 creature soggiogate. Una creatura soggiogata può sempre essere liberata in ogni momento anche in battaglia ma a discapito di un'azione bonus. Quando si evoca una creatura soggiogata si tira un d10 e il risultato equivale ai punti ferita aggiuntivi temporanei dati all'evocatore e dal momento che i pf aggiuntivi scendono a 0 la creatura viene dichiarata morta e non può più essere evocata fino al prossimo riposo lungo, ma se l'evocatore possiede 2 o più creature uguali (2 lupi, 2 scheletri, ecc.) può evocarle simultaneamente aggiungendo un d10 per i pf per ogni creatura evocata.</p>
    `,
    "Guerriero": `
        <h4>Guerriero</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 10 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +6 per ogni livello da guerriero dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Costituzione</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Acrobazia, Addestramento Animali, Atletica, Intimidire, Intuizione, Percezione, Sopravvivenza, Storia</p>
        <p><b>Competenze nelle Armi e Armature:</b> Tutte le armature (leggere, medie, pesanti), scudi; tutte le armi semplici e da guerra</p>
    `,
    "Ladro": `
        <h4>Ladro</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da ladro dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Destrezza e Intelligenza</p>
        <p><b>4 Competenze nelle Abilità tra:</b> Acrobazia, Atletica, Furtività, Indagare, Intrattenere, Intuizione, Percezione, Persuasione, Rapidità di Mano, Raggirare e Falsificare</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici, balestre a mano, spade corte, spade lunghe e stocchi</p>
        <p><b>Strumenti:</b> Strumenti da scasso</p>
        <p><b>Tiri Salvezza / Abilità - Competenza ed Esperienza:</b> Inizia con il Gergo dei Ladri (un linguaggio segreto)</p>
    `,
    "Mago": `
        <h4>Mago</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 6 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +4 per ogni livello da mago dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Intelligenza e Saggezza</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Storia, Indagare, Intuizione, Medicina e Religione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Nessuna armatura; pugnali, dardi, fionde, bastoni ferrati e balestre leggere</p>
    `,
    "Monaco": `
        <h4>Monaco</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da monaco dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Destrezza</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Acrobazia, Atletica, Furtività, Intimidire, Intuizione, Religione, Storia</p>
        <p><b>Competenze nelle Armi e Armature:</b> Nessuna armatura, nessun scudo; armi semplici e spade corte</p>
        <p><b>Strumenti:</b> Un tipo di strumenti da artigiano o uno strumento musicale a tua scelta</p>
    `,
    "Oracolo": `
        <h4>Oracolo</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + Modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per livello da Oracolo dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza, Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Religione, Arcano, Intuizione, Persuasione, Storia, Percezione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature Leggere, Armature Medie; Armi Semplici</p>
        <p><b>Strumenti:</b> 1 strumento da artigiano a scelta o Kit da Erboristeria</p>
        <p><b>Eredità Divina:</b> L'oracolo possiede il potere degli dei ovvero tramite un contratto stipulato con una divinità, può invocarla usando l'abilità "eredità divina" e dal momento che l'oracolo invoca una divinità diventa in grado di usare la tecnica riportata nella scheda enciclopedia della suddetta divinità.</p>
    `,
    "Paladino": `
        <h4>Paladino</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 10 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +6 per ogni livello da paladino dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Atletica, Intimidazione, Intuizione, Medicina, Religione e Persuasione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Tutte le armature (leggere, medie, pesanti), scudi; armi semplici e armi da guerra</p>
    `,
    "Ranger": `
        <h4>Ranger</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 10 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +6 per ogni livello da ranger dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Destrezza</p>
        <p><b>3 Competenze nelle Abilità tra:</b> Addestramento Animali, Atletica, Furtività, Indagare, Intuizione, Natura, Percezione, Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi; armi semplici e armi da guerra</p>
    `,
    "Stregone": `
        <h4>Stregone</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 6 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +4 per ogni livello da stregone dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Costituzione e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Inganno, Intimidazione, Intuizione, Persuasione e Religione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Nessuna armatura; dardi, pugnali, fionde, bastoni ferrati e balestre leggere</p>
    `,
    "Warlock": `
        <h4>Warlock</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da warlock dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Storia, Indagare, Intimidazione, Natura, Religione e Inganno</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici</p>
    `
};

const descrizioniRazze = {
    "Umano": `
        <h4>Umano</h4>
        <p>L'Umano è la razza più versatile di D&D, priva di punti di forza specializzati ma capace di adattarsi a qualsiasi ruolo grazie alla spinta sui punteggi di caratteristica o ai talenti. Esistono due opzioni ufficiali tra cui scegliere:</p>
        <p><b>Opzione A: Umano Standard</b></p>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +1 a tutte e sei le caratteristiche (Forza, Destrezza, Costituzione, Intelligenza, Saggezza, Carisma). È eccellente per classi che dipendono da molte caratteristiche (come il Monaco o il Paladino).</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e un altro linguaggio a tua scelta.</p>
        <p><b>Abilità:</b> Ottieni la competenza in 1 abilità a tua scelta tra quelle disponibili nella lista generale del gioco.</p>
        <p><b>Opzione B: Umano Variante</b></p>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +1 a due punteggi di caratteristica a tua scelta (differenti tra loro).</p>
        <p><b>Abilità:</b> Ottieni la competenza in 1 abilità a tua scelta tra quelle della lista di classe.</p>
        <p><b>Talento:</b> Ottieni 1 Talento a tua scelta (sbloccando potenziali build uniche fin dal 1° livello, come Maestro delle Armi Aggiuntive, Allerta o Iniziato alla Magia).</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e un altro linguaggio a tua scelta.</p>
    `,
    "Elfo": `
        <h4>Elfo</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Destrezza.</p>
        <p><b>Età:</b> Raggiungono l'età adulta intorno ai 100 anni e possono vivere fino a circa 750 anni.</p>
        <p><b>Taglia:</b> Media. La tua altezza varia da circa 1,50 a oltre 1,80 metri.</p>
        <p><b>Velocità:</b> 9 metri per turno.</p>
        <p><b>Scurovisione:</b> Grazie al tuo sangue fatato, godi di una vista superiore al buio e nelle condizioni di luce debole. Puoi vedere fino a 18 metri in luce debole come se fosse luce viva, e nell'oscurità come se fosse luce debole (vedrai in scala di grigi).</p>
        <p><b>Ascoltare i Sogni / Trance:</b> Gli elfi non hanno bisogno di dormire. Meditano profondamente per 4 ore al giorno (questo stato è chiamato Trance). Durante la trance compi sogni che sono esercizi mentali diventati riflessi nel corso degli anni; così facendo, ottieni lo stesso beneficio che un umano ottiene da 8 ore di sonno.</p>
        <p><b>Sensibilizzazione Fatata:</b> Hai Vantaggio ai Tiri Salvezza per non essere Affascinato, e la magia non può metterti a dormire.</p>
        <p><b>Tratti Razziali (Keen Senses):</b> Ottieni la competenza nell'abilità Percezione.</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e il Silvano.</p>
        <p><b>A partire dal 1° livello, puoi scegliere una delle seguenti Sottoclassi (stirpi elfiche), ognuna con tratti unici:</b></p>
        <p><b>A. Elfo Alto:</b> +1 a Intelligenza. Trucchetto: conosci 1 trucchetto a tua scelta tratto dalla lista degli incantesimi da Mago (Intelligenza è la caratteristica da incantatore). Linguaggio Extra: un linguaggio extra a tua scelta. Addestramento alle Armi Elfiche: competenza con spada lunga, spada corta, arco corto e arco lungo.</p>
        <p><b>B. Elfo dei Boschi:</b> +1 a Saggezza. Velocità dell'Elfo dei Boschi: la tua velocità di movimento di base sale a 10,5 metri. Mascherarsi tra i Fogliami: puoi tentare di nasconderti anche quando sei solo debolmente oscurato da fenomeni naturali come fogliame, pioggia battente, neve, nebbia o altro fogliame naturale. Addestramento alle Armi Elfiche: competenza con spada lunga, spada corta, arco corto e arco lungo.</p>
        <p><b>C. Elfo Scuro:</b> +1 a Carisma. Scurovisione Superiore: gittata di 36 metri (invece di 18). Sensibilità alla Luce del Sole: mentre sei alla luce del sole diretta, hai Svantaggio ai tiri per colpire e alle prove di Saggezza (Percezione) basate sulla vista. Magia dei Drow: conosci il trucchetto Luce Danzante; al 3° livello puoi lanciare Fuoco Faerie 1 volta per Riposo Lungo; al 5° livello puoi lanciare Oscurità 1 volta per Riposo Lungo (Carisma è la caratteristica da incantatore). Addestramento alle Armi Drow: competenza con stocco, spada corta e balestre a mano.</p>
    `,
    "Nano": `
        <h4>Nano</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Costituzione.</p>
        <p><b>Età:</b> I nani maturano alla stessa velocità degli umani, ma sono considerati giovani fino all'età di 50 anni. Vivono in media circa 350 anni.</p>
        <p><b>Taglia:</b> Media. La tua altezza varia tra i 1,20 e i 1,50 metri.</p>
        <p><b>Velocità:</b> 7,5 metri per turno (la tua velocità non viene ridotta quando indossi un'armatura pesante).</p>
        <p><b>Scurovisione:</b> Puoi vedere fino a 18 metri in luce debole come se fosse luce viva, e nell'oscurità come se fosse luce debole (in scala di grigi).</p>
        <p><b>Resilienza Nana:</b> Hai Vantaggio ai Tiri Salvezza contro i Veleni e ottieni Resistenza ai danni da veleno (il veleno ti fa la metà del danno).</p>
        <p><b>Addestramento alle Armi Nane:</b> Ottieni la competenza con l'ascia da guerra, l'ascia bipenne, il martello da guerra e il martello pesante.</p>
        <p><b>Competenza negli Strumenti:</b> Ottieni la competenza in un set di strumenti da artigiano a tua scelta tra: strumenti da scultore, rifinitore di gemme o fabbro.</p>
        <p><b>Competenza nella Pietra (Stonecunning):</b> Quando effettui una prova di Intelligenza (Storia) legata all'origine di una lavorazione in pietra, puoi aggiungere al tiro il doppio del tuo Bonus di Competenza.</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e il Nanico.</p>
        <p><b>A partire dal 1° livello, puoi scegliere una delle seguenti Sottoclassi (stirpi nane):</b></p>
        <p><b>A. Nano delle Colline:</b> +1 a Saggezza. Tenacia Nana: i tuoi Punti Ferita massimi aumentano di 1, e aumentano di 1 ogni volta che sali di livello.</p>
        <p><b>B. Nano delle Montagne:</b> +1 a Forza. Addestramento alle Armature Nane: ottieni la competenza nelle armature leggere e medie.</p>
    `,
    "Halfling": `
        <h4>Halfling</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Destrezza.</p>
        <p><b>Età:</b> Gli halfling raggiungono la maturità intorno ai 20 anni e vivono in media fino a circa 150 anni.</p>
        <p><b>Taglia:</b> Piccola (la tua altezza si aggira intorno ai 90 centimetri).</p>
        <p><b>Velocità:</b> 7,5 metri per turno.</p>
        <p><b>Fortunati (Lucky):</b> Quando tiri un 1 con un d20 per un tiro per colpire, una prova di abilità o un tiro salvezza, puoi ritirare il dado, ma devi obbligatoriamente usare il nuovo risultato.</p>
        <p><b>Bravi (Brave):</b> Hai Vantaggio ai Tiri Salvezza contro la condizione di Spaventato.</p>
        <p><b>Agilità da Halfling (Halfling Nimbleness):</b> Puoi muoverti attraverso lo spazio di qualsiasi creatura che sia di una taglia superiore alla tua (quindi Media o superiore).</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e il Halfling.</p>
        <p><b>A partire dal 1° livello, puoi scegliere una delle seguenti Sottoclassi (stirpi halfling):</b></p>
        <p><b>A. Halfling Piedelesto:</b> +1 a Carisma. Furtività Naturale (Naturally Stealthy): puoi tentare di nasconderti anche celato unicamente da una creatura che sia almeno di una taglia più grande di te.</p>
        <p><b>B. Halfling Cuorforte:</b> +1 a Costituzione. Resilienza dei Cuorforte: ottieni Vantaggio ai Tiri Salvezza contro i veleni e Resistenza ai danni da veleno.</p>
    `,
    "Gnomo": `
        <h4>Gnomo</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Intelligenza.</p>
        <p><b>Età:</b> Gli gnomi maturano alla stessa velocità degli umani e possono vivere fino a circa 350-500 anni.</p>
        <p><b>Taglia:</b> Piccola (la tua altezza varia tra i 90 e i 120 centimetri).</p>
        <p><b>Velocità:</b> 7,5 metri per turno.</p>
        <p><b>Scurovisione:</b> Puoi vedere fino a 18 metri in luce debole come se fosse luce viva, e nell'oscurità come se fosse luce debole (in scala di grigi).</p>
        <p><b>Astuzia Gnomica (Gnome Cunning):</b> Hai Vantaggio a tutti i Tiri Salvezza su Intelligenza, Saggezza e Carisma contro la magia.</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e lo Gnomico.</p>
        <p><b>A partire dal 1° livello, puoi scegliere una delle seguenti Sottoclassi (stirpi gnomiche):</b></p>
        <p><b>A. Gnomo delle Foreste:</b> +1 a Destrezza. Illusionista Naturale: conosci il trucchetto Illusione Minore (Minor Illusion), con Intelligenza come caratteristica da incantatore. Parlare con Piccole Bestie: mediante suoni e gesti, puoi comunicare idee semplici a piccole bestie (come scoiattoli, tassi, conigli o uccelli).</p>
        <p><b>B. Gnomo delle Rocce:</b> +1 a Costituzione. Esperto Artigiano (Artificer's Lore): quando effettui una prova di Intelligenza (Storia) legata ad oggetti magici, alchemici o tecnologici, puoi aggiungere al tiro il doppio del tuo Bonus di Competenza. Tinker (Costruttore): ottieni la competenza negli strumenti da artigiano (strumenti da costruttore); con un'ora di lavoro e 10 mo di materiali grezzi, puoi costruire un minuscolo dispositivo meccanico a scelta (es. un giocattolo a carica, un accendino o un carillon), che funziona per 24 ore o finché non lo smonti.</p>
    `,
    "Mezzelfo": `
        <h4>Mezzelfo</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Carisma e +1 a altri due punteggi di caratteristica a tua scelta (diversi tra loro).</p>
        <p><b>Età:</b> I mezzelfi maturano alla stessa velocità degli umani e raggiungono l'età adulta intorno ai 20 anni. Vivono però molto più a lungo, spesso superando i 180 anni.</p>
        <p><b>Taglia:</b> Media. L'altezza è simile a quella degli umani (tra 1,50 e 1,80 metri).</p>
        <p><b>Velocità:</b> 9 metri per turno.</p>
        <p><b>Scurovisione:</b> Grazie al tuo sangue elfico, godi di una vista superiore al buio e nelle condizioni di luce debole (fino a 18 metri in scala di grigi).</p>
        <p><b>Ascendenza Fatata (Fey Ancestry):</b> Hai Vantaggio ai Tiri Salvezza per non essere Affascinato, e la magia non può metterti a dormire.</p>
        <p><b>Versilità nelle Abilità (Skill Versatility):</b> Ottieni la competenza in 2 abilità a tua scelta.</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune, l'Elfico e un linguaggio extra a tua scelta.</p>
    `,
    "Mezzorco": `
        <h4>Mezzorco</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Forza e +1 a Costituzione.</p>
        <p><b>Età:</b> I mezzorchi maturano prima degli umani, raggiungendo l'età adulta intorno ai 14 anni. Invecchiano anche rapidamente, vivendo raramente oltre i 75 anni.</p>
        <p><b>Taglia:</b> Media (di solito più alti e massicci degli umani, tra l'1,80 e i 2,10 metri).</p>
        <p><b>Velocità:</b> 9 metri per turno.</p>
        <p><b>Scurovisione:</b> Puoi vedere fino a 18 metri in luce debole come se fosse luce viva, e nell'oscurità come se fosse luce debole (in scala di grigi).</p>
        <p><b>Minaccioso (Menacing):</b> Ottieni la competenza nell'abilità Intimidazione.</p>
        <p><b>Resilienza Sferzata (Relentless Endurance):</b> Quando vieni ridotto a 0 Punti Ferita ma non vieni ucciso all'istante, puoi scegliere di scendere a 1 Punto Ferita anziché a 0. Puoi usare questa capacità una volta per Riposo Lungo.</p>
        <p><b>Attacchi Selvaggi (Savage Attacks):</b> Quando metti a segno un colpo critico con un attacco con arma da mischia, puoi tirare un dado dei danni extra dell'arma e aggiungerlo ai danni extra del critico (es. con un'ascia che fa 1d12, tiri 3d12 invece di 2d12).</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e l'Orco.</p>
    `,
    "Tiefling": `
        <h4>Tiefling</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Carisma e +1 a Intelligenza (nella versione classica del Manuale del Giocatore).</p>
        <p><b>Età:</b> I tiefling maturano alla stessa velocità degli umani, ma vivono leggermente più a lungo (spesso superano i 100 anni).</p>
        <p><b>Taglia:</b> Media.</p>
        <p><b>Velocità:</b> 9 metri per turno.</p>
        <p><b>Scurovisione:</b> Puoi vedere fino a 18 metri in luce debole come se fosse luce viva, e nell'oscurità come se fosse luce debole (in scala di grigi).</p>
        <p><b>Resistenza Infernale (Hellish Resistance):</b> Ottieni la Resistenza ai danni da fuoco (subisci la metà dei danni da fuoco).</p>
        <p><b>Eredità Infernale (Legacy):</b> Conosci il trucchetto Taumaturgia (Thaumaturgy). Quando raggiungi il 3° livello, puoi lanciare l'incantesimo Eufonia Infernale (Hellish Rebuke) come incantesimo di 2° livello 1 volta per Riposo Lungo. Quando raggiungi il 5° livello, puoi lanciare Oscurità 1 volta per Riposo Lungo. Il Carisma è la tua caratteristica da incantatore per queste magie.</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e l'Infernale.</p>
        <p><b>Varianti di Stirpe Infernale (Opzionali):</b> A seconda del Signore dei Nove Inferi da cui discende la tua linea di sangue, puoi sostituire la magia base dell'Eredità Infernale con una specifica (es. discendenza di Asmodeus, Baalzebul, Dispater, Fierna, Glasya, Levistus, Mammon o Mephistopheles), ottenendo incantesimi differenti legati al controllo, all'illusione o al fuoco.</p>
    `,
    "Dragonide": `
        <h4>Dragonide</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> +2 a Forza e +1 a Carisma (nella versione classica del Manuale del Giocatore, oppure puoi usare la flessibilità moderna di distribuire +2/+1 o +1/+1/+1).</p>
        <p><b>Età:</b> I dragonidi crescono molto rapidamente, raggiungendo la camminata e l'indipendenza a 3 anni, e l'età adulta intorno ai 15 anni. Vivono fino a circa 80 anni.</p>
        <p><b>Taglia:</b> Media (pesanti e muscolosi, spesso alti oltre 1,80 metri).</p>
        <p><b>Velocità:</b> 9 metri per turno.</p>
        <p><b>Ascendenza Draconica (Draconic Ancestry):</b> Scegli un tipo di drago dalla tabella sottostante. La tua arma a soffio e la tua resistenza ai danni dipendono dal drago scelto.</p>
        <p><b>Arma a Soffio (Breath Weapon):</b> Con un'azione, puoi esalare un'abilità elementare. Il tipo di energia dipende dalla tua discendenza. Ogni creatura nell'area dell'esalazione deve effettuare un Tiro Salvezza (di solito su Destrezza o Costituzione, CD = 8 + tuo Modificatore di Costituzione + Bonus di Competenza). Subisce 2d6 danni (il danno sale ai livelli superiori, es. 3d6 al 6°, 4d6 all'11° e 5d6 al 16°) se fallisce, o la metà se lo supera. Usabile 1 volta per Riposo Breve o Lungo.</p>
        <p><b>Resistenza ai Danni:</b> Ottieni la Resistenza al tipo di danno associato alla tua ascendenza draconica.</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e il Draconico.</p>
        <p><b>Tabella dell'Ascendenza Draconica (Opzioni):</b><br>
        - Nero: Acido | Linea di 1,5 x 9 metri (TS Destrezza)<br>
        - Blu: Fulmine | Linea di 1,5 x 9 metri (TS Destrezza)<br>
        - Ottone: Fuoco | Linea di 1,5 x 9 metri (TS Destrezza)<br>
        - Bronzo: Fulmine | Linea di 1,5 x 9 metri (TS Destrezza)<br>
        - Rame: Acido | Linea di 1,5 x 9 metri (TS Destrezza)<br>
        - Oro: Fuoco | Cono di 4,5 metri (TS Destrezza)<br>
        - Verde: Veleno | Cono di 4,5 metri (TS Costituzione)<br>
        - Rosso: Fuoco | Cono di 4,5 metri (TS Destrezza)<br>
        - Argento: Freddo | Cono di 4,5 metri (TS Costituzione)<br>
        - Bianco: Freddo | Cono di 4,5 metri (TS Costituzione)</p>
    `,
    "Orco": `
        <h4>Orco</h4>
        <p><b>Aumento dei Punteggi di Caratteristica:</b> Puoi aumentare un punteggio di +2 e un altro di +1, oppure tre punteggi di +1 a tua scelta (seguendo i canoni di flessibilità moderna). Tradizionalmente sono focalizzati su Forza e Costituzione.</p>
        <p><b>Età:</b> Gli orchi maturano rapidamente, raggiungendo l'età adulta intorno ai 12 anni, e vivono fino a circa 50 anni.</p>
        <p><b>Taglia:</b> Media (forti, massicci e imponenti).</p>
        <p><b>Velocità:</b> 9 metri per turno.</p>
        <p><b>Scurovisione:</b> Puoi vedere fino a 18 metri in luce debole come se fosse luce viva, e nell'oscurità come se fosse luce debole (in scala di grigi).</p>
        <p><b>Aggressività (Adrenaline Rush / Aggressive):</b> Puoi usare un'Azione Bonus per muoverti fino alla tua velocità verso un nemico ostile che puoi vedere. Quando usi questa capacità, guadagni Punti Ferita Temporanei pari al tuo Bonus di Competenza (utilizzabile un numero di volte pari al tuo Bonus di Competenza per Riposo Lungo).</p>
        <p><b>Resistenza Implacabile (Relentless Endurance):</b> Quando vieni ridotto a 0 Punti Ferita ma non vieni ucciso all'istante, puoi scegliere di scendere a 1 Punto Ferita anziché a 0. Puoi usare questa capacità una volta per Riposo Lungo.</p>
        <p><b>Linguaggi:</b> Sai parlare, leggere e scrivere il Comune e l'Orco.</p>
    `
};

function aggiornaTendinaVariantiRazza() {
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const wrapper = document.getElementById('varianteRazzaWrapper');
    const selectVariante = document.getElementById('varianteRazzaPG');
    const boxVariante = document.getElementById('infoVarianteRazzaBox');
    if (!wrapper || !selectVariante) return;

    const variantiDisponibili = variantiRazze[razzaSelezionata];

    if (!razzaSelezionata || !variantiDisponibili) {
        wrapper.style.display = 'none';
        selectVariante.innerHTML = `<option value="">Seleziona variante...</option>`;
        if (boxVariante) {
            boxVariante.style.display = 'none';
            boxVariante.innerHTML = "";
            boxVariante.dataset.varianteAttuale = "";
        }
        aggiornaControlliBoostRazza();
        return;
    }

    let opzioniHtml = `<option value="">Seleziona variante...</option>`;
    Object.keys(variantiDisponibili).forEach(nomeVariante => {
        opzioniHtml += `<option value="${nomeVariante}">${nomeVariante}</option>`;
    });

    selectVariante.innerHTML = opzioniHtml;
    wrapper.style.display = 'block';

    if (boxVariante) {
        boxVariante.style.display = 'none';
        boxVariante.innerHTML = "";
        boxVariante.dataset.varianteAttuale = "";
    }

    aggiornaControlliBoostRazza();
}

function aggiornaBoxVarianteRazza(toggleSeGiaVisibile = false) {
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const varianteSelezionata = document.getElementById('varianteRazzaPG').value;
    const box = document.getElementById('infoVarianteRazzaBox');
    if (!box) return;

    if (!varianteSelezionata || !variantiRazze[razzaSelezionata] || !variantiRazze[razzaSelezionata][varianteSelezionata]) {
        box.innerHTML = "<p>Seleziona prima una variante dalla tendina!</p>";
        box.dataset.varianteAttuale = "";
        if (toggleSeGiaVisibile) {
            box.style.display = box.style.display === 'none' ? 'block' : 'none';
        }
        return;
    }

    const eraGiaMostrataStessaVariante = (box.dataset.varianteAttuale === varianteSelezionata && box.style.display !== 'none');
    const eraGiaVisibile = (box.style.display !== 'none');
    box.innerHTML = variantiRazze[razzaSelezionata][varianteSelezionata];
    box.dataset.varianteAttuale = varianteSelezionata;

    if (toggleSeGiaVisibile) {
        box.style.display = eraGiaMostrataStessaVariante ? 'none' : 'block';
    } else if (eraGiaVisibile) {
        box.style.display = 'block';
    }
}

function aggiornaListaAbilitaScelta() {
    const classeSelezionata = document.getElementById('classePG').value;
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const container = document.getElementById('abilitaSceltaContainer');
    if (!container) return;

    const infoClasse = abilitaClassi[classeSelezionata];
    const infoRazza = abilitaRazze[razzaSelezionata];

    if (!infoClasse && !infoRazza) {
        container.style.display = 'none';
        container.innerHTML = "";
        return;
    }

    let html = `<h4>Abilità selezionabili</h4>`;

    if (infoClasse) {
        html += `<p><b>Da ${classeSelezionata} (scegline ${infoClasse.scelte}):</b></p><div style="display: flex; flex-wrap: wrap; gap: 10px;">`;
        infoClasse.lista.forEach(ab => {
            html += `<label style="cursor: pointer;"><input type="checkbox" class="chk-abilita-classe" value="${ab}"> ${ab}</label>`;
        });
        html += `</div>`;
    }

    if (infoRazza) {
        if (infoRazza.fisse && infoRazza.fisse.length > 0) {
            html += `<p style="margin-top: 10px;"><b>Da ${razzaSelezionata} (automatiche):</b> ${infoRazza.fisse.join(", ")}</p>`;
        }
        if (infoRazza.scelte && infoRazza.scelte > 0 && Array.isArray(infoRazza.lista)) {
            html += `<p style="margin-top: 10px;"><b>Da ${razzaSelezionata} (scegline ${infoRazza.scelte}):</b></p><div style="display: flex; flex-wrap: wrap; gap: 10px;">`;
            infoRazza.lista.forEach(ab => {
                html += `<label style="cursor: pointer;"><input type="checkbox" class="chk-abilita-razza" value="${ab}"> ${ab}</label>`;
            });
            html += `</div>`;
        }
    }

    container.innerHTML = html;
    container.style.display = 'block';

    if (infoClasse) {
        container.querySelectorAll('.chk-abilita-classe').forEach(chk => {
            chk.addEventListener('change', () => {
                const selezionate = container.querySelectorAll('.chk-abilita-classe:checked');
                if (selezionate.length > infoClasse.scelte) {
                    alert(`Puoi selezionare al massimo ${infoClasse.scelte} abilità per la classe ${classeSelezionata}!`);
                    chk.checked = false;
                }
            });
        });
    }

    if (infoRazza && infoRazza.scelte) {
        container.querySelectorAll('.chk-abilita-razza').forEach(chk => {
            chk.addEventListener('change', () => {
                const selezionate = container.querySelectorAll('.chk-abilita-razza:checked');
                if (selezionate.length > infoRazza.scelte) {
                    alert(`Puoi selezionare al massimo ${infoRazza.scelte} abilità per la razza ${razzaSelezionata}!`);
                    chk.checked = false;
                }
            });
        });
    }
}

function aggiornaBoxClasse(toggleSeGiaVisibile = false) {
    const classeSelezionata = document.getElementById('classePG').value;
    const box = document.getElementById('infoClasseBox');
    if (!box) return;

    if (!classeSelezionata) {
        box.innerHTML = "<p>Seleziona prima una classe dalla tendina!</p>";
        box.style.display = 'block';
        return;
    }

    if (descrizioniClassi[classeSelezionata]) {
        const eraGiaMostrataStessaClasse = (box.dataset.classeAttuale === classeSelezionata && box.style.display !== 'none');
        box.innerHTML = descrizioniClassi[classeSelezionata];
        box.dataset.classeAttuale = classeSelezionata;

        if (toggleSeGiaVisibile && eraGiaMostrataStessaClasse) {
            box.style.display = 'none';
        } else {
            box.style.display = 'block';
        }
    } else {
        box.innerHTML = `<p>Specifiche per <b>${classeSelezionata}</b> in arrivo.</p>`;
        box.style.display = 'block';
    }
}

function aggiornaBoxRazza(toggleSeGiaVisibile = false) {
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const box = document.getElementById('infoRazzaBox');
    if (!box) return;

    if (!razzaSelezionata) {
        box.innerHTML = "<p>Seleziona prima una razza dalla tendina!</p>";
        box.dataset.razzaAttuale = "";
        if (toggleSeGiaVisibile) {
            box.style.display = box.style.display === 'none' ? 'block' : 'none';
        }
        return;
    }

    if (descrizioniRazze[razzaSelezionata]) {
        const eraGiaMostrataStessaRazza = (box.dataset.razzaAttuale === razzaSelezionata && box.style.display !== 'none');
        const eraGiaVisibile = (box.style.display !== 'none');
        box.innerHTML = descrizioniRazze[razzaSelezionata];
        box.dataset.razzaAttuale = razzaSelezionata;

        if (toggleSeGiaVisibile) {
            box.style.display = eraGiaMostrataStessaRazza ? 'none' : 'block';
        } else if (eraGiaVisibile) {
            box.style.display = 'block';
        }
    }
}

document.getElementById('classePG').addEventListener('change', () => {
    aggiornaBoxClasse(false);
    aggiornaListaAbilitaScelta();
});

document.getElementById('razzaPG').addEventListener('change', () => {
    aggiornaTendinaVariantiRazza();
    aggiornaBoxRazza(false);
    aggiornaListaAbilitaScelta();
});

document.getElementById('varianteRazzaPG').addEventListener('change', () => {
    aggiornaBoxVarianteRazza(false);
    aggiornaControlliBoostRazza();
});

document.getElementById('btnInfoClasse').addEventListener('click', () => {
    aggiornaBoxClasse(true);
});

document.getElementById('btnInfoRazza').addEventListener('click', () => {
    aggiornaBoxRazza(true);
});

document.getElementById('btnInfoVarianteRazza').addEventListener('click', () => {
    aggiornaBoxVarianteRazza(true);
});

document.getElementById('btnSalvaPG').addEventListener('click', () => {
    const nomePG = document.getElementById('nomePG').value;
    const descrizionePG = document.getElementById('descrizionePG').value;
    const obiettivoPG = document.getElementById('obiettivoPG').value;
    const backstoryPG = document.getElementById('backstoryPG')?.value || "";
    const classePG = document.getElementById('classePG').value;
    const razzaPG = document.getElementById('razzaPG').value;
    const varianteRazzaPG = document.getElementById('varianteRazzaPG').value;

    if (nomePG.trim() === "" || classePG === "" || razzaPG === "") {
        return alert("Inserisci almeno il nome del personaggio, la classe e la razza!");
    }

    const selectStats = document.querySelectorAll('#caratteristiche-container .stat');
    const caratteristiche = {
        forza: selectStats[0].value,
        costituzione: selectStats[1].value,
        destrezza: selectStats[2].value,
        intelligenza: selectStats[3].value,
        saggezza: selectStats[4].value,
        carisma: selectStats[5].value
    };

    const bonusRazzaApplicati = calcolaBonusCaratteristiche(razzaPG, varianteRazzaPG);
    const scelteBoostRazza = leggiBoostSceltiDallaUI();
    const abilitaClasseSelezionate = Array.from(document.querySelectorAll('.chk-abilita-classe:checked')).map(c => c.value);
    const abilitaRazzaSelezionate = Array.from(document.querySelectorAll('.chk-abilita-razza:checked')).map(c => c.value);
    const abilitaRazzaFisse = (abilitaRazze[razzaPG] && abilitaRazze[razzaPG].fisse) ? abilitaRazze[razzaPG].fisse : [];

    const stanzaAttiva = ottieniIdStanzaAttivo(stanzaIdDaUrl);
    const pgRef = ref(database, 'stanze/' + stanzaAttiva + '/personaggi/' + mioNome);

    set(pgRef, {
        nomePG: nomePG,
        descrizione: descrizionePG,
        obiettivo: obiettivoPG,
        backstory: backstoryPG,
        classe: classePG,
        razza: razzaPG,
        varianteRazza: varianteRazzaPG,
        bonusCaratteristicheRazza: bonusRazzaApplicati,
        scelteBoostRazza: scelteBoostRazza,
        abilita: [...new Set([...abilitaRazzaFisse, ...abilitaClasseSelezionate, ...abilitaRazzaSelezionate])],
        statistiche: caratteristiche,
        creato: true
    }).then(() => {
        staCreandoNuovoPGCampagna = false;
        haSceltoPGCampagnaCaricata = true;
        alert("Personaggio salvato con successo!");
        document.getElementById('creazione-personaggio-screen').style.display = 'none';
        document.getElementById('home-screen').style.display = 'block';
        document.getElementById('home-screen').innerHTML = `<h2>Personaggio salvato!</h2><p>In attesa che l'avventura si avvii...</p>`;
    }).catch((error) => {
        alert("Errore durante il salvataggio: " + error.message);
    });
});
