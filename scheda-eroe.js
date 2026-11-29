// scheda-eroe.js - Mostra all'eroe la sua scheda personale completa di caratteristiche, modificatori, PF ed esperienza

import { ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const SOGLIA_XP_LEVEL_UP = 100;

const REGOLE_PF_CLASSI = {
    "Barbaro": { base1: 12, perLivello: 7 },
    "Guerriero": { base1: 10, perLivello: 6 },
    "Paladino": { base1: 10, perLivello: 6 },
    "Ranger": { base1: 10, perLivello: 6 },
    "Bardo": { base1: 8, perLivello: 5 },
    "Chierico": { base1: 8, perLivello: 5 },
    "Druido": { base1: 8, perLivello: 5 },
    "Evocatore": { base1: 8, perLivello: 5 },
    "Ladro": { base1: 8, perLivello: 5 },
    "Monaco": { base1: 8, perLivello: 5 },
    "Oracolo": { base1: 8, perLivello: 5 },
    "Warlock": { base1: 8, perLivello: 5 },
    "Mago": { base1: 6, perLivello: 4 },
    "Stregone": { base1: 6, perLivello: 4 }
};

function calcolaModificatoreNumero(valoreTotale) {
    const num = parseInt(valoreTotale, 10);
    if (isNaN(num)) return 0;
    return Math.floor((num - 10) / 2);
}

function formattaModificatore(valoreTotale) {
    const mod = calcolaModificatoreNumero(valoreTotale);
    return mod >= 0 ? "+" + mod + "m" : mod + "m";
}

function getBonusRazzaCaratteristica(dati, car) {
    if (!dati) return 0;

    if (dati.bonusCaratteristicheRazza && dati.bonusCaratteristicheRazza[car] !== undefined) {
        const val = parseInt(dati.bonusCaratteristicheRazza[car], 10);
        if (!isNaN(val)) return val;
    }

    if (dati.scelteBoostRazza && typeof dati.scelteBoostRazza === "object") {
        let somma = 0;
        Object.values(dati.scelteBoostRazza).forEach(scelta => {
            if (scelta && scelta.caratteristica === car) {
                const val = parseInt(scelta.valore, 10);
                if (!isNaN(val)) somma += val;
            }
        });
        if (somma !== 0) return somma;
    }

    return 0;
}

function getPunteggioTotaleCaratteristica(dati, car) {
    const stats = (dati && dati.statistiche) || {};
    const raw = stats[car];
    if (raw === undefined || raw === "") return null;
    const baseNum = parseInt(raw, 10);
    if (isNaN(baseNum)) return null;
    return baseNum + getBonusRazzaCaratteristica(dati, car);
}

function calcolaPFMassimi(dati, livello) {
    const classe = (dati && dati.classe) || "";
    const regola = REGOLE_PF_CLASSI[classe] || { base1: 8, perLivello: 5 };

    const cosTotale = getPunteggioTotaleCaratteristica(dati, "costituzione");
    const modCos = cosTotale !== null ? calcolaModificatoreNumero(cosTotale) : 0;

    const liv = Math.max(1, parseInt(livello, 10) || 1);
    const bonusCollinaPerLivello = (dati && dati.varianteRazza === "Nano delle Colline") ? 1 : 0;

    // 1° livello: base di classe + modificatore Costituzione (+ eventuale bonus razza per livello)
    const pfLivello1 = Math.max(1, regola.base1 + modCos + bonusCollinaPerLivello);

    // Livelli 2+: incremento fisso di classe per ogni livello aggiuntivo (ignora Costituzione)
    const incrementoPerLivello = Math.max(1, regola.perLivello + bonusCollinaPerLivello);
    const livelliAggiuntivi = Math.max(0, liv - 1);
    const pfExtra = livelliAggiuntivi * incrementoPerLivello;

    return {
        pfMax: pfLivello1 + pfExtra,
        pfLivello1,
        incrementoPerLivello,
        base1: regola.base1,
        perLivello: regola.perLivello,
        modCos
    };
}

function renderizzaContenutoScheda(contenuto, database, stanzaId, mioNome, dati) {
    const nomePG = dati.nomePG || mioNome;
    const classe = dati.classe || "Non specificata";
    const razza = dati.razza || "Non specificata";
    const varianteRazza = dati.varianteRazza ? ` - ${dati.varianteRazza}` : "";
    const descrizione = dati.descrizione || "Nessuna descrizione.";
    const obiettivo = dati.obiettivo || "Nessun obiettivo.";
    const stats = dati.statistiche || {};

    const livelloAttuale = Math.max(1, parseInt(dati.livello, 10) || 1);
    const xpAttuali = Math.max(0, parseInt(dati.xp, 10) || 0);
    const infoPF = calcolaPFMassimi(dati, livelloAttuale);
    const pfMaxCalcolati = infoPF.pfMax;
    const pfAttuali = (dati.pfAttuali !== undefined && dati.pfAttuali !== null)
        ? Math.min(pfMaxCalcolati, Math.max(0, parseInt(dati.pfAttuali, 10) || 0))
        : pfMaxCalcolati;

    const percentualeXP = Math.min(100, Math.round((xpAttuali / SOGLIA_XP_LEVEL_UP) * 100));

    let cardsCaratteristicheHtml = "";
    const listaCaratteristiche = ['forza', 'destrezza', 'costituzione', 'intelligenza', 'saggezza', 'carisma'];
    let trovate = false;

    listaCaratteristiche.forEach(car => {
        const val = stats[car];
        if (val !== undefined && val !== "") {
            trovate = true;
            const valNum = parseInt(val, 10) || 10;
            const bonusRazza = getBonusRazzaCaratteristica(dati, car);
            const totale = valNum + bonusRazza;
            const mod = formattaModificatore(totale);
            const tagRazza = bonusRazza !== 0
                ? ` <span style="color: #66ccff; font-weight: bold;">${bonusRazza > 0 ? "+" + bonusRazza : bonusRazza}r</span>`
                : "";

            cardsCaratteristicheHtml += `<div style="background: #222; padding: 8px 12px; border-radius: 4px; border: 1px solid #555; font-size: 16px;"><b>${car.toUpperCase()}:</b> ${valNum}${tagRazza} <span style="color: #ffcc00;">(${mod})</span></div>`;
        }
    });

    if (!trovate) {
        cardsCaratteristicheHtml += `<span style="color: #888;">Nessuna caratteristica registrata.</span>`;
    }

    contenuto.innerHTML = `
        <div style="background: #2a2a2a; border: 1px solid #444; border-radius: 8px; padding: 20px;">
            <h3 style="color: #ffcc00; margin-top: 0; border-bottom: 1px solid #444; padding-bottom: 8px;">
                ${nomePG} <span style="font-size: 16px; color: #fff; font-weight: normal;">(${mioNome})</span> 
                <span style="font-size: 14px; color: #aaa; font-weight: normal; float: right;">${razza}${varianteRazza} - ${classe}</span>
            </h3>
            <p style="margin: 10px 0;"><b>Descrizione:</b> ${descrizione}</p>
            <p style="margin: 10px 0;"><b>Obiettivo:</b> ${obiettivo}</p>

            <div style="margin-top: 15px; background: #333; padding: 15px; border-radius: 5px; display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between;">
                <div>
                    <h4 style="margin: 0 0 6px 0; color: #ff9900; font-size: 16px;">Punti Vita (Classe: ${classe}):</h4>
                    <div style="font-size: 20px; font-weight: bold; color: #7bed9f;">
                        ${pfAttuali} / ${pfMaxCalcolati} PF <span style="font-size: 13px; color: #ccc; font-weight: normal;">(Livello ${livelloAttuale})</span>
                    </div>
                    <div style="font-size: 12px; color: #bbb; margin-top: 4px;">
                        Base 1° liv: ${infoPF.base1} (${infoPF.modCos >= 0 ? "+" + infoPF.modCos : infoPF.modCos} Cos) &bull; +${infoPF.incrementoPerLivello} PF fissi per livello successivo
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 20px; background: #333; padding: 15px; border-radius: 5px;">
                <h4 style="margin: 0 0 10px 0; color: #ff9900; font-size: 16px;">Caratteristiche e Modificatori:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 15px;">
                    ${cardsCaratteristicheHtml}
                </div>
            </div>

            <div style="margin-top: 20px; background: #333; padding: 15px; border-radius: 5px;">
                <h4 style="margin: 0 0 10px 0; color: #ff9900; font-size: 16px;">Esperienza (XP) e Progressione Livello:</h4>
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 8px;">
                    <div><b>Livello:</b> <span style="color: #ffcc00; font-size: 17px; font-weight: bold;">${livelloAttuale}</span></div>
                    <div><b>XP:</b> <span id="valore-xp-attuale" style="color: #66ccff; font-weight: bold;">${xpAttuali}</span> / ${SOGLIA_XP_LEVEL_UP} XP per level-up</div>
                </div>

                <div style="width: 100%; background: #222; border: 1px solid #555; border-radius: 6px; height: 14px; overflow: hidden; margin-bottom: 12px;">
                    <div style="width: ${percentualeXP}%; height: 100%; background: #ffcc00; transition: width 0.2s ease;"></div>
                </div>

                <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                    <input type="number" id="input-aggiungi-xp" min="1" placeholder="XP da aggiungere" style="background: #222; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 6px 10px; width: 150px;">
                    <button id="btn-aggiungi-xp" style="background: #28a745; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; cursor: pointer; font-weight: bold;">Aggiungi XP</button>
                    <button type="button" class="btn-rapido-xp" data-xp="25" style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">+25 XP</button>
                    <button type="button" class="btn-rapido-xp" data-xp="50" style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">+50 XP</button>
                    <button type="button" class="btn-rapido-xp" data-xp="100" style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: pointer;">+100 XP</button>
                </div>
                <div id="messaggio-level-up" style="margin-top: 10px; font-size: 13px; color: #7bed9f;"></div>
            </div>
        </div>
    `;

    const gestisciAggiuntaXP = (quantita) => {
        const aggiunta = parseInt(quantita, 10);
        if (isNaN(aggiunta) || aggiunta <= 0) {
            alert("Inserisci una quantità di XP maggiore di 0.");
            return;
        }

        let nuovoLivello = livelloAttuale;
        let nuoviXP = xpAttuali + aggiunta;
        let livelliSaliti = 0;

        while (nuoviXP >= SOGLIA_XP_LEVEL_UP) {
            nuoviXP -= SOGLIA_XP_LEVEL_UP;
            nuovoLivello += 1;
            livelliSaliti += 1;
        }

        const vecchiaInfoPF = calcolaPFMassimi(dati, livelloAttuale);
        const nuovaInfoPF = calcolaPFMassimi(dati, nuovoLivello);
        const guadagnoPF = Math.max(0, nuovaInfoPF.pfMax - vecchiaInfoPF.pfMax);
        const nuoviPFAttuali = Math.min(nuovaInfoPF.pfMax, pfAttuali + guadagnoPF);

        const aggiornamenti = {
            livello: nuovoLivello,
            xp: nuoviXP,
            pfMax: nuovaInfoPF.pfMax,
            pfAttuali: nuoviPFAttuali
        };

        const datiAggiornati = {
            ...dati,
            ...aggiornamenti
        };

        renderizzaContenutoScheda(contenuto, database, stanzaId, mioNome, datiAggiornati);

        const msgBox = document.getElementById("messaggio-level-up");
        if (msgBox) {
            if (livelliSaliti > 0) {
                msgBox.style.color = "#ffcc00";
                msgBox.textContent = `LEVEL UP! Sei salito al livello ${nuovoLivello} (+${livelliSaliti} liv) e i tuoi PF massimi sono aumentati di +${guadagnoPF} PF (ora ${nuovaInfoPF.pfMax} PF)!`;
            } else {
                msgBox.style.color = "#7bed9f";
                msgBox.textContent = `Aggiunti ${aggiunta} XP. Mancano ${SOGLIA_XP_LEVEL_UP - nuoviXP} XP al prossimo livello.`;
            }
        }

        if (database && stanzaId && mioNome) {
            update(ref(database, `stanze/${stanzaId}/personaggi/${mioNome}`), aggiornamenti).catch((err) => {
                console.error("Errore salvataggio XP/Livello:", err);
            });
        }
    };

    const btnAggiungiXP = document.getElementById("btn-aggiungi-xp");
    const inputAggiungiXP = document.getElementById("input-aggiungi-xp");
    if (btnAggiungiXP && inputAggiungiXP) {
        btnAggiungiXP.addEventListener("click", () => {
            gestisciAggiuntaXP(inputAggiungiXP.value);
        });
    }

    document.querySelectorAll(".btn-rapido-xp").forEach(btn => {
        btn.addEventListener("click", () => {
            gestisciAggiuntaXP(btn.dataset.xp);
        });
    });
}

export function apriSchermataSchedaEroe(database, stanzaId, mioNome) {
    let modalScheda = document.getElementById('modal-scheda-eroe');

    if (!modalScheda) {
        modalScheda = document.createElement('div');
        modalScheda.id = 'modal-scheda-eroe';
        modalScheda.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; overflow-y: auto;
            font-family: sans-serif;
        `;

        modalScheda.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 id="titolo-mia-scheda">La mia Scheda</h2>
                <button id="chiudi-scheda-eroe" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
            </div>
            <div id="contenuto-mia-scheda" style="margin-top: 15px;">
                <p>Caricamento della tua scheda in corso...</p>
            </div>
        `;

        document.body.appendChild(modalScheda);

        document.getElementById('chiudi-scheda-eroe').addEventListener('click', () => {
            modalScheda.style.display = 'none';
        });
    }

    modalScheda.style.display = 'block';
    const contenuto = document.getElementById('contenuto-mia-scheda');
    document.getElementById('titolo-mia-scheda').textContent = 'Scheda Personaggio: ' + mioNome;
    contenuto.innerHTML = '<p>Caricamento della tua scheda in corso...</p>';

    get(child(ref(database), 'stanze/' + stanzaId + '/personaggi/' + mioNome)).then((snapshot) => {
        const dati = snapshot.val();

        if (!dati) {
            contenuto.innerHTML = '<p style="color: #aaa;">Nessun dato trovato per il tuo personaggio in questa sessione.</p>';
            return;
        }

        renderizzaContenutoScheda(contenuto, database, stanzaId, mioNome, dati);
    }).catch((error) => {
        console.error("Errore caricamento scheda eroe:", error);
        contenuto.innerHTML = '<p style="color: #d9534f;">Errore nel recupero dei dati della tua scheda.</p>';
    });
}
