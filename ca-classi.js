// ca-classi.js - Base CA fissa a 10 per classe, Destrezza, armature, scudi e amuleti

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

function classificaCategoriaArmatura(armatura) {
    if (!armatura || typeof armatura !== "object") return "leggera";
    const testo = `${armatura.tipo || ""} ${armatura.categoria || ""} ${armatura.nome || ""} ${armatura.descrizione || ""}`.toLowerCase();

    if (
        testo.includes("pesante") ||
        testo.includes("piastre") ||
        testo.includes("corazza a piastre") ||
        testo.includes("maglia") && testo.includes("pesante")
    ) {
        return "pesante";
    }

    if (
        testo.includes("media") ||
        testo.includes("mezza") ||
        testo.includes("scaglie") ||
        testo.includes("giaco")
    ) {
        return "media";
    }

    return "leggera";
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

    const desc = String(oggetto.descrizione || "");
    const matchDesc = desc.match(/([+-]\d+)\s*(?:alla\s*)?ca\b/i);
    if (matchDesc) {
        const num = parseInt(matchDesc[1], 10);
        if (!isNaN(num)) return num;
    }

    return 0;
}

function calcolaModificatoreCaratteristica(datiPG, nomeCar) {
    if (!datiPG || !datiPG.statistiche) return 0;
    const raw = datiPG.statistiche[nomeCar];
    if (raw === undefined || raw === "") return 0;

    const baseNum = parseInt(raw, 10);
    if (isNaN(baseNum)) return 0;

    let bonusRazza = 0;
    if (datiPG.bonusCaratteristicheRazza && datiPG.bonusCaratteristicheRazza[nomeCar] !== undefined) {
        bonusRazza = parseInt(datiPG.bonusCaratteristicheRazza[nomeCar], 10) || 0;
    } else if (datiPG.scelteBoostRazza && typeof datiPG.scelteBoostRazza === "object") {
        Object.values(datiPG.scelteBoostRazza).forEach(scelta => {
            if (scelta && scelta.caratteristica === nomeCar) {
                bonusRazza += parseInt(scelta.valore, 10) || 0;
            }
        });
    }

    const bonusASI = (datiPG.bonusASI && datiPG.bonusASI[nomeCar] !== undefined)
        ? (parseInt(datiPG.bonusASI[nomeCar], 10) || 0)
        : 0;

    const totale = baseNum + bonusRazza + bonusASI;
    return Math.floor((totale - 10) / 2);
}

function formattaSegno(num) {
    return num >= 0 ? `+${num}` : `${num}`;
}

export function getBaseCAClasse(classe) {
    if (!classe || !Object.prototype.hasOwnProperty.call(CA_PER_CLASSE, classe)) {
        return CA_BASE_CLASSE;
    }
    return CA_PER_CLASSE[classe];
}

export function calcolaClasseArmatura(datiPG) {
    const dati = datiPG || {};
    const classe = dati.classe || "";
    const baseClasse = getBaseCAClasse(classe);
    const eq = (dati.equipaggiamento && typeof dati.equipaggiamento === "object") ? dati.equipaggiamento : {};

    const modDes = calcolaModificatoreCaratteristica(dati, "destrezza");
    const modCos = calcolaModificatoreCaratteristica(dati, "costituzione");
    const modSag = calcolaModificatoreCaratteristica(dati, "saggezza");

    const dettagli = [];
    let caParziale = 0;

    const armatura = (eq.armatura && typeof eq.armatura === "object") ? eq.armatura : null;
    const seconda = (eq.armaSecondaria && typeof eq.armaSecondaria === "object") ? eq.armaSecondaria : null;
    const haScudo = Boolean(seconda && normalizzaTipoEquip(seconda) === "scudo");

    if (armatura) {
        const valoreArmatura = estraiValoreCAOggetto(armatura);
        const categoriaArm = classificaCategoriaArmatura(armatura);

        // Se il valore inserito sull'armatura è <= 5 lo trattiamo come bonus relativo, altrimenti come CA base dell'armatura
        const caBaseArm = valoreArmatura > 5
            ? valoreArmatura
            : (baseClasse + valoreArmatura);

        caParziale = caBaseArm;
        dettagli.push(`${armatura.nome || "Armatura"} (${caBaseArm})`);

        if (categoriaArm === "leggera") {
            caParziale += modDes;
            dettagli.push(`${formattaSegno(modDes)} Des`);
        } else if (categoriaArm === "media") {
            const desApplicata = Math.min(2, modDes);
            caParziale += desApplicata;
            dettagli.push(`${formattaSegno(desApplicata)} Des (max +2)`);
        } else {
            dettagli.push("0 Des (pesante)");
        }
    } else {
        // Sezione senza armatura: base classe (10) + modificatore Destrezza
        caParziale = baseClasse + modDes;
        dettagli.push(`Base ${baseClasse}`);
        dettagli.push(`${formattaSegno(modDes)} Des`);

        if (classe === "Barbaro") {
            caParziale += modCos;
            dettagli.push(`${formattaSegno(modCos)} Cos`);
        } else if (classe === "Monaco" && !haScudo) {
            caParziale += modSag;
            dettagli.push(`${formattaSegno(modSag)} Sag`);
        }
    }

    // Scudo in mano secondaria (o oggetto con CA nella mano secondaria)
    if (seconda) {
        const tipoSec = normalizzaTipoEquip(seconda);
        const caSec = estraiValoreCAOggetto(seconda);
        if (tipoSec === "scudo" && caSec === 0) {
            caParziale += 2;
            dettagli.push(`+2 (${seconda.nome || "Scudo"})`);
        } else if (caSec !== 0) {
            caParziale += caSec;
            dettagli.push(`${formattaSegno(caSec)} (${seconda.nome || "Secondaria"})`);
        }
    }

    // Amuleti equipaggiati (amuleto1, amuleto2, amuleto3)
    ["amuleto1", "amuleto2", "amuleto3"].forEach((slotAmuleto, idx) => {
        const amuleto = eq[slotAmuleto];
        if (amuleto && typeof amuleto === "object") {
            const caAmuleto = estraiValoreCAOggetto(amuleto);
            if (caAmuleto !== 0) {
                caParziale += caAmuleto;
                dettagli.push(`${formattaSegno(caAmuleto)} (${amuleto.nome || `Amuleto ${idx + 1}`})`);
            }
        }
    });

    const caTotale = Math.max(0, caParziale);

    return {
        ca: caTotale,
        baseClasse,
        modDes,
        bonusTotale: caTotale - baseClasse,
        dettaglioTesto: dettagli.join(" ")
    };
}
