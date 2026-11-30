// ca-classi.js - Base CA fissa a 10 per tutte le classi e calcolo CA da equipaggiamento

export const CA_BASE_CLASSE = 10;

export const CA_PER_CLASSE = {
    "Barbaro": CA_BASE_CLASSE,
    "Bardo": CA_BASE_CLASSE,
    "Chierico": CA_BASE_CLASSE,
    "Druido": CA_BASE_CLASSE,
    "Evocatore": CA_BASE_CLASSE,
    "Guerriero": CA_BASE_CLASSE,
    "Ladro": CA_BASE_CLASSE,
    "Mago": CA_BASE_CLASSE,
    "Monaco": CA_BASE_CLASSE,
    "Oracolo": CA_BASE_CLASSE,
    "Paladino": CA_BASE_CLASSE,
    "Ranger": CA_BASE_CLASSE,
    "Stregone": CA_BASE_CLASSE,
    "Warlock": CA_BASE_CLASSE
};

function normalizzaTipoEquip(oggetto) {
    if (!oggetto || typeof oggetto !== "object") return "oggetto";
    const t = String(oggetto.tipo || oggetto.categoria || "").toLowerCase().trim();
    if (t.includes("armatura") || t.includes("corazza") || t.includes("veste")) return "armatura";
    if (t.includes("scudo")) return "scudo";
    if (t.includes("amuleto") || t.includes("anello") || t.includes("talismano") || t.includes("collana") || t.includes("gioiello")) return "amuleto";
    if (t.includes("arma")) return "arma";
    return "oggetto";
}

function estraiValoreCAOggetto(oggetto) {
    if (!oggetto || typeof oggetto !== "object") return 0;

    const grezzo = oggetto.bonusCA ?? oggetto.caBonus ?? oggetto.ca ?? "";
    if (typeof grezzo === "number" && !isNaN(grezzo)) {
        return Math.trunc(grezzo);
    }

    const testo = String(grezzo || "").trim();
    if (testo) {
        const matchSegno = testo.match(/[+-]?\d+/);
        if (matchSegno) {
            const num = parseInt(matchSegno[0], 10);
            if (!isNaN(num)) return num;
        }
    }

    // Fallback: se il campo CA non è valorizzato, cerca "+X CA" nella descrizione
    const desc = String(oggetto.descrizione || "");
    const matchDesc = desc.match(/([+-]\d+)\s*(?:alla\s*)?ca\b/i);
    if (matchDesc) {
        const num = parseInt(matchDesc[1], 10);
        if (!isNaN(num)) return num;
    }

    return 0;
}

export function getBaseCAClasse(classe) {
    if (!classe || !Object.prototype.hasOwnProperty.call(CA_PER_CLASSE, classe)) {
        return CA_BASE_CLASSE;
    }
    return CA_PER_CLASSE[classe];
}

export function calcolaClasseArmatura(datiPG) {
    const dati = datiPG || {};
    const baseClasse = getBaseCAClasse(dati.classe);
    const eq = (dati.equipaggiamento && typeof dati.equipaggiamento === "object") ? dati.equipaggiamento : {};

    const dettagli = [`Base ${baseClasse}`];
    let bonusTotale = 0;

    // 1. Armatura indossata
    if (eq.armatura && typeof eq.armatura === "object") {
        const caArmatura = estraiValoreCAOggetto(eq.armatura);
        if (caArmatura !== 0) {
            bonusTotale += caArmatura;
            dettagli.push(`${caArmatura >= 0 ? `+${caArmatura}` : caArmatura} (${eq.armatura.nome || "Armatura"})`);
        }
    }

    // 2. Scudo in mano secondaria (oppure oggetto con CA in armaSecondaria)
    if (eq.armaSecondaria && typeof eq.armaSecondaria === "object") {
        const tipoSec = normalizzaTipoEquip(eq.armaSecondaria);
        const caSec = estraiValoreCAOggetto(eq.armaSecondaria);
        if (tipoSec === "scudo" && caSec === 0) {
            bonusTotale += 2;
            dettagli.push(`+2 (${eq.armaSecondaria.nome || "Scudo"})`);
        } else if (caSec !== 0) {
            bonusTotale += caSec;
            dettagli.push(`${caSec >= 0 ? `+${caSec}` : caSec} (${eq.armaSecondaria.nome || "Secondaria"})`);
        }
    }

    // 3. Amuleti equipaggiati (amuleto1, amuleto2, amuleto3)
    ["amuleto1", "amuleto2", "amuleto3"].forEach((slotAmuleto, idx) => {
        const amuleto = eq[slotAmuleto];
        if (amuleto && typeof amuleto === "object") {
            const caAmuleto = estraiValoreCAOggetto(amuleto);
            if (caAmuleto !== 0) {
                bonusTotale += caAmuleto;
                dettagli.push(`${caAmuleto >= 0 ? `+${caAmuleto}` : caAmuleto} (${amuleto.nome || `Amuleto ${idx + 1}`})`);
            }
        }
    });

    const caTotale = Math.max(0, baseClasse + bonusTotale);

    return {
        ca: caTotale,
        baseClasse,
        bonusTotale,
        dettaglioTesto: dettagli.join(" ")
    };
}
