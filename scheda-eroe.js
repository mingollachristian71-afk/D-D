// scheda-eroe.js - Mostra all'eroe la sua scheda personale completa di caratteristiche, modificatori, PF, esperienza, limite Lv.20, ASI, Abilità e Talenti

import { ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const SOGLIA_XP_LEVEL_UP = 100;
const LIVELLO_MASSIMO = 20;
const LIVELLI_ASI_TALENTO = [4, 8, 12, 16, 19];

const LISTA_CARATTERISTICHE = [
    "forza",
    "destrezza",
    "costituzione",
    "intelligenza",
    "saggezza",
    "carisma"
];

const ELENCO_ABILITA_STANDARD = [
    "Acrobazia",
    "Addestra Animali",
    "Arcano",
    "Atletica",
    "Furtività",
    "Indagare",
    "Intimidire",
    "Intrattenere",
    "Medicina",
    "Natura",
    "Percezione",
    "Persuasione",
    "Raggirare",
    "Religione",
    "Rapidità di Mano",
    "Sopravvivenza",
    "Storia",
    "intuizione"
];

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

const TALENTI_GENERALI = [
    "Allerta",
    "Attacco Poderoso",
    "Mobile",
    "Resiliente",
    "Robustezza",
    "Osservatore"
];

const TALENTI_PER_CLASSE = {
    "Barbaro": ["Furia Implacabile", "Istinto Predatorio", "Colpo Brutale", "Pelle d'Acciaio"],
    "Guerriero": ["Maestro d'Armi", "Parata Maestosa", "Tattico da Guerra", "Seconda Wind Tattico"],
    "Paladino": ["Aura di Devozione", "Punizione Divina Potenziata", "Scudo della Fede", "Giuramento Saldo"],
    "Ranger": ["Cacciatore Implacabile", "Passo Silenzioso", "Tiro Preciso", "Segugio Esperto"],
    "Bardo": ["Ispirazione Risonante", "Parola Tagliente", "Versatilità Artistica", "Maestro dell'Inganno"],
    "Chierico": ["Canalizzazione Radiosa", "Fede Incrollabile", "Guaritore Supremo", "Guardiano del Tempio"],
    "Druido": ["Forma Selvatica Superiore", "Armonia della Natura", "Furia Elementale", "Custode dei Boschi"],
    "Evocatore": ["Legame Eidolon Potenziato", "Evocazione Rapida", "Sinergia Arcana", "Maestro dei Famigli"],
    "Ladro": ["Attacco Furtivo Letale", "Fuga Rapida", "Mani Veloci", "Schivata Prodigiosa"],
    "Monaco": ["Colpo di Ki Potenziato", "Passo del Vento", "Riflessi del Drago", "Disciplina Interiore"],
    "Oracolo": ["Rivelazione Mistica", "Maledizione del Fato", "Voce del Destino", "Grazia Divina"],
    "Warlock": ["Patto Oscuro Potenziato", "Deflagrazione Occulta", "Dono del Patrono", "Sussurro dell'Abisso"],
    "Mago": ["Incantatore di Guerra", "Studioso Arcano", "Rituale Rapido", "Padronanza della Scuola"],
    "Stregone": ["Metamagia Flessibile", "Sangue Magico", "Flusso Arcano", "Scintilla Innata"]
};

const TALENTI_PER_RAZZA = {
    "Umano": ["Versatilità Umana", "Ambizione Senza Limiti", "Spirito Adattabile"],
    "Nano": ["Resilienza Nanica", "Maestria della Pietra", "Sangue di Montagna"],
    "Elfo": ["Precisione Elfica", "Trance Vigile", "Grazia delle Foreste"],
    "Halfling": ["Fortuna degli Halfling", "Passo Leggero", "Coraggio del Piccolo Popolo"],
    "Gnomo": ["Astuzia Gnomica", "Ingegneria Curiosa", "Amico delle Bestie"],
    "Mezzelfo": ["Diplomatico Nato", "Eredità Mista", "Occhio Versatilità"],
    "Mezzorco": ["Tenacia Orca", "Impatto Brutale", "Urlo Intimidatorio"],
    "Dragonide": ["Soffio Draconico", "Scaglie Protettive", "Orgoglio del Drago"],
    "Tiefling": ["Retaggio Infernale", "Resistenza delle Fiamme", "Fascino Oscuro"]
};

function normalizzaNomeAbilita(nome) {
    const pulito = String(nome || "").trim().replace(/\s+/g, " ");
    if (!pulito) return "";
    const match = ELENCO_ABILITA_STANDARD.find(a => a.toLowerCase() === pulito.toLowerCase());
    if (match) {
        return match.charAt(0).toUpperCase() + match.slice(1);
    }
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
        ...estraiNomiVoci(dati.competenzeAbilita),
        ...estraiNomiVoci(dati.abilitaClasseScelte),
        ...estraiNomiVoci(dati.abilitaRazzaScelte)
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
    const diClasse = TALENTI_PER_CLASSE[classe] || [];
    const diRazza = TALENTI_PER_RAZZA[razza] || [];
    return Array.from(new Set([...diClasse, ...diRazza, ...TALENTI_GENERALI]));
}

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

function getBonusASICaratteristica(dati, car) {
    if (!dati || !dati.bonusASI || dati.bonusASI[car] === undefined) return 0;
    const val = parseInt(dati.bonusASI[car], 10);
    return isNaN(val) ? 0 : val;
}

function getPunteggioTotaleCaratteristica(dati, car) {
    const stats = (dati && dati.statistiche) || {};
    const raw = stats[car];
    if (raw === undefined || raw === "") return null;
    const baseNum = parseInt(raw, 10);
    if (isNaN(baseNum)) return null;
    return baseNum + getBonusRazzaCaratteristica(dati, car) + getBonusASICaratteristica(dati, car);
}

function calcolaPFMassimi(dati, livello) {
    const classe = (dati && dati.classe) || "";
    const regola = REGOLE_PF_CLASSI[classe] || { base1: 8, perLivello: 5 };

    const cosTotale = getPunteggioTotaleCaratteristica(dati, "costituzione");
    const modCos = cosTotale !== null ? calcolaModificatoreNumero(cosTotale) : 0;

    const liv = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(livello, 10) || 1));
    const bonusCollinaPerLivello = (dati && dati.varianteRazza === "Nano delle Colline") ? 1 : 0;

    // 1° livello: base di classe + modificatore Costituzione (+ eventuale bonus razza per livello)
    const pfLivello1 = Math.max(1, regola.base1 + modCos + bonusCollinaPerLivello);

    // Livelli 2+: incremento fisso di classe per ogni livello aggiuntivo (+ eventuale bonus razza per livello)
    const incrementoPerLivello = Math.max(1, regola.perLivello + bonusCollinaPerLivello);
    const livelliAggiuntivi = Math.max(0, liv - 1);
    const pfExtra = livelliAggiuntivi * incrementoPerLivello;

    return {
        pfMax: Math.max(1, pfLivello1 + pfExtra),
        pfLivello1,
        incrementoPerLivello,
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
        `<option value="${car}">${car.charAt(0).toUpperCase() + car.slice(1)}</option>`
    ).join("");

    const opzioniTalentiHtml = listaTalentiFinale.map(talento =>
        `<option value="${talento}">${talento}</option>`
    ).join("");

    return `
        <div id="pannello-asi-talento" style="margin-top: 20px; background: #3b2f1b; border: 2px solid #ffcc00; border-radius: 6px; padding: 15px;">
            <h4 style="margin: 0 0 6px 0; color: #ffcc00; font-size: 16px;">
                Incremento Caratteristica o Talento — Livello ${livelloDaConfigurare}
                ${livelliPendenti.length > 1 ? `<span style="font-size: 12px; color: #ddd;">(Ancora ${livelliPendenti.length} scelte in sospeso)</span>` : ""}
            </h4>
            <p style="margin: 0 0 12px 0; font-size: 13px; color: #eee;">
                Scegli una delle opzioni disponibili: <b>+2</b> a una caratteristica, <b>+1</b> a due caratteristiche diverse, oppure <b>1 Talento</b>.
            </p>

            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
                    <input type="radio" name="tipo-scelta-asi" value="plus2" checked>
                    <span>+2 a una caratteristica</span>
                </label>
                <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
                    <input type="radio" name="tipo-scelta-asi" value="plus1x2">
                    <span>+1 a due caratteristiche</span>
                </label>
                <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
                    <input type="radio" name="tipo-scelta-asi" value="talento">
                    <span>Scegli 1 Talento</span>
                </label>
            </div>

            <div id="opzione-asi-plus2" style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px;">
                <label for="select-asi-stat-2" style="font-size: 13px;">Caratteristica (+2):</label>
                <select id="select-asi-stat-2" style="background: #222; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px;">
                    ${opzioniStatHtml}
                </select>
            </div>

            <div id="opzione-asi-plus1x2" style="display: none; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px;">
                <label for="select-asi-stat-1a" style="font-size: 13px;">Prima stat (+1):</label>
                <select id="select-asi-stat-1a" style="background: #222; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px;">
                    ${opzioniStatHtml}
                </select>
                <label for="select-asi-stat-1b" style="font-size: 13px;">Seconda stat (+1):</label>
                <select id="select-asi-stat-1b" style="background: #222; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px;">
                    ${opzioniStatHtml}
                </select>
            </div>

            <div id="opzione-asi-talento" style="display: none; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px;">
                <label for="select-asi-talento" style="font-size: 13px;">Talento (${dati.classe || "Classe"} / ${dati.razza || "Razza"}):</label>
                <select id="select-asi-talento" style="background: #222; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; min-width: 220px;">
                    ${opzioniTalentiHtml}
                </select>
            </div>

            <button type="button" id="btn-conferma-asi" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 7px 14px; cursor: pointer; font-weight: bold;">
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
    const stats = dati.statistiche || {};

    const livelloAttuale = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(dati.livello, 10) || 1));
    const isLivelloMax = livelloAttuale >= LIVELLO_MASSIMO;
    const xpAttuali = isLivelloMax ? 0 : Math.max(0, parseInt(dati.xp, 10) || 0);

    const infoPF = calcolaPFMassimi(dati, livelloAttuale);
    const pfMaxCalcolati = infoPF.pfMax;
    const pfAttuali = (dati.pfAttuali !== undefined && dati.pfAttuali !== null)
        ? Math.min(pfMaxCalcolati, Math.max(0, parseInt(dati.pfAttuali, 10) || 0))
        : pfMaxCalcolati;

    const percentualeXP = isLivelloMax ? 100 : Math.min(100, Math.round((xpAttuali / SOGLIA_XP_LEVEL_UP) * 100));
    const livelliASIPendenti = getLivelliASIPendenti(dati, livelloAttuale);

    const talentiPosseduti = getTalentiPosseduti(dati);
    const abilitaPossedute = getAbilitaSceltePersonaggio(dati);
    const storicoASI = getStoricoScelteASI(dati);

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
                ? ` <span style="color: #66ccff; font-weight: bold;">${bonusRazza > 0 ? "+" + bonusRazza : bonusRazza}r</span>`
                : "";
            const tagASI = bonusASI !== 0
                ? ` <span style="color: #7bed9f; font-weight: bold;">${bonusASI > 0 ? "+" + bonusASI : bonusASI}asi</span>`
                : "";

            cardsCaratteristicheHtml += `<div style="background: #222; padding: 8px 12px; border-radius: 4px; border: 1px solid #555; font-size: 16px;"><b>${car.toUpperCase()}:</b> ${valNum}${tagRazza}${tagASI} <span style="color: #ffcc00;">(${mod})</span></div>`;
        }
    });

    if (!trovate) {
        cardsCaratteristicheHtml += `<span style="color: #888;">Nessuna caratteristica registrata.</span>`;
    }

    const badgesTalentiHtml = talentiPosseduti.length > 0
        ? talentiPosseduti.map(t => `<span style="background: #222; border: 1px solid #ffcc00; border-radius: 4px; padding: 5px 10px; font-size: 14px; color: #ffcc00;">${t}</span>`).join("")
        : `<span style="color: #888; font-size: 13px;">Nessun talento scelto finora.</span>`;

    const badgesAbilitaHtml = abilitaPossedute.length > 0
        ? abilitaPossedute.map(a => `<span style="background: #222; border: 1px solid #66ccff; border-radius: 4px; padding: 5px 10px; font-size: 14px; color: #66ccff;">${a}</span>`).join("")
        : `<span style="color: #888; font-size: 13px;">Nessuna abilità scelta finora.</span>`;

    const storicoHtml = storicoASI.length > 0
        ? `<div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid #444; font-size: 13px; color: #ccc;">
               <b>Scelte Livello ASI/Talento:</b> ${storicoASI.join(" • ")}
           </div>`
        : "";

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
                        ${pfAttuali} / ${pfMaxCalcolati} PF <span style="font-size: 13px; color: #ccc; font-weight: normal;">(Livello ${livelloAttuale}/${LIVELLO_MASSIMO})</span>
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
                <h4 style="margin: 0 0 10px 0; color: #ff9900; font-size: 16px;">Abilità e Talenti:</h4>
                <div style="margin-bottom: 12px;">
                    <div style="font-size: 13px; color: #bbb; margin-bottom: 6px;"><b>Abilità scelte:</b></div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${badgesAbilitaHtml}
                    </div>
                </div>
                <div>
                    <div style="font-size: 13px; color: #bbb; margin-bottom: 6px;"><b>Talenti:</b></div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${badgesTalentiHtml}
                    </div>
                </div>
                ${storicoHtml}
            </div>

            ${renderizzaPannelloASI(livelliASIPendenti, dati)}

            <div style="margin-top: 20px; background: #333; padding: 15px; border-radius: 5px;">
                <h4 style="margin: 0 0 10px 0; color: #ff9900; font-size: 16px;">Esperienza (XP) e Progressione Livello (Max Lv. ${LIVELLO_MASSIMO}):</h4>
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 8px;">
                    <div><b>Livello:</b> <span style="color: #ffcc00; font-size: 17px; font-weight: bold;">${livelloAttuale}</span> / ${LIVELLO_MASSIMO}</div>
                    <div>
                        <b>XP:</b> <span id="valore-xp-attuale" style="color: #66ccff; font-weight: bold;">${xpAttuali}</span>
                        ${isLivelloMax ? " (Livello Massimo Raggiunto)" : ` / ${SOGLIA_XP_LEVEL_UP} XP per level-up`}
                    </div>
                </div>

                <div style="width: 100%; background: #222; border: 1px solid #555; border-radius: 6px; height: 14px; overflow: hidden; margin-bottom: 12px;">
                    <div style="width: ${percentualeXP}%; height: 100%; background: ${isLivelloMax ? "#7bed9f" : "#ffcc00"}; transition: width 0.2s ease;"></div>
                </div>

                <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
                    <input type="number" id="input-aggiungi-xp" min="1" placeholder="XP da aggiungere" ${isLivelloMax ? "disabled" : ""} style="background: #222; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 6px 10px; width: 150px;">
                    <button id="btn-aggiungi-xp" ${isLivelloMax ? "disabled" : ""} style="background: ${isLivelloMax ? "#555" : "#28a745"}; color: #fff; border: none; border-radius: 4px; padding: 6px 12px; cursor: ${isLivelloMax ? "not-allowed" : "pointer"}; font-weight: bold;">Aggiungi XP</button>
                    <button type="button" class="btn-rapido-xp" data-xp="25" ${isLivelloMax ? "disabled" : ""} style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: ${isLivelloMax ? "not-allowed" : "pointer"};">+25 XP</button>
                    <button type="button" class="btn-rapido-xp" data-xp="50" ${isLivelloMax ? "disabled" : ""} style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: ${isLivelloMax ? "not-allowed" : "pointer"};">+50 XP</button>
                    <button type="button" class="btn-rapido-xp" data-xp="100" ${isLivelloMax ? "disabled" : ""} style="background: #444; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 6px 10px; cursor: ${isLivelloMax ? "not-allowed" : "pointer"};">+100 XP</button>
                </div>
                <div id="messaggio-level-up" style="margin-top: 10px; font-size: 13px; color: #7bed9f;">
                    ${isLivelloMax ? `Hai raggiunto il livello massimo (${LIVELLO_MASSIMO}). Non è possibile salire oltre.` : ""}
                </div>
            </div>
        </div>
    `;

    // Listener radio e conferma ASI / Talento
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

                // Ricalcola PF massimi in base al modificatore Costituzione aggiornato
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

    const gestisciAggiuntaXP = (quantita) => {
        if (livelloAttuale >= LIVELLO_MASSIMO) {
            return;
        }

        const aggiunta = parseInt(quantita, 10);
        if (isNaN(aggiunta) || aggiunta <= 0) {
            alert("Inserisci una quantità di XP maggiore di 0.");
            return;
        }

        let nuovoLivello = livelloAttuale;
        let nuoviXP = xpAttuali + aggiunta;
        let livelliSaliti = 0;

        while (nuoviXP >= SOGLIA_XP_LEVEL_UP && nuovoLivello < LIVELLO_MASSIMO) {
            nuoviXP -= SOGLIA_XP_LEVEL_UP;
            nuovoLivello += 1;
            livelliSaliti += 1;
        }

        if (nuovoLivello >= LIVELLO_MASSIMO) {
            nuovoLivello = LIVELLO_MASSIMO;
            nuoviXP = 0;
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
                const sbloccatoASI = LIVELLI_ASI_TALENTO.some(l => l > livelloAttuale && l <= nuovoLivello);
                msgBox.style.color = "#ffcc00";
                msgBox.textContent =
                    `LEVEL UP! Sei salito al livello ${nuovoLivello} (+${livelliSaliti} liv) e i tuoi PF massimi sono aumentati di +${guadagnoPF} PF (ora ${nuovaInfoPF.pfMax} PF)!` +
                    (sbloccatoASI ? " Hai sbloccato una scelta Incremento Caratteristica o Talento!" : "") +
                    (nuovoLivello === LIVELLO_MASSIMO ? " Hai raggiunto il livello massimo (20)." : "");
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

        const livelloClamped = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(dati.livello, 10) || 1));
        const datiNormalizzati = livelloClamped !== dati.livello
            ? { ...dati, livello: livelloClamped, xp: livelloClamped >= LIVELLO_MASSIMO ? 0 : (parseInt(dati.xp, 10) || 0) }
            : dati;

        renderizzaContenutoScheda(contenuto, database, stanzaId, mioNome, datiNormalizzati);
    }).catch((error) => {
        console.error("Errore caricamento scheda eroe:", error);
        contenuto.innerHTML = '<p style="color: #d9534f;">Errore nel recupero dei dati della tua scheda.</p>';
    });
}
