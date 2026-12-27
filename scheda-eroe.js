// scheda-eroe.js - Mostra all'eroe la sua scheda personale completa di caratteristiche, modificatori, CA, PF, esperienza, limite Lv.20, ASI, Abilità e Talenti

import { ref, onValue, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";
import { calcolaClasseArmatura } from "./ca-classi.js";

export const LIVELLO_MASSIMO = 20;

// XP totali cumulativi richiesti per raggiungere ciascun livello (base D&D 5e)
export const SOGLIA_XP_TOTALE_LIVELLO = {
    1: 0,
    2: 600,
    3: 1200,
    4: 3200,
    5: 7000,
    6: 18500,
    7: 29000,
    8: 42000,
    9: 50000,
    10: 64000,
    11: 85000,
    12: 100000,
    13: 120000,
    14: 140000,
    15: 165000,
    16: 195000,
    17: 225000,
    18: 265000,
    19: 305000,
    20: 355000
};

export function getSogliaXPPerLivello(livello) {
    const liv = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(livello, 10) || 1));
    if (liv >= LIVELLO_MASSIMO) return 0;

    return SOGLIA_XP_TOTALE_LIVELLO[liv + 1] ?? 0;
}

const LIVELLI_ASI_TALENTO = [4, 8, 12, 16, 19];

export const LISTA_CARATTERISTICHE = [
    "forza",
    "destrezza",
    "costituzione",
    "intelligenza",
    "saggezza",
    "carisma"
];

const ELENCO_ABILITA_STANDARD = [
    "Acrobazia",
    "Addestramento Animali",
    "Arcano",
    "Atletica",
    "Falsificare",
    "Furtività",
    "Indagare",
    "Inganno",
    "Intimidazione",
    "Intrattenere",
    "Intuizione",
    "Medicina",
    "Natura",
    "Percezione",
    "Persuasione",
    "Rapidità di Mano",
    "Religione",
    "Sopravvivenza",
    "Storia"
];

const REGOLE_PF_CLASSI = {
    "Artefice": { base1: 8, perLivello: 5 },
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

const TALENTI_GENERALI = [
    "Allerta",
    "Attacco Poderoso",
    "Mobile",
    "Resiliente",
    "Robustezza",
    "Osservatore"
];

const TALENTI_PER_CLASSE = {
    "Artefice": ["Prodigio", "Incantatore da Guerra", "Sentinella", "Osservatore"],
    "Barbaro": ["Robustezza", "Allerta", "Attacco Poderoso", "Adepto Elementale"],
    "Guerriero": ["Adepto Marziale", "Duellante Difensivo", "Allerta", "Robustezza"],
    "Paladino": ["Resiliente", "Attacco Poderoso", "Maestro dello Scudo", "Incantatore da Guerra"],
    "Ranger": ["Cecchino", "Mobile", "Osservatore", "Adepto Marziale"],
    "Bardo": ["Fonte d'Ispirazione", "Attore", "Prodigio", "Fortunato"],
    "Chierico": ["Incantatore da Guerra", "Resiliente", "Guaritore", "Maestro dello Scudo"],
    "Druido": ["Incantatore da Guerra", "Adepto Elementale", "Resiliente", "Osservatore"],
    "Evocatore": ["Incantatore da Guerra", "Iniziato alla Magia", "Adepto Elementale", "Fortunato"],
    "Ladro": ["Mobile", "Prodigio", "Fortunato", "Resiliente"],
    "Monaco": ["Adepto Marziale", "Mobile", "Allerta", "Resiliente"],
    "Oracolo": ["Osservatore", "Fortunato", "Fonte d'Ispirazione", "Resiliente"],
    "Warlock": ["Iniziato alla Magia", "Incantatore da Guerra", "Cecchino con gli Incantesimi", "Attore"],
    "Mago": ["Incantatore da Guerra", "Prodigio", "Adepto Elementale", "Cecchino con gli Incantesimi"],
    "Stregone": ["Incantatore da Guerra", "Adepto Elementale", "Robustezza", "Iniziato alla Magia"]
};

const TALENTI_PER_RAZZA = {
    "Umano": ["Prodigio", "Fortunato", "Resiliente"],
    "Nano": ["Resiliente", "Maestro dello Scudo", "Robustezza"],
    "Elfo": ["Precisione Elfica", "Osservatore", "Mobile"],
    "Halfling": ["Fortuna Generosa", "Mobile", "Fortunato"],
    "Gnomo": ["Resiliente", "Prodigio", "Iniziato alla Magia"],
    "Mezzelfo": ["Attore", "Prodigio", "Osservatore"],
    "Mezzorco": ["Robustezza", "Attacco Poderoso", "Fonte d'Ispirazione"],
    "Dragonide": ["Adepto Elementale", "Robustezza", "Resiliente"],
    "Tiefling": ["Iniziato alla Magia", "Adepto Elementale", "Attore"]
};

let unsubscribeScheda = null;

function escapaHTML(testo) {
    return String(testo || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function trovaVoceMappaCaseInsensitive(mappa, chiave) {
    if (!chiave) return [];
    const pulita = String(chiave).trim().toLowerCase();
    const chiaveTrovata = Object.keys(mappa).find(k => k.toLowerCase() === pulita);
    return chiaveTrovata ? mappa[chiaveTrovata] : [];
}

function normalizzaNomeAbilita(nome) {
    const pulito = String(nome || "").trim().replace(/\s+/g, " ");
    if (!pulito) return "";
    const match = ELENCO_ABILITA_STANDARD.find(a => a.toLowerCase() === pulito.toLowerCase());
    if (match) return match;
    return pulito.charAt(0).toUpperCase() + pulito.slice(1);
}

function estraiNomiVoci(campo) {
    if (!campo) return [];
    if (Array.isArray(campo)) {
        return campo.map(item => {
            if (typeof item === "string") return item.trim();
            if (item && typeof item === "object") {
                return (item.nome || item.titolo || item.abilita || item.talento || item.descrizione || "").toString().trim();
            }
            return "";
        }).filter(Boolean);
    }
    if (typeof campo === "object") {
        return Object.entries(campo).map(([k, v]) => {
            if (v === false || v === null || v === undefined) return "";
            if (typeof v === "string") return v.trim() || k;
            if (typeof v === "object") {
                if (v.selezionata === false || v.attiva === false || v.competenza === false) return "";
                return (v.nome || v.titolo || v.abilita || v.talento || v.descrizione || k).toString().trim();
            }
            return k;
        }).filter(Boolean);
    }
    if (typeof campo === "string") {
        return campo.split(",").map(s => s.trim()).filter(Boolean);
    }
    return [];
}

function getAbilitaSceltePersonaggio(dati) {
    if (!dati) return [];

    const grezze = [
        ...estraiNomiVoci(dati.abilita),
        ...estraiNomiVoci(dati.abilitaScelte),
        ...estraiNomiVoci(dati.scelteAbilita),
        ...estraiNomiVoci(dati.competenzeAbilita)
    ];

    const normalizzate = grezze
        .map(normalizzaNomeAbilita)
        .filter(Boolean);

    return Array.from(new Set(normalizzate));
}

function getTalentiPosseduti(dati) {
    if (!dati) return [];
    const daCampoTalenti = estraiNomiVoci(dati.talenti);
    const daScelteASI = [];

    if (dati.scelteLivelloASI && typeof dati.scelteLivelloASI === "object") {
        Object.values(dati.scelteLivelloASI).forEach(scelta => {
            if (!scelta) return;
            if (scelta.talento) {
                daScelteASI.push(String(scelta.talento).trim());
            } else if (scelta.tipo === "talento" && scelta.descrizione) {
                const pulito = String(scelta.descrizione).replace(/^Talento:\s*/i, "").trim();
                if (pulito) daScelteASI.push(pulito);
            }
        });
    }

    return Array.from(new Set([...daCampoTalenti, ...daScelteASI]));
}

function getStoricoScelteASI(dati) {
    if (!dati || !dati.scelteLivelloASI || typeof dati.scelteLivelloASI !== "object") {
        return [];
    }

    return Object.entries(dati.scelteLivelloASI)
        .map(([liv, scelta]) => {
            if (!scelta) return null;
            const desc = scelta.descrizione || scelta.talento || scelta.tipo || "";
            if (!desc) return null;
            return `Liv. ${liv}: ${desc}`;
        })
        .filter(Boolean);
}

function getTalentiDisponibili(classe, razza) {
    const diClasse = trovaVoceMappaCaseInsensitive(TALENTI_PER_CLASSE, classe);
    const diRazza = trovaVoceMappaCaseInsensitive(TALENTI_PER_RAZZA, razza);
    return Array.from(new Set([...diClasse, ...diRazza, ...TALENTI_GENERALI]));
}

export function calcolaModificatoreNumero(valoreTotale) {
    const num = parseInt(valoreTotale, 10);
    if (isNaN(num)) return 0;
    return Math.floor((num - 10) / 2);
}

export function formattaModificatore(valoreTotale) {
    const mod = calcolaModificatoreNumero(valoreTotale);
    return mod >= 0 ? "+" + mod + "m" : mod + "m";
}

export function getBonusRazzaCaratteristica(dati, car) {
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

export function getBonusASICaratteristica(dati, car) {
    if (!dati || !dati.bonusASI || dati.bonusASI[car] === undefined) return 0;
    const val = parseInt(dati.bonusASI[car], 10);
    return isNaN(val) ? 0 : val;
}

export function getPunteggioTotaleCaratteristica(dati, car) {
    const stats = (dati && dati.statistiche) || {};
    const raw = stats[car];
    if (raw === undefined || raw === "") return null;
    const baseNum = parseInt(raw, 10);
    if (isNaN(baseNum)) return null;
    return baseNum + getBonusRazzaCaratteristica(dati, car) + getBonusASICaratteristica(dati, car);
}

export function calcolaPFMassimi(dati, livello) {
    const classe = (dati && dati.classe) || "";
    const regola = REGOLE_PF_CLASSI[classe] || { base1: 8, perLivello: 5 };

    const cosTotale = getPunteggioTotaleCaratteristica(dati, "costituzione");
    const modCos = cosTotale !== null ? calcolaModificatoreNumero(cosTotale) : 0;

    const liv = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(livello, 10) || 1));
    const bonusCollinaPerLivello = (dati && dati.varianteRazza === "Nano delle Colline") ? 1 : 0;
    const talentiAttivi = getTalentiPosseduti(dati).map(t => t.toLowerCase());
    const bonusRobustezzaPerLivello = talentiAttivi.includes("robustezza") ? 2 : 0;

    const pfLivello1 = Math.max(1, regola.base1 + modCos + bonusCollinaPerLivello + bonusRobustezzaPerLivello);
    const pfSingoloLivelloSuperiore = Math.max(1, regola.perLivello + modCos + bonusCollinaPerLivello + bonusRobustezzaPerLivello);
    const livelliAggiuntivi = Math.max(0, liv - 1);
    const pfExtra = livelliAggiuntivi * pfSingoloLivelloSuperiore;

    return {
        pfMax: Math.max(1, pfLivello1 + pfExtra),
        pfLivello1,
        pfSingoloLivelloSuperiore,
        incrementoPerLivello: pfSingoloLivelloSuperiore,
        base1: regola.base1,
        perLivello: regola.perLivello,
        modCos
    };
}

function getLivelliASIPendenti(dati, livelloAttuale) {
    const scelteSalvate = (dati && dati.scelteLivelloASI) || {};
    return LIVELLI_ASI_TALENTO.filter(liv => liv <= livelloAttuale && !scelteSalvate[String(liv)]);
}

function renderizzaPannelloASI(livelliPendenti, dati) {
    if (!livelliPendenti || livelliPendenti.length === 0) {
        return "";
    }

    const livelloDaConfigurare = livelliPendenti[0];
    const talentiDisponibili = getTalentiDisponibili(dati.classe, dati.razza);
    const talentiGiaPosseduti = getTalentiPosseduti(dati);
    const talentiFiltrati = talentiDisponibili.filter(t => !talentiGiaPosseduti.includes(t));
    const listaTalentiFinale = talentiFiltrati.length > 0 ? talentiFiltrati : talentiDisponibili;

    const opzioniStatHtml = LISTA_CARATTERISTICHE.map(car =>
        `<option value="${escapaHTML(car)}">${escapaHTML(car.charAt(0).toUpperCase() + car.slice(1))}</option>`
    ).join("");

    const opzioniTalentiHtml = listaTalentiFinale.map(talento =>
        `<option value="${escapaHTML(talento)}">${escapaHTML(talento)}</option>`
    ).join("");

    const selectStyle = "background: #1b1d24; color: #fff; border: 1px solid #485066; border-radius: 5px; padding: 7px 10px; font-size: 13px;";

    return `
        <div id="pannello-asi-talento" style="margin-top: 16px; background: linear-gradient(180deg, #352b17 0%, #262015 100%); border: 1.5px solid #ffcc00; border-left: 4px solid #ffcc00; border-radius: 8px; padding: 15px 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
            <h4 style="margin: 0 0 6px 0; color: #ffcc00; font-size: 16px;">
                Incremento Caratteristica o Talento — Livello ${livelloDaConfigurare}
                ${livelliPendenti.length > 1 ? `<span style="font-size: 12px; color: #ddd; font-weight: normal;">(Ancora ${livelliPendenti.length} scelte in sospeso)</span>` : ""}
            </h4>
            <p style="margin: 0 0 12px 0; font-size: 13px; color: #e2e5ec;">
                Scegli una delle opzioni disponibili: <b>+2</b> a una caratteristica, <b>+1</b> a due caratteristiche diverse, oppure <b>1 Talento</b>.
            </p>

            <div style="display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 12px;">
                <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px;">
                    <input type="radio" name="tipo-scelta-asi" value="plus2" checked>
                    <span>+2 a una caratteristica</span>
                </label>
                <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px;">
                    <input type="radio" name="tipo-scelta-asi" value="plus1x2">
                    <span>+1 a due caratteristiche</span>
                </label>
                <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px;">
                    <input type="radio" name="tipo-scelta-asi" value="talento">
                    <span>Scegli 1 Talento</span>
                </label>
            </div>

            <div id="opzione-asi-plus2" style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px;">
                <label for="select-asi-stat-2" style="font-size: 13px; color: #ddd;">Caratteristica (+2):</label>
                <select id="select-asi-stat-2" style="${selectStyle}">${opzioniStatHtml}</select>
            </div>

            <div id="opzione-asi-plus1x2" style="display: none; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px;">
                <label for="select-asi-stat-1a" style="font-size: 13px; color: #ddd;">Prima stat (+1):</label>
                <select id="select-asi-stat-1a" style="${selectStyle}">${opzioniStatHtml}</select>
                <label for="select-asi-stat-1b" style="font-size: 13px; color: #ddd;">Seconda stat (+1):</label>
                <select id="select-asi-stat-1b" style="${selectStyle}">${opzioniStatHtml}</select>
            </div>

            <div id="opzione-asi-talento" style="display: none; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px;">
                <label for="select-asi-talento" style="font-size: 13px; color: #ddd;">Talento (${escapaHTML(dati.classe || "Classe")} / ${escapaHTML(dati.razza || "Razza")}):</label>
                <select id="select-asi-talento" style="${selectStyle} min-width: 220px;">${opzioniTalentiHtml}</select>
            </div>

            <button type="button" id="btn-conferma-asi" style="background: linear-gradient(180deg, #ffd43b 0%, #e0a800 100%); color: #15161a; border: 1px solid #ffcc00; border-radius: 5px; padding: 7px 14px; cursor: pointer; font-weight: bold; font-size: 13px;">
                Conferma scelta Livello ${livelloDaConfigurare}
            </button>
        </div>
    `;
}

function renderizzaContenutoScheda(contenuto, database, stanzaId, mioNome, dati) {
    const nomePG = dati.nomePG || mioNome;
    const classe = dati.classe || "Non specificata";
    const razza = dati.razza || "Non specificata";
    const varianteRazza = dati.varianteRazza ? ` - ${dati.varianteRazza}` : "";
    const descrizione = dati.descrizione || "Nessuna descrizione.";
    const obiettivo = dati.obiettivo || "Nessun obiettivo.";
    const backstory = dati.backstory || "Nessuna backstory.";
    const stats = dati.statistiche || {};

    const livelloAttuale = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(dati.livello, 10) || 1));
    const isLivelloMax = livelloAttuale >= LIVELLO_MASSIMO;
    const xpAttuali = Math.max(0, parseInt(dati.xp, 10) || 0);
    const sogliaXPAttuale = getSogliaXPPerLivello(livelloAttuale);

    const infoPF = calcolaPFMassimi(dati, livelloAttuale);
    const pfMaxCalcolati = infoPF.pfMax;
    const pfAttuali = (dati.pfAttuali !== undefined && dati.pfAttuali !== null)
        ? Math.min(pfMaxCalcolati, Math.max(0, parseInt(dati.pfAttuali, 10) || 0))
        : pfMaxCalcolati;

    const infoCA = calcolaClasseArmatura(dati);

    const percentualeXP = isLivelloMax || sogliaXPAttuale <= 0
        ? 100
        : Math.min(100, Math.round((xpAttuali / sogliaXPAttuale) * 100));
    const percentualePF = pfMaxCalcolati > 0
        ? Math.min(100, Math.max(0, Math.round((pfAttuali / pfMaxCalcolati) * 100)))
        : 0;
    const livelliASIPendenti = getLivelliASIPendenti(dati, livelloAttuale);

    const talentiPosseduti = getTalentiPosseduti(dati);
    const abilitaPossedute = getAbilitaSceltePersonaggio(dati);
    const storicoASI = getStoricoScelteASI(dati);

    const cardStyle = "background: linear-gradient(180deg, #2c2d35 0%, #23242b 100%); border: 1px solid #454857; border-left: 4px solid #ffcc00; border-radius: 8px; padding: 14px 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.28);";

    let cardsCaratteristicheHtml = "";
    let trovate = false;

    LISTA_CARATTERISTICHE.forEach(car => {
        const val = stats[car];
        if (val !== undefined && val !== "") {
            trovate = true;
            const valNum = parseInt(val, 10) || 10;
            const bonusRazza = getBonusRazzaCaratteristica(dati, car);
            const bonusASI = getBonusASICaratteristica(dati, car);
            const totale = valNum + bonusRazza + bonusASI;
            const mod = formattaModificatore(totale);

            const tagRazza = bonusRazza !== 0
                ? ` <span style="color: #8cc8ff; font-weight: bold; font-size: 12px;">${bonusRazza > 0 ? "+" + bonusRazza : bonusRazza}r</span>`
                : "";
            const tagASI = bonusASI !== 0
                ? ` <span style="color: #7bed9f; font-weight: bold; font-size: 12px;">${bonusASI > 0 ? "+" + bonusASI : bonusASI}asi</span>`
                : "";

            cardsCaratteristicheHtml += `<div style="background: #1b1d24; padding: 8px 12px; border-radius: 6px; border: 1px solid #485066; font-size: 15px;"><b style="color: #e2e5ec;">${escapaHTML(car.toUpperCase())}:</b> ${valNum}${tagRazza}${tagASI} <span style="color: #ffcc00; font-weight: bold;">(${escapaHTML(mod)})</span></div>`;
        }
    });

    if (!trovate) {
        cardsCaratteristicheHtml += `<span style="color: #9aa0b2; font-size: 13px;">Nessuna caratteristica registrata.</span>`;
    }

    const badgesTalentiHtml = talentiPosseduti.length > 0
        ? talentiPosseduti.map(t => `<span style="background: #332a14; border: 1px solid #a67c00; border-radius: 4px; padding: 4px 9px; font-size: 13px; color: #ffcc00; font-weight: bold;">${escapaHTML(t)}</span>`).join("")
        : `<span style="color: #9aa0b2; font-size: 13px;">Nessun talento scelto finora.</span>`;

    const badgesAbilitaHtml = abilitaPossedute.length > 0
        ? abilitaPossedute.map(a => `<span style="background: #182230; border: 1px solid #8cc8ff; border-radius: 4px; padding: 4px 9px; font-size: 13px; color: #8cc8ff; font-weight: bold;">${escapaHTML(a)}</span>`).join("")
        : `<span style="color: #9aa0b2; font-size: 13px;">Nessuna abilità scelta finora.</span>`;

    const storicoHtml = storicoASI.length > 0
        ? `<div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid #454857; font-size: 13px; color: #cfd4e0;">
               <b style="color: #ffcc00;">Scelte Livello ASI/Talento:</b> ${escapaHTML(storicoASI.join(" • "))}
           </div>`
        : "";

    const modCosLabel = infoPF.modCos >= 0 ? `+${infoPF.modCos}` : `${infoPF.modCos}`;

    contenuto.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 14px;">
            <div style="${cardStyle}">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; border-bottom: 1px solid #454857; padding-bottom: 8px;">
                    <h3 style="color: #ffcc00; margin: 0; font-size: 19px;">
                        ${escapaHTML(nomePG)} <span style="font-size: 15px; color: #f1f3f5; font-weight: normal;">(${escapaHTML(mioNome)})</span>
                    </h3>
                    <span style="background: #1b1d24; border: 1px solid #485066; color: #cfd4e0; border-radius: 14px; padding: 3px 10px; font-size: 12px;">${escapaHTML(razza + varianteRazza)} • ${escapaHTML(classe)}</span>
                </div>
                <p style="margin: 10px 0 6px 0; color: #f1f3f5; font-size: 14px;"><b>Descrizione:</b> ${escapaHTML(descrizione)}</p>
                <p style="margin: 0 0 6px 0; color: #f1f3f5; font-size: 14px;"><b>Obiettivo:</b> ${escapaHTML(obiettivo)}</p>
                <p style="margin: 0; color: #f1f3f5; font-size: 14px;"><b>Backstory:</b> ${escapaHTML(backstory)}</p>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 14px; align-items: stretch;">
                <div style="${cardStyle} flex: 2; min-width: 240px;">
                    <h4 style="margin: 0 0 6px 0; color: #ff9900; font-size: 15px;">Punti Vita (Classe: ${escapaHTML(classe)})</h4>
                    <div style="font-size: 21px; font-weight: bold; color: #7bed9f;">
                        ${pfAttuali} / ${pfMaxCalcolati} PF <span style="font-size: 13px; color: #cfd4e0; font-weight: normal;">(Livello ${livelloAttuale}/${LIVELLO_MASSIMO})</span>
                    </div>
                    <div style="width: 100%; background: #1b1d24; border: 1px solid #485066; border-radius: 6px; height: 8px; overflow: hidden; margin: 8px 0 6px 0;">
                        <div style="width: ${percentualePF}%; height: 100%; background: #7bed9f; transition: width 0.2s ease;"></div>
                    </div>
                    <div style="font-size: 12px; color: #b8becc;">
                        1° liv: ${infoPF.base1} (${modCosLabel} Cos) &bull; Liv. 2+: ${infoPF.perLivello} (${modCosLabel} Cos)/liv
                    </div>
                </div>

                <div style="background: linear-gradient(180deg, #2c2d35 0%, #1f2027 100%); border: 1.5px solid #ffcc00; border-radius: 8px; padding: 14px 18px; min-width: 185px; display: flex; flex-direction: column; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.28);">
                    <div style="font-size: 12px; color: #ffcc00; font-weight: bold; text-transform: uppercase; letter-spacing: 0.4px;">Classe Armatura</div>
                    <div style="font-size: 24px; font-weight: bold; color: #fff; margin-top: 2px;">CA ${escapaHTML(infoCA.ca)}</div>
                    <div style="font-size: 12px; color: #b8becc; margin-top: 3px;">${escapaHTML(infoCA.dettaglioTesto)}</div>
                </div>
            </div>

            <div style="${cardStyle}">
                <h4 style="margin: 0 0 10px 0; color: #ff9900; font-size: 15px;">Caratteristiche e Modificatori</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                    ${cardsCaratteristicheHtml}
                </div>
            </div>

            <div style="${cardStyle}">
                <h4 style="margin: 0 0 10px 0; color: #ff9900; font-size: 15px;">Abilità e Talenti</h4>
                <div style="margin-bottom: 12px;">
                    <div style="font-size: 12px; color: #b8becc; margin-bottom: 6px;"><b>Abilità scelte:</b></div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${badgesAbilitaHtml}
                    </div>
                </div>
                <div>
                    <div style="font-size: 12px; color: #b8becc; margin-bottom: 6px;"><b>Talenti:</b></div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${badgesTalentiHtml}
                    </div>
                </div>
                ${storicoHtml}
            </div>

            ${renderizzaPannelloASI(livelliASIPendenti, dati)}

            <div style="${cardStyle}">
                <h4 style="margin: 0 0 10px 0; color: #ff9900; font-size: 15px;">Esperienza (XP) e Livello (Max Lv. ${LIVELLO_MASSIMO})</h4>
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 8px; font-size: 14px;">
                    <div><b>Livello:</b> <span style="color: #ffcc00; font-size: 17px; font-weight: bold;">${livelloAttuale}</span> / ${LIVELLO_MASSIMO}</div>
                    <div>
                        <b>XP:</b> <span id="valore-xp-attuale" style="color: #8cc8ff; font-weight: bold;">${xpAttuali}</span>
                        ${isLivelloMax ? " (Livello Massimo Raggiunto)" : ` / ${sogliaXPAttuale.toLocaleString("it-IT")} XP`}
                    </div>
                </div>

                <div style="width: 100%; background: #1b1d24; border: 1px solid #485066; border-radius: 6px; height: 14px; overflow: hidden; margin-bottom: 8px;">
                    <div style="width: ${percentualeXP}%; height: 100%; background: ${isLivelloMax ? "#7bed9f" : "#ffcc00"}; transition: width 0.2s ease;"></div>
                </div>

                <div id="messaggio-level-up" style="font-size: 13px; color: #cfd4e0;">
                    ${isLivelloMax
                        ? `Hai raggiunto il livello massimo (${LIVELLO_MASSIMO}).`
                        : "L'avanzamento di livello automatico da scheda è disattivato."}
                </div>
            </div>
        </div>
    `;

    if (livelliASIPendenti.length > 0) {
        const livelloDaConfigurare = livelliASIPendenti[0];
        const radios = contenuto.querySelectorAll('input[name="tipo-scelta-asi"]');
        const boxPlus2 = document.getElementById("opzione-asi-plus2");
        const boxPlus1x2 = document.getElementById("opzione-asi-plus1x2");
        const boxTalento = document.getElementById("opzione-asi-talento");

        radios.forEach(radio => {
            radio.addEventListener("change", () => {
                boxPlus2.style.display = radio.value === "plus2" ? "flex" : "none";
                boxPlus1x2.style.display = radio.value === "plus1x2" ? "flex" : "none";
                boxTalento.style.display = radio.value === "talento" ? "flex" : "none";
            });
        });

        const btnConfermaASI = document.getElementById("btn-conferma-asi");
        if (btnConfermaASI) {
            btnConfermaASI.addEventListener("click", () => {
                const tipoSelezionato = contenuto.querySelector('input[name="tipo-scelta-asi"]:checked')?.value || "plus2";
                const nuovoBonusASI = { ...(dati.bonusASI || {}) };
                const nuoviTalenti = getTalentiPosseduti(dati);
                const nuoveScelteASI = { ...(dati.scelteLivelloASI || {}) };

                let descrizioneScelta = "";

                if (tipoSelezionato === "plus2") {
                    const stat2 = document.getElementById("select-asi-stat-2")?.value;
                    if (!stat2) return;
                    nuovoBonusASI[stat2] = (parseInt(nuovoBonusASI[stat2], 10) || 0) + 2;
                    descrizioneScelta = `+2 a ${stat2.toUpperCase()}`;
                } else if (tipoSelezionato === "plus1x2") {
                    const stat1a = document.getElementById("select-asi-stat-1a")?.value;
                    const stat1b = document.getElementById("select-asi-stat-1b")?.value;
                    if (!stat1a || !stat1b || stat1a === stat1b) {
                        alert("Seleziona due caratteristiche diverse per applicare +1 a ciascuna.");
                        return;
                    }
                    nuovoBonusASI[stat1a] = (parseInt(nuovoBonusASI[stat1a], 10) || 0) + 1;
                    nuovoBonusASI[stat1b] = (parseInt(nuovoBonusASI[stat1b], 10) || 0) + 1;
                    descrizioneScelta = `+1 a ${stat1a.toUpperCase()} e +1 a ${stat1b.toUpperCase()}`;
                } else if (tipoSelezionato === "talento") {
                    const talentoScelto = document.getElementById("select-asi-talento")?.value;
                    if (!talentoScelto) return;
                    if (!nuoviTalenti.includes(talentoScelto)) {
                        nuoviTalenti.push(talentoScelto);
                    }
                    descrizioneScelta = `Talento: ${talentoScelto}`;
                }

                nuoveScelteASI[String(livelloDaConfigurare)] = {
                    tipo: tipoSelezionato,
                    descrizione: descrizioneScelta
                };

                const datiConScelta = {
                    ...dati,
                    bonusASI: nuovoBonusASI,
                    talenti: nuoviTalenti,
                    scelteLivelloASI: nuoveScelteASI
                };

                const nuovaInfoPF = calcolaPFMassimi(datiConScelta, livelloAttuale);
                const diffPF = Math.max(0, nuovaInfoPF.pfMax - pfMaxCalcolati);
                const nuoviPFAttuali = Math.min(nuovaInfoPF.pfMax, pfAttuali + diffPF);

                const aggiornamenti = {
                    bonusASI: nuovoBonusASI,
                    talenti: nuoviTalenti,
                    scelteLivelloASI: nuoveScelteASI,
                    pfMax: nuovaInfoPF.pfMax,
                    pfAttuali: nuoviPFAttuali
                };

                const datiFinali = {
                    ...datiConScelta,
                    pfMax: nuovaInfoPF.pfMax,
                    pfAttuali: nuoviPFAttuali
                };

                renderizzaContenutoScheda(contenuto, database, stanzaId, mioNome, datiFinali);

                const msgBox = document.getElementById("messaggio-level-up");
                if (msgBox) {
                    msgBox.style.color = "#ffcc00";
                    msgBox.textContent =
                        `Scelta salvata per il Livello ${livelloDaConfigurare}: ${descrizioneScelta}.` +
                        (diffPF > 0 ? ` PF massimi aumentati di +${diffPF} PF (ora ${nuovaInfoPF.pfMax} PF)!` : "");
                }

                if (database && stanzaId && mioNome) {
                    update(ref(database, `stanze/${stanzaId}/personaggi/${mioNome}`), aggiornamenti).catch((err) => {
                        console.error("Errore salvataggio scelta ASI/Talento:", err);
                    });
                }
            });
        }
    }
}

export function apriSchermataSchedaEroe(database, stanzaId, mioNome) {
    let modalScheda = document.getElementById('modal-scheda-eroe');

    if (!modalScheda) {
        modalScheda = document.createElement('div');
        modalScheda.id = 'modal-scheda-eroe';
        modalScheda.style.cssText = `
            position: fixed; top: 8%; left: 9%; width: 82%; height: 84%;
            background: linear-gradient(180deg, #23242b 0%, #1b1c22 100%); color: #fff; padding: 20px;
            border: 1px solid #485066; border-radius: 10px;
            box-shadow: 0 12px 36px rgba(0,0,0,0.65); z-index: 1000; overflow-y: auto;
            font-family: sans-serif; text-align: left;
        `;

        modalScheda.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #454857; padding-bottom: 10px;">
                <h2 id="titolo-mia-scheda" style="margin: 0; color: #ffcc00;">La mia Scheda</h2>
                <button id="chiudi-scheda-eroe" style="background: linear-gradient(180deg, #d9534f 0%, #9b2926 100%); color: #fff; border: 1px solid #e05a62; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>
            <div id="contenuto-mia-scheda" style="margin-top: 15px;">
                <p style="color: #cfd4e0;">Caricamento della tua scheda in corso...</p>
            </div>
        `;

        document.body.appendChild(modalScheda);

        document.getElementById('chiudi-scheda-eroe').addEventListener('click', () => {
            modalScheda.style.display = 'none';
            if (unsubscribeScheda) {
                unsubscribeScheda();
                unsubscribeScheda = null;
            }
        });
    }

    modalScheda.style.display = 'block';
    const contenuto = document.getElementById('contenuto-mia-scheda');
    document.getElementById('titolo-mia-scheda').textContent = 'Scheda Personaggio: ' + mioNome;
    contenuto.innerHTML = '<p style="color: #cfd4e0;">Caricamento della tua scheda in corso...</p>';

    if (unsubscribeScheda) {
        unsubscribeScheda();
        unsubscribeScheda = null;
    }

    const pgRef = ref(database, 'stanze/' + stanzaId + '/personaggi/' + mioNome);
    unsubscribeScheda = onValue(pgRef, (snapshot) => {
        const dati = snapshot.val();
        if (!dati) {
            contenuto.innerHTML = '<p style="color: #9aa0b2;">Nessun dato trovato per il tuo personaggio in questa sessione.</p>';
            return;
        }

        const livelloClamped = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(dati.livello, 10) || 1));
        const datiNormalizzati = livelloClamped !== dati.livello
            ? { ...dati, livello: livelloClamped, xp: livelloClamped >= LIVELLO_MASSIMO ? 0 : (parseInt(dati.xp, 10) || 0) }
            : dati;

        renderizzaContenutoScheda(contenuto, database, stanzaId, mioNome, datiNormalizzati);
    }, (error) => {
        console.error("Errore caricamento scheda eroe:", error);
        contenuto.innerHTML = '<p style="color: #ff8787;">Errore nel recupero dei dati della tua scheda.</p>';
    });
}
