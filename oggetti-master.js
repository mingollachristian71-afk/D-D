// oggetti-master.js - Catalogo completo oggetti, consumabili, kit, armi, scudi, armature, amuleti

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const STORAGE_KEY_CATALOGO_CUSTOM = "dnd_catalogo_oggetti_custom_v1";
const TTL_CACHE_PG_MS = 45000;

const TAG_ARMA_SOTTOCATEGORIE = [
    "spada",
    "pugnale",
    "falcetto",
    "raffio",
    "accetta",
    "balestra",
    "cerbottana",
    "shuriken",
    "stocco",
    "falce",
    "bastone",
    "mazza",
    "giavellotto",
    "lancia",
    "arco",
    "rete",
    "maglio",
    "alabarda",
    "martello",
    "catena",
    "fionda",
    "dardo",
    "scimitarra",
    "clava"
];

const TAG_CONSENTITI = new Set([
    "armatura leggera",
    "armatura media",
    "armatura pesante",
    "scudo",
    "arma leggera",
    "arma media",
    "arma pesante",
    "amuleto",
    "consumabile",
    "reliquia",
    "artefatto",
    "bottino",
    ...TAG_ARMA_SOTTOCATEGORIE
]);

function inferisciTagSottocategoriaArma(nome = "", tipo = "", descrizione = "") {
    const t = String(tipo || "").toLowerCase();
    const h = `${nome} ${descrizione}`.toLowerCase();
    if (!t.includes("arma") && !/\b(spada|pugnale|falcetto|raffio|accetta|balestra|arbalesta|cerbottana|shuriken|stocco|falce|bastone|verga|mazza|giavellotto|lancia|arco|rete|maglio|alabarda|martello|catena|fionda|dardo|scimitarra|falchione|khopesh|sciabola|stiletto|clava|tonfa|nunchaku)\b/.test(h)) {
        return "";
    }
    if (/\b(balestra|arbalesta)\b/.test(h)) return "balestra";
    if (/\bcerbottana\b/.test(h)) return "cerbottana";
    if (/\bshuriken\b/.test(h)) return "shuriken";
    if (/\bstocco\b/.test(h)) return "stocco";
    if (/\bfalcetto\b/.test(h)) return "falcetto";
    if (/\bfalce\b/.test(h)) return "falce";
    if (/\braffio\b/.test(h)) return "raffio";
    if (/\b(accetta|ascia)\b/.test(h)) return "accetta";
    if (/\bpugnale\b/.test(h)) return "pugnale";
    if (/\b(scimitarra|falchione|khopesh|sciabola|stiletto)\b/.test(h)) return "scimitarra";
    if (/\bspada|spadone\b/.test(h)) return "spada";
    if (/\b(bastone|bordone|verga)\b/.test(h)) return "bastone";
    if (/\b(mazza|stella del mattino)\b/.test(h)) return "mazza";
    if (/\bgiavellotto\b/.test(h)) return "giavellotto";
    if (/\b(lancia|tridente)\b/.test(h)) return "lancia";
    if (/\barco\b/.test(h)) return "arco";
    if (/\brete\b/.test(h)) return "rete";
    if (/\bmaglio\b/.test(h)) return "maglio";
    if (/\balabarda\b/.test(h)) return "alabarda";
    if (/\bmartello\b/.test(h)) return "martello";
    if (/\bcatena\b/.test(h)) return "catena";
    if (/\bfionda\b/.test(h)) return "fionda";
    if (/\bdardo\b/.test(h)) return "dardo";
    if (/\b(clava|tonfa|nunchaku)\b/.test(h)) return "clava";
    return "";
}

function filtraTagAmmessi(tags = [], tipo = "", { includiCustom = false, nome = "", descrizione = "" } = {}) {
    const lista = Array.isArray(tags) ? tags : [];
    const out = [];
    const seen = new Set();

    const add = (t) => {
        const clean = String(t || "").toLowerCase().trim();
        if (!clean) return;
        const ok = TAG_CONSENTITI.has(clean) || (includiCustom && clean === "custom");
        if (ok && !seen.has(clean)) {
            seen.add(clean);
            out.push(clean);
        }
    };

    for (const t of lista) add(t);

    const tipoLow = String(tipo || "").toLowerCase();
    if (tipoLow.includes("armatura leggera")) add("armatura leggera");
    else if (tipoLow.includes("armatura media")) add("armatura media");
    else if (tipoLow.includes("armatura pesante")) add("armatura pesante");
    else if (tipoLow.includes("scudo")) add("scudo");
    else if (tipoLow.includes("arma leggera")) add("arma leggera");
    else if (tipoLow.includes("arma media")) add("arma media");
    else if (tipoLow.includes("arma pesante")) add("arma pesante");
    else if (tipoLow.includes("amuleto")) add("amuleto");
    else if (tipoLow.includes("consumabile")) add("consumabile");

    const subArma = inferisciTagSottocategoriaArma(nome, tipo, descrizione);
    if (subArma) add(subArma);

    return out;
}

const OGGETTI_INIZIALI = [
    {
        "id": "razioni",
        "nome": "Razioni",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "1 MO",
        "vendita": "5 MA",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 5 MA",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Sostentamento per 1 giorno di viaggio."
    },
    {
        "id": "sacca_biliare_tossica",
        "nome": "Sacca Biliare Tossica",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "6 MO",
        "vendita": "3 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 3 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Applica un veleno base da contatto o ferita con Kit Velenaro (+1d4 danni da Veleno sul prossimo colpo a segno)."
    },
    {
        "id": "pozione_guarigione_minore",
        "nome": "Pozione di Guarigione Minore",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "curativo",
        "curaPF": 8,
        "peso": 0.5,
        "costo": "25 MO",
        "vendita": "12 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione Bonus o Azione recupera 8."
    },
    {
        "id": "pozione_guarigione_media",
        "nome": "Pozione di Guarigione Media",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "curativo",
        "curaPF": 18,
        "peso": 0.5,
        "costo": "75 MO",
        "vendita": "37 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 37 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 18."
    },
    {
        "id": "pozione_guarigione_grande",
        "nome": "Pozione di Guarigione Grande",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "curativo",
        "curaPF": 32,
        "peso": 0.5,
        "costo": "110 MO",
        "vendita": "55 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 55 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 32."
    },
    {
        "id": "pozione_respiro_astrale",
        "nome": "Pozione di Respiro Astrale",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "40 MO",
        "vendita": "20 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 20 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione permette di respirare sott'acqua o in aree miasmatiche per 1 ora."
    },
    {
        "id": "boccetta_acido_concentrato",
        "nome": "Boccetta di Acido Concentrato",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "20 MO",
        "vendita": "10 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 10 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Fiala da lancio (gittata 6/18m): 2d6 danni da Acido a un bersaglio."
    },
    {
        "id": "boccetta_polvere_pirofagica",
        "nome": "Boccetta di Polvere Pirofagica",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "20 MO",
        "vendita": "10 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 10 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Innesco/bomba incendiaria da lancio (gittata 6/18m): 2d6 danni da Fuoco in area di 1,5m."
    },
    {
        "id": "aculei_incandescenti",
        "nome": "Aculei Incandescenti",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "20 MO (cad.)",
        "vendita": "10 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 10 MO (cad.)",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Proiettile/componente incendiario usa-e-getta: aggiunge +1d6 danni da Fuoco a un colpo a segno."
    },
    {
        "id": "antitossina_lande",
        "nome": "Antitossina delle Lande",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione cura la condizione Avvelenato e concede Vantaggio ai TS contro veleni per 1 ora."
    },
    {
        "id": "dardi_pesanti_perfetti_50",
        "nome": "Dardi Pesanti perfetti (50x)",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.5,
        "costo": "50 MO (lotto)",
        "vendita": "25 MO (lotto)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 25 MO (lotto)",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Munizioni di precisione per balestre pesanti o macchine d'assedio (+1 al tiro per colpire)."
    },
    {
        "id": "unguento_rammendo_rapido",
        "nome": "Unguento di Rammendo Rapido",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "55 MO",
        "vendita": "27 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 27 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Applicato in 1 minuto su un'armatura o arma non magica danneggiata, rimuove 1 livello di usura o penalità temporanea."
    },
    {
        "id": "boccette_acido_corrosivo_naturale",
        "nome": "Boccette di Acido Corrosivo Naturale",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "60 MO (cad.)",
        "vendita": "30 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 30 MO (cad.)",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Fiala o applicazione corrosiva: 3d6 danni da Acido oppure scioglie barriere/serrature non magiche."
    },
    {
        "id": "pozione_celerita_breve",
        "nome": "Pozione di Celerità Breve",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "90 MO",
        "vendita": "45 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 45 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione Bonus aumenta la velocità di +6m per 3 round e concede +1 CA contro attacchi a distanza."
    },
    {
        "id": "elisir_visione_notturna",
        "nome": "Elisir di Visione Notturna",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "100 MO",
        "vendita": "50 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 50 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Concede Scurovisione fino a 18m (o estende quella esistente di 9m) per 2 ore."
    },
    {
        "id": "pozione_guarigione_superiore",
        "nome": "Pozione di Guarigione Superiore",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "curativo",
        "curaPF": 14,
        "peso": 0.5,
        "costo": "150 MO",
        "vendita": "75 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 75 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 4d4 + 4 PF."
    },
    {
        "id": "veleno_echidna_concentrato",
        "nome": "Veleno di Echidna Concentrato",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "180 MO",
        "vendita": "90 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 90 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Veleno militare letale (1 dose): +3d6 danni da Veleno e TS Costituzione o Avvelenato per 1 minuto."
    },
    {
        "id": "fiala_nebbia_miasmatica",
        "nome": "Fiala di Nebbia Miasmatica",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "120 MO",
        "vendita": "60 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 60 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Lanciata (gittata 9m) crea una nube di 3m per 2 round: area pesantemente oscurata e 1d6 danni da Veleno a chi inizia il turno dentro."
    },
    {
        "id": "carica_voltana_monouso",
        "nome": "Carica Voltana Monouso",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "140 MO",
        "vendita": "70 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 70 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Applicata come Azione Bonus a un'arma: i prossimi 2 colpi a segno infliggono +1d8 danni da Fulmine."
    },
    {
        "id": "elisir_tempra_divina",
        "nome": "Elisir di Tempra Divina",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "240 MO",
        "vendita": "120 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 120 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Concede 2d6 + 4 PF Temporanei per 10 minuti e riduce di 1 i danni fisici non magici subiti (1/turno)."
    },
    {
        "id": "pozione_guarigione_suprema",
        "nome": "Pozione di Guarigione Suprema",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "curativo",
        "curaPF": 28,
        "peso": 0.5,
        "costo": "450 MO",
        "vendita": "225 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 225 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 8d4 + 8 PF."
    },
    {
        "id": "fiala_essenza_liminale",
        "nome": "Fiala di Essenza Liminale",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "800 MO",
        "vendita": "400 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 400 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione stabilizza una creatura a 0 PF e le concede 3d6 PF Temporanei; in alternativa, versata su un rituale, riduce il tempo di lancio di 1 passo."
    },
    {
        "id": "torcia_resina_catramata",
        "nome": "Torcia di Resina Catramata",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "5 MO",
        "vendita": "2 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 2 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Brucia per 2 ore illuminando 9m/18m; se usata come arma improvvisata in mischia infligge 1d4 danni da Fuoco."
    },
    {
        "id": "benda_alchemica_antisettica",
        "nome": "Benda Alchemica Antisettica",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "15 MO",
        "vendita": "7 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 7 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione stabilizza una creatura a 0 PF e le concede 1d4 PF Temporanei (non cumulabili con altre bende)."
    },
    {
        "id": "fiala_grasso_incendiario",
        "nome": "Fiala di Grasso Incendiario",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Lanciata (gittata 6/18m) cosparge un'area di 3m: terreno difficile per 2 round e +1d6 danni da Fuoco extra se incendiata."
    },
    {
        "id": "siero_adrenalina_legione",
        "nome": "Siero d'Adrenalina della Legione",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "75 MO",
        "vendita": "37 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 37 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione Bonus concede +2 ai tiri per colpire in mischia per 1 round, ma a fine effetto subisci 1d4 danni da affaticamento (non letali)."
    },
    {
        "id": "inalatore_spore_purificate",
        "nome": "Inalatore di Spore Purificate",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "85 MO",
        "vendita": "42 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 42 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione rimuove la condizione Spaventato o Confuso (se dovuta a tossine/illusioni) e concede +1 a Saggezza per 10 minuti."
    },
    {
        "id": "bomba_criogenica_frammentazione",
        "nome": "Bomba Criogenica a Frammentazione",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "130 MO",
        "vendita": "65 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 65 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Lanciata (gittata 6/18m): 2d8 danni da Freddo in un raggio di 3m e riduce di 3m la velocità di chi fallisce il TS Costituzione per 1 round."
    },
    {
        "id": "elisir_eco_sonoro",
        "nome": "Elisir di Eco Sonoro",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "160 MO",
        "vendita": "80 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 80 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Per 10 minuti i tuoi attacchi a distanza o canti possono rimbalzare su una superficie entro 9m per ignorare Copertura Moderata."
    },
    {
        "id": "polvere_sbarramento_astrale",
        "nome": "Polvere di Sbarramento Astrale",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "220 MO",
        "vendita": "110 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 110 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Dispersa come Azione in un'area di 3m: crea una barriera temporanea di 1 round che riduce di 3 i danni da proiettili e incantesimi a distanza che la attraversano."
    },
    {
        "id": "cristallo_carica_radiosa",
        "nome": "Cristallo di Carica Radiosa",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "320 MO",
        "vendita": "160 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 160 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Frantumato come Azione Bonus su un'arma: i prossimi 3 colpi a segno infliggono +1d6 danni Radiosi extra (raddoppiati contro non morti o creature corrotte)."
    },
    {
        "id": "fiala_sangue_confine",
        "nome": "Fiala di Sangue del Confine",
        "tipo": "Consumabile",
        "tags": ["consumabile"],
        "effettoTipo": "curativo",
        "curaPF": 21,
        "peso": 0.3,
        "costo": "950 MO",
        "vendita": "475 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 475 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Bevuta come Azione recupera 6d6 PF e ricarica 1 utilizzo esaurito di un'abilità a Riposo Breve; a Riposo Lungo il Master può assegnare un tratto narrativo di risonanza."
    },
    {
        "id": "kit_velenaro",
        "nome": "Kit Velenaro",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza nel kit (non esclusivo dell'Artefice)",
        "variantiCrafting": "(1) 4 Sacche Biliari Tossiche + 2 Spore Allucinogene intatte (1–11); (2) 2 Zanne di Piaga + 1 Ghiandola Acida Integra (5–44); (3) 1 Veleno di Echidna Concentrato (36)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Competenza nel kit (non esclusivo dell'Artefice)",
        "comeOttenere": "Crafting: (1) 4 Sacche Biliari Tossiche + 2 Spore Allucinogene intatte (1–11); (2) 2 Zanne di Piaga + 1 Ghiandola Acida Integra (5–44); (3) 1 Veleno di Echidna Concentrato (36)",
        "descrizione": "Applica e distilla veleni da contatto, inalazione o ferita."
    },
    {
        "id": "kit_bomba_alchemica_incendiaria",
        "nome": "Kit Bomba Alchemica / Incendiaria",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 4 Boccette di Polvere Pirofagica + 2 Essenze di Cenere Calda (14–15); (2) 3 Frammenti di Magma Solidificato + 2 Aculei Incandescenti (29–45); (3) 1 Cuore di Magma Intatto (32)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 4 Boccette di Polvere Pirofagica + 2 Essenze di Cenere Calda (14–15); (2) 3 Frammenti di Magma Solidificato + 2 Aculei Incandescenti (29–45); (3) 1 Cuore di Magma Intatto (32)",
        "descrizione": "Assembla inneschi incendiari e cariche esplosive a corto raggio."
    },
    {
        "id": "kit_corrosivo_neutralizzante",
        "nome": "Kit Corrosivo / Neutralizzante",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 4 Ghiandole Acide Integre + 2 Boccette di Acido Concentrato (5–23); (2) 2 Boccette di Acido Corrosivo Naturale + 1 Linfa Acida Purificabile (34–41); (3) 2 Linfe Acide Purificabili",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 4 Ghiandole Acide Integre + 2 Boccette di Acido Concentrato (5–23); (2) 2 Boccette di Acido Corrosivo Naturale + 1 Linfa Acida Purificabile (34–41); (3) 2 Linfe Acide Purificabili",
        "descrizione": "Prepara fiale d'acido, neutralizzanti o soluzioni per sciogliere barriere."
    },
    {
        "id": "kit_criogenico_conservazione",
        "nome": "Kit Criogenico / Conservazione",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 5 Schegge di Ghiaccio Eterno (21); (2) 2 Cuori di Ghiaccio Astrale + 1 Zanna di Ghiaccio Eterno (26–35); (3) 1 Cuore del Gelo Assoluto o 1 Zanna d'Ossidiana Glaciale (54)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 5 Schegge di Ghiaccio Eterno (21); (2) 2 Cuori di Ghiaccio Astrale + 1 Zanna di Ghiaccio Eterno (26–35); (3) 1 Cuore del Gelo Assoluto o 1 Zanna d'Ossidiana Glaciale (54)",
        "descrizione": "Conserva campioni organici, pozioni o incantamenti di freddo."
    },
    {
        "id": "kit_elettrico_accumulatori",
        "nome": "Kit Elettrico / Accumulatori",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza tecnica/strumenti o Artefice",
        "variantiCrafting": "(1) 4 Scintille Condensate in Boccetta + 2 Batterie di Luce Fusa (19–27); (2) 2 Piume Conduttive di Vespera + 1 Ghiandola Elettrica (33); (3) 2 Cristalli Voltani Puri (47)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Competenza tecnica/strumenti o Artefice",
        "comeOttenere": "Crafting: (1) 4 Scintille Condensate in Boccetta + 2 Batterie di Luce Fusa (19–27); (2) 2 Piume Conduttive di Vespera + 1 Ghiandola Elettrica (33); (3) 2 Cristalli Voltani Puri (47)",
        "descrizione": "Realizza cariche per trappole, armi elettrificate e dispositivi a energia."
    },
    {
        "id": "kit_alchemico_miasmatico",
        "nome": "Kit Alchemico / Miasmatico",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 4 Nuclei di Fango Alchemico + 2 Polveri di Etere Necrotico (7–30); (2) 2 Essenze di Miasma Puro + 1 Ghiandola Miasmatica Integrata (28–49); (3) 1 Caldaia Alchemica + 1 Essenza di Notte Liquida o 1 Nucleo Genetico della Spaccatura (37–57)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 4 Nuclei di Fango Alchemico + 2 Polveri di Etere Necrotico (7–30); (2) 2 Essenze di Miasma Puro + 1 Ghiandola Miasmatica Integrata (28–49); (3) 1 Caldaia Alchemica + 1 Essenza di Notte Liquida o 1 Nucleo Genetico della Spaccatura (37–57)",
        "descrizione": "Distilla nubi tossiche, filtri e unità di pressione o vapore."
    },
    {
        "id": "kit_medico_chirurgico",
        "nome": "Kit Medico / Chirurgico",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza in Medicina o kit da erborista/chirurgo",
        "variantiCrafting": "(1) 2 Attrezzi da Cerusico + 5 Razioni (10–18); (2) 2 Attrezzi da Cerusico + 1 Linfa Acida Purificabile (41); (3) 1 Cuore Rigenerativo (44)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Competenza in Medicina o kit da erborista/chirurgo",
        "comeOttenere": "Crafting: (1) 2 Attrezzi da Cerusico + 5 Razioni (10–18); (2) 2 Attrezzi da Cerusico + 1 Linfa Acida Purificabile (41); (3) 1 Cuore Rigenerativo (44)",
        "descrizione": "Esegue suture, chirurgia avanzata, unguenti o elisir rigenerativi."
    },
    {
        "id": "kit_forgiatura_armeria",
        "nome": "Kit Forgiatura e Armeria",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Strumenti da fabbro o Artefice",
        "variantiCrafting": "(1) 5 Denti d'Ossidiana + 4 Piastre di Chitina Grezza + 2 Artigli affilati (1–8); (2) 3 Lingotti di Ferro Astrale Fuso + 2 Zanne di Piombo fuso + 1 Cuore di Legno Astrale (32–41); (3) 2 Frammenti di Roccia Astrale o 1 Incudine tascabile di Sven (51–52)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Strumenti da fabbro o Artefice",
        "comeOttenere": "Crafting: (1) 5 Denti d'Ossidiana + 4 Piastre di Chitina Grezza + 2 Artigli affilati (1–8); (2) 3 Lingotti di Ferro Astrale Fuso + 2 Zanne di Piombo fuso + 1 Cuore di Legno Astrale (32–41); (3) 2 Frammenti di Roccia Astrale o 1 Incudine tascabile di Sven (51–52)",
        "descrizione": "Ripara, innesta componenti su armi/armature e potenzia fino a +2."
    },
    {
        "id": "kit_costrutti_automa",
        "nome": "Kit Costrutti e Automa",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Strumenti da falegname/fabbro o Artefice",
        "variantiCrafting": "(1) 4 Ingranaggi d'Acciaio Armonico + 2 Cristalli di Terra Fusa (2–19); (2) 3 Ingranaggi in Bronzo Armonico + 1 Cuore di Pietra Magica (16–37); (3) 2 Nuclei di Mercurio Liquido + 1 Caldaia Alchemica (37–40)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Strumenti da falegname/fabbro o Artefice",
        "comeOttenere": "Crafting: (1) 4 Ingranaggi d'Acciaio Armonico + 2 Cristalli di Terra Fusa (2–19); (2) 3 Ingranaggi in Bronzo Armonico + 1 Cuore di Pietra Magica (16–37); (3) 2 Nuclei di Mercurio Liquido + 1 Caldaia Alchemica (37–40)",
        "descrizione": "Assembla e ripara costrutti, serrature complesse e meccanismi di precisione."
    },
    {
        "id": "kit_rituale_astrale",
        "nome": "Kit Rituale / Astrale",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Conoscenza arcana/rituale o Artefice",
        "variantiCrafting": "(1) 4 Polveri di Etere Astrale + 3 Piume di Cristallo Astrale (8–31); (2) 2 Occhi di Basilisco integri + 1 Cervello Astrale Cristallizzato (34–42); (3) 1 Essenza Incorrotta del Confine o 1 Frammento di Falce Astrale (55)",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Conoscenza arcana/rituale o Artefice",
        "comeOttenere": "Crafting: (1) 4 Polveri di Etere Astrale + 3 Piume di Cristallo Astrale (8–31); (2) 2 Occhi di Basilisco integri + 1 Cervello Astrale Cristallizzato (34–42); (3) 1 Essenza Incorrotta del Confine o 1 Frammento di Falce Astrale (55)",
        "descrizione": "Prepara focus, lenti, rituali liminali o ricerche sulle mutazioni."
    },
    {
        "id": "kit_munizioni_balistica",
        "nome": "Kit Munizioni e Balistica",
        "tipo": "Kit",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Strumenti da intagliatore/fabbrica o Artefice",
        "variantiCrafting": "(1) 1 lotto Dardi Pesanti perfetti (50x) + 4 Aculei Incandescenti (37–45); (2) 3 Piume Conduttive di Vespera + 2 Piume di Cristallo Astrale (8–33); (3) 4 Aculei Incandescenti",
        "ca": 0,
        "danno": "",
        "proprieta": "Requisito: Strumenti da intagliatore/fabbrica o Artefice",
        "comeOttenere": "Crafting: (1) 1 lotto Dardi Pesanti perfetti (50x) + 4 Aculei Incandescenti (37–45); (2) 3 Piume Conduttive di Vespera + 2 Piume di Cristallo Astrale (8–33); (3) 4 Aculei Incandescenti",
        "descrizione": "Assembla dardi, proiettili incendiari o frecce speciali."
    },
    {
        "id": "dente_ossidiana",
        "nome": "Dente d'Ossidiana",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "2 MO",
        "vendita": "1 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 1 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Trofeo o componente grezzo per armi e alchimia."
    },
    {
        "id": "elmo_infranto_soldato",
        "nome": "Elmo Infranto da Soldato",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.5,
        "costo": "2 MO",
        "vendita": "1 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 1 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Cimelio o rottame da collezione/fusione."
    },
    {
        "id": "zanna_frattura",
        "nome": "Zanna della Frattura",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "2 MO",
        "vendita": "1 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 1 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente per rituali o armi necrotiche minori."
    },
    {
        "id": "cristallo_terra_fusa",
        "nome": "Cristallo di Terra Fusa",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "4 MO",
        "vendita": "2 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 2 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente minerario o catalizzatore minore."
    },
    {
        "id": "piastre_chitina_grezza",
        "nome": "Piastre di Chitina Grezza",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.8,
        "costo": "4 MO (cad.)",
        "vendita": "2 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 2 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale per artigianato o rinforzo leggero."
    },
    {
        "id": "orecchie_secche",
        "nome": "Orecchie secche",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "—",
        "vendita": "5 MA",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 5 MA",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Trofeo o prova di taglia; non vendibile nei negozi ordinari."
    },
    {
        "id": "ghiandola_acida_integra",
        "nome": "Ghiandola Acida Integra",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "10 MO",
        "vendita": "5 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 5 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente alchemico per fiale d'acido o neutralizzanti."
    },
    {
        "id": "schegge_ghiaccio_eterno",
        "nome": "Schegge di Ghiaccio Eterno",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "10 MO (cad.)",
        "vendita": "5 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 5 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente alchemico per effetti di freddo o conservazione."
    },
    {
        "id": "pelliccia_contaminata",
        "nome": "Pelliccia Contaminata",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.2,
        "costo": "10 MO",
        "vendita": "5 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 5 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale conciario contaminato; richiede purificazione per capi sicuri."
    },
    {
        "id": "spore_allucinogene_intatte",
        "nome": "Spore Allucinogene intatte",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "16 MO (cad.)",
        "vendita": "8 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 8 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Base per pozioni disorientanti o veleni inalabili."
    },
    {
        "id": "appunti_mostri",
        "nome": "Appunti sui mostri",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "20 MO",
        "vendita": "10 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 10 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Informazioni su punti deboli e abitudini delle creature della Frattura."
    },
    {
        "id": "frammenti_magma_solidificato",
        "nome": "Frammenti di Magma Solidificato",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.7,
        "costo": "20 MO (cad.)",
        "vendita": "10 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 10 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale vulcanico per forgiatura o catalizzatori di fuoco."
    },
    {
        "id": "essenza_cenere_calda",
        "nome": "Essenza di Cenere Calda",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "24 MO",
        "vendita": "12 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per forgiatura termica o incantesimi di fuoco."
    },
    {
        "id": "secrezione_adesiva",
        "nome": "Secrezione Adesiva",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "24 MO",
        "vendita": "12 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Colla ad alta tenuta o trappola/rallentamento improvvisato."
    },
    {
        "id": "nucleo_fango_alchemico",
        "nome": "Nucleo di Fango Alchemico",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "24 MO",
        "vendita": "12 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Base per argille sigillanti, costrutti minori o filtri."
    },
    {
        "id": "attrezzi_cerusico",
        "nome": "Attrezzi da Cerusico",
        "tipo": "Oggetto",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Strumenti per chirurgia, medicina avanzata e suture."
    },
    {
        "id": "ingranaggi_acciaio_armonico",
        "nome": "Ingranaggi d'Acciaio Armonico",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "30 MO (cad.)",
        "vendita": "15 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 15 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componenti di precisione per riparazioni o costrutti."
    },
    {
        "id": "polvere_etere_necrotico",
        "nome": "Polvere di Etere Necrotico",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per incantesimi, pozioni necrotiche o bombe spettrali."
    },
    {
        "id": "cuore_ghiaccio_astrale",
        "nome": "Cuore di Ghiaccio Astrale",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Nucleo criogenico per incantamenti o pozioni di resistenza."
    },
    {
        "id": "scintilla_condensata_boccetta",
        "nome": "Scintilla Condensata in Boccetta",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Accumulo elettrico per inneschi, trappole o armi a carica."
    },
    {
        "id": "essenza_miasma_puro",
        "nome": "Essenza di Miasma Puro",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente tossico/necrotico per distillazioni avanzate."
    },
    {
        "id": "piume_cristallo_astrale",
        "nome": "Piume di Cristallo Astrale",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "40 MO (cad.)",
        "vendita": "20 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 20 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente per incantamenti a distanza, frecce o focus arcani."
    },
    {
        "id": "gemma_intatta",
        "nome": "Gemma intatta",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Pietra preziosa non corrosa; valore commerciale o incastonatura."
    },
    {
        "id": "cuore_pietra_magica",
        "nome": "Cuore di Pietra Magica",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.2,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Nucleo per costrutti, trappole o vendita a studiosi."
    },
    {
        "id": "note_alchemiche",
        "nome": "Note Alchemiche",
        "tipo": "Oggetto",
        "tags": [],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Ricette e formule; sblocca bonus o progetti di creazione."
    },
    {
        "id": "piume_conduttive_vespera",
        "nome": "Piume Conduttive di Vespera",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "50 MO (cad.)",
        "vendita": "25 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 25 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componenti per frecce, aste elettrificate o parafulmini."
    },
    {
        "id": "batteria_luce_fusa",
        "nome": "Batteria di Luce Fusa",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "60 MO",
        "vendita": "30 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 30 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Fonte energetica per dispositivi o armi arcane (cariche limitate)."
    },
    {
        "id": "zanne_piombo_fuso",
        "nome": "Zanne di Piombo fuso",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.9,
        "costo": "60 MO (cad.)",
        "vendita": "30 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 30 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale per appesantire armi o schermature."
    },
    {
        "id": "zanne_piaga",
        "nome": "Zanne di Piaga",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "60 MO (cad.)",
        "vendita": "30 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 30 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Trofeo o materiale per armi e veleni."
    },
    {
        "id": "essenza_notte_liquida",
        "nome": "Essenza di Notte Liquida",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "70 MO",
        "vendita": "35 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 35 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per elisir d'oscurità, occultamento o illusioni."
    },
    {
        "id": "nucleo_carne_maledetta",
        "nome": "Nucleo di Carne Maledetta",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.7,
        "costo": "80 MO",
        "vendita": "40 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 40 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente proibito per alchimia o negromanzia ad alto rischio."
    },
    {
        "id": "polvere_etere_astrale",
        "nome": "Polvere di Etere Astrale",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "80 MO",
        "vendita": "40 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 40 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per rituali astrali, teletrasporto o dissoluzione."
    },
    {
        "id": "linfa_acida_purificabile",
        "nome": "Linfa Acida Purificabile",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "80 MO (cad.)",
        "vendita": "40 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 40 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Se purificata diventa elisir/reagente; grezza è corrosiva."
    },
    {
        "id": "ingranaggi_bronzo_armonico",
        "nome": "Ingranaggi in Bronzo Armonico",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "80 MO (cad.)",
        "vendita": "40 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 40 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Ricambi per automi, serrature complesse o artiglieria."
    },
    {
        "id": "ghiandola_elettrica",
        "nome": "Ghiandola Elettrica",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "100 MO",
        "vendita": "50 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 50 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Organo organico ad alta carica per armi o trappole."
    },
    {
        "id": "lingotti_ferro_astrale_fuso",
        "nome": "Lingotti di Ferro Astrale Fuso",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.5,
        "costo": "100 MO (cad.)",
        "vendita": "50 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 50 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Metallo pregiato per armi o armature di qualità superiore."
    },
    {
        "id": "cuori_legno_astrale",
        "nome": "Cuori di Legno Astrale",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "100 MO (cad.)",
        "vendita": "50 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 50 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Legname magico per bastoni, archi o scudi."
    },
    {
        "id": "essenza_suono_cristallizzato",
        "nome": "Essenza di Suono Cristallizzato",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "120 MO",
        "vendita": "60 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 60 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente sonoro per granate o incantesimi d'urto."
    },
    {
        "id": "caldaia_alchemica",
        "nome": "Caldaia Alchemica",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 4.0,
        "costo": "120 MO",
        "vendita": "60 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 60 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Unità di pressione/vapore per laboratori o macchine."
    },
    {
        "id": "occhio_basilisco_integro",
        "nome": "Occhio di Basilisco integro",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "150 MO",
        "vendita": "75 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 75 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente raro per lenti, maledizioni o studi arcani."
    },
    {
        "id": "cuore_magma_intatto",
        "nome": "Cuore di Magma Intatto",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.2,
        "costo": "160 MO",
        "vendita": "80 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 80 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Fonte termica concentrata per forgiatura o detonazioni."
    },
    {
        "id": "cristalli_voltani_puri",
        "nome": "Cristalli Voltani Puri",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "160 MO (cad.)",
        "vendita": "80 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 80 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Accumulatori d'energia elettrica ad alta capacità."
    },
    {
        "id": "ghiandola_miasmatica_integrata",
        "nome": "Ghiandola Miasmatica Integrata",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "160 MO",
        "vendita": "80 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 80 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Serbatoio alchemico per nubi tossiche o neutralizzanti."
    },
    {
        "id": "nucleo_mercurio_liquido",
        "nome": "Nucleo di Mercurio Liquido",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "200 MO",
        "vendita": "100 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 100 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Metallo liquido per trasmutazioni o alchimia superiore."
    },
    {
        "id": "cuori_elementali_puri",
        "nome": "Cuori Elementali Puri",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.8,
        "costo": "200 MO (cad.)",
        "vendita": "100 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 100 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagenti supremi per forgiature o incantesimi elementali."
    },
    {
        "id": "cervello_astrale_cristallizzato",
        "nome": "Cervello Astrale Cristallizzato",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.7,
        "costo": "300 MO",
        "vendita": "150 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 150 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente raro per artefatti o ricerche sull'abominio."
    },
    {
        "id": "frammenti_roccia_astrale",
        "nome": "Frammenti di Roccia Astrale",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.8,
        "costo": "300 MO (cad.)",
        "vendita": "150 MO (cad.)",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 150 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Minerali cosmici per forgiatura epica o ricerca."
    },
    {
        "id": "cuore_rigenerativo",
        "nome": "Cuore Rigenerativo",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.9,
        "costo": "500 MO",
        "vendita": "250 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 250 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente d'élite per speziali (pozioni/ungenti rigenerativi)."
    },
    {
        "id": "essenza_incorrotta_confine",
        "nome": "Essenza Incorrotta del Confine",
        "tipo": "Oggetto",
        "tags": ["bottino"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "Unico",
        "vendita": "1.500 MO",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: 1.500 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente divino/liminale per rituali estremi."
    },
    {
        "id": "nucleo_genetico_spaccatura",
        "nome": "Nucleo Genetico della Spaccatura",
        "tipo": "Oggetto",
        "tags": ["bottino", "artefatto"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "Unico",
        "vendita": "Non in vendita",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: Non in vendita",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Artefatto alchemico di valore inestimabile (mutazioni/ricerca)."
    },
    {
        "id": "incudine_tascabile_sven",
        "nome": "Incudine tascabile di Sven",
        "tipo": "Oggetto",
        "tags": ["artefatto"],
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Unico",
        "vendita": "Non in vendita",
        "ca": 0,
        "danno": "",
        "proprieta": "Vendita: Non in vendita",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Artefatto da forgiatura per creare o potenziare armi fino a +2."
    },

    // --- 1. ARMATURE LEGGERE ---
    { "id": "vesti_semplici_tessuto", "nome": "Vesti Semplici di Tessuto", "tipo": "Armatura Leggera", "tags": ["armatura leggera"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "2 MO", "vendita": "1 MO", "ca": 10, "danno": "", "proprieta": "CA: 10 + Mod. Destrezza | Nessuna penalità alla magia", "comeOttenere": "Empori o mercanti.", "descrizione": "CA: 10 + Mod. Destrezza. Leggerissime, nessuna protezione reale." },
    { "id": "abiti_imbottiti_rinforzati", "nome": "Abiti Imbottiti Rinforzati", "tipo": "Armatura Leggera", "tags": ["armatura leggera"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.0, "costo": "5 MO", "vendita": "2 MO", "ca": 11, "danno": "", "proprieta": "CA: 11 + Mod. Destrezza | Svantaggio a Furtività", "comeOttenere": "Empori o mercanti.", "descrizione": "CA: 11 + Mod. Destrezza. Strati di tessuto e lana grezza." },
    { "id": "giubba_cuoio_bollito", "nome": "Giubba di Cuoio Bollito", "tipo": "Armatura Leggera", "tags": ["armatura leggera"], "effettoTipo": "altro", "curaPF": 0, "peso": 5.0, "costo": "10 MO", "vendita": "5 MO", "ca": 11, "danno": "", "proprieta": "CA: 11 + Mod. Destrezza", "comeOttenere": "Empori o mercanti.", "descrizione": "CA: 11 + Mod. Destrezza. Cuoio irrigidito a caldo senza perdere flessibilità." },
    { "id": "armatura_cuoio_borchiato", "nome": "Armatura in Cuoio Borchiato", "tipo": "Armatura Leggera", "tags": ["armatura leggera"], "effettoTipo": "altro", "curaPF": 0, "peso": 6.0, "costo": "45 MO", "vendita": "22 MO", "ca": 12, "danno": "", "proprieta": "CA: 12 + Mod. Destrezza", "comeOttenere": "Empori o mercanti.", "descrizione": "CA: 12 + Mod. Destrezza. Borchie metalliche nei punti chiave contro fendenti leggeri." },
    { "id": "giubba_predatore_zone_contaminate", "nome": "Giubba del Predatore delle Zone Contaminate", "tipo": "Armatura Leggera", "tags": ["armatura leggera", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 5.5, "costo": "75 MO", "vendita": "37 MO", "ca": 12, "danno": "", "proprieta": "CA: 12 + Mod. Destrezza | +1 TS contro i veleni", "comeOttenere": "Empori o bottino.", "descrizione": "CA: 12 + Mod. Destrezza. Resine alchemiche contro i miasmi acidi." },
    { "id": "corpetto_cuoio_intarsiato_elfico", "nome": "Corpetto di Cuoio Intarsiato (Stile Elfico)", "tipo": "Armatura Leggera", "tags": ["armatura leggera", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.5, "costo": "120 MO", "vendita": "60 MO", "ca": 13, "danno": "", "proprieta": "CA: 13 + Mod. Destrezza | Nessun limite alla Destrezza", "comeOttenere": "Mercanti elfici o bottino.", "descrizione": "CA: 13 + Mod. Destrezza. Flessibilità totale per classi agili." },
    { "id": "vesti_ombra_selia", "nome": "Vesti d'Ombra di Selia", "tipo": "Armatura Leggera", "tags": ["armatura leggera", "reliquia", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "250 MO", "vendita": "125 MO", "ca": 13, "danno": "", "proprieta": "CA: 13 + Mod. Destrezza | +2 Furtività in Penombra/Oscurità", "comeOttenere": "Reliquia o bottino.", "descrizione": "CA: 13 + Mod. Destrezza. Bonus furtivo condizionato all'illuminazione." },
    { "id": "brigantina_leggera", "nome": "Brigantina Leggera", "tipo": "Armatura Leggera", "tags": ["armatura leggera"], "effettoTipo": "altro", "curaPF": 0, "peso": 9.0, "costo": "200 MO", "vendita": "100 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 + Mod. Destrezza (max +2) | Svantaggio a Furtività", "comeOttenere": "Armerie.", "descrizione": "CA: 14 + Mod. Destrezza (max +2). Piccole piastre d'acciaio cucite su pelle." },
    { "id": "armatura_chitina_mostro", "nome": "Armatura di Chitina di Mostro", "tipo": "Armatura Leggera", "tags": ["armatura leggera", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 8.0, "costo": "350 MO", "vendita": "175 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 + Mod. Destrezza (max +2) | Resistenza Acido ridotta di 2", "comeOttenere": "Bottino o forgiatura.", "descrizione": "CA: 14 + Mod. Destrezza (max +2). Corazza ricavata da aberrazioni della Grande Guerra." },
    { "id": "vesti_astrali_oracolo", "nome": "Vesti Astrali dell'Oracolo", "tipo": "Armatura Leggera", "tags": ["armatura leggera", "reliquia", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "600 MO", "vendita": "300 MO", "ca": 15, "danno": "", "proprieta": "CA: 15 + Mod. Destrezza (max +2) | Legame Eredità Divina", "comeOttenere": "Reliquia o bottino.", "descrizione": "CA: 15 + Mod. Destrezza (max +2). Quando attivi PF Temporanei, la CA aumenta di un ulteriore +1." },
    { "id": "pelle_serpente_ombra", "nome": "Pelle di Serpente d'Ombra (bottino)", "tipo": "Armatura Leggera", "tags": ["armatura leggera", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "15 MO", "vendita": "7 MO", "ca": 11, "danno": "", "proprieta": "CA: 11 + Mod. Destrezza | +1 Furtività in Oscurità", "comeOttenere": "Bottino.", "descrizione": "CA: 11 + Mod. Destrezza. Pelle scura e flessibile adatta per mantelli o armature leggere orientate alla furtività." },
    { "id": "pelle_ombra_vivente", "nome": "Pelle di Ombra Vivente (bottino)", "tipo": "Armatura Leggera", "tags": ["armatura leggera", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "120 MO", "vendita": "60 MO", "ca": 13, "danno": "", "proprieta": "CA: 13 + Mod. Destrezza | +1 Furtività in Penombra/Oscurità", "comeOttenere": "Bottino.", "descrizione": "CA: 13 + Mod. Destrezza. Mantello o armatura leggera reattiva che sfuma i contorni nell'ombra." },

    // --- 2. ARMATURE MEDIE ---
    { "id": "giaco_maglia_leggero", "nome": "Giaco di Maglia Leggero", "tipo": "Armatura Media", "tags": ["armatura media"], "effettoTipo": "altro", "curaPF": 0, "peso": 10.0, "costo": "50 MO", "vendita": "25 MO", "ca": 13, "danno": "", "proprieta": "CA: 13 + Mod. Destrezza (max +2)", "comeOttenere": "Armerie.", "descrizione": "CA: 13 + Mod. Destrezza (max +2). Anelli metallici intrecciati su tunica spessa." },
    { "id": "corazza_scaglie", "nome": "Corazza di Scaglie", "tipo": "Armatura Media", "tags": ["armatura media"], "effettoTipo": "altro", "curaPF": 0, "peso": 20.0, "costo": "50 MO", "vendita": "25 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 + Mod. Destrezza (max +2) | Svantaggio a Furtività", "comeOttenere": "Armerie.", "descrizione": "CA: 14 + Mod. Destrezza (max +2). Scaglie sovrapposte come pigne." },
    { "id": "pettorina_acciaio", "nome": "Pettorina d'Acciaio", "tipo": "Armatura Media", "tags": ["armatura media"], "effettoTipo": "altro", "curaPF": 0, "peso": 9.0, "costo": "400 MO", "vendita": "200 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 + Mod. Destrezza (max +2)", "comeOttenere": "Armerie.", "descrizione": "CA: 14 + Mod. Destrezza (max +2). Protegge organi vitali lasciando liberi gli arti." },
    { "id": "corazza_piastre_parziali", "nome": "Corazza a Piastre Parziali (Brigantina Pesante)", "tipo": "Armatura Media", "tags": ["armatura media"], "effettoTipo": "altro", "curaPF": 0, "peso": 18.0, "costo": "750 MO", "vendita": "375 MO", "ca": 15, "danno": "", "proprieta": "CA: 15 + Mod. Destrezza (max +2) | Svantaggio a Furtività", "comeOttenere": "Armerie.", "descrizione": "CA: 15 + Mod. Destrezza (max +2). Piastre rigide rivettate su torace e spalle." },
    { "id": "corazza_mithril_sentinella", "nome": "Corazza di Mithril della Sentinella", "tipo": "Armatura Media", "tags": ["armatura media"], "effettoTipo": "altro", "curaPF": 0, "peso": 6.0, "costo": "1.200 MO", "vendita": "600 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 + Mod. Destrezza (max +2) | Nessun Svantaggio a Furtività, nessun requisito Forza", "comeOttenere": "Armerie d'élite.", "descrizione": "CA: 14 + Mod. Destrezza (max +2). Metallo ultraleggero che elimina malus di movimento e furtività." },
    { "id": "veste_corazzata_byron", "nome": "Veste Corazzata di Byron", "tipo": "Armatura Media", "tags": ["armatura media", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 12.0, "costo": "900 MO", "vendita": "450 MO", "ca": 15, "danno": "", "proprieta": "CA: 15 + Mod. Destrezza (max +2) | +1 TS contro spinte/atterramenti", "comeOttenere": "Reliquia.", "descrizione": "CA: 15 + Mod. Destrezza (max +2). Consacrata al Dio della Guerra contro effetti di controllo posizionale." },
    { "id": "armatura_cuoio_acciaio_sven", "nome": "Armatura di Cuoio Rinforzato con Acciaio di Sven", "tipo": "Armatura Media", "tags": ["armatura media"], "effettoTipo": "altro", "curaPF": 0, "peso": 14.0, "costo": "1.100 MO", "vendita": "550 MO", "ca": 16, "danno": "", "proprieta": "CA: 16 + Mod. Destrezza (max +1) | Danni contundenti -2", "comeOttenere": "Forgiatura di Sven.", "descrizione": "CA: 16 + Mod. Destrezza (max +1). Forgiata dal Dio Minore della Fucina per assorbire l'impatto." },
    { "id": "corazza_scaglie_echidna", "nome": "Corazza di Scaglie di Echidna", "tipo": "Armatura Media", "tags": ["armatura media", "reliquia", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 13.0, "costo": "850 MO", "vendita": "425 MO", "ca": 15, "danno": "", "proprieta": "CA: 15 + Mod. Destrezza (max +2) | Rimbalzo acido 1d4", "comeOttenere": "Bottino o reliquia.", "descrizione": "CA: 15 + Mod. Destrezza (max +2). Chi colpisce in mischia subisce 1d4 danni da acido." },
    { "id": "corazza_solare_solenis", "nome": "Corazza Solare di Solenis", "tipo": "Armatura Media", "tags": ["armatura media", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 12.0, "costo": "950 MO", "vendita": "475 MO", "ca": 15, "danno": "", "proprieta": "CA: 15 + Mod. Destrezza (max +2) | Immunità a penalità da freddo/gelo", "comeOttenere": "Reliquia.", "descrizione": "CA: 15 + Mod. Destrezza (max +2). Emana calore costante negli ambienti gelidi." },
    { "id": "armatura_giudizio_oltre_limite", "nome": "Armatura del Giudizio Oltre Limite", "tipo": "Armatura Media", "tags": ["armatura media", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 15.0, "costo": "1.500 MO", "vendita": "750 MO", "ca": 16, "danno": "", "proprieta": "CA: 16 + Mod. Destrezza (max +1) | Svantaggio a Furtività", "comeOttenere": "Bottino epico.", "descrizione": "CA: 16 + Mod. Destrezza (max +1). Riduce di 1 punto (minimo 1) il danno autoinflitto da abilità." },
    { "id": "pelle_serpente_roccioso", "nome": "Pelle di Serpente Roccioso (bottino)", "tipo": "Armatura Media", "tags": ["armatura media", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 10.0, "costo": "30 MO", "vendita": "15 MO", "ca": 12, "danno": "", "proprieta": "CA: 12 + Mod. Destrezza (max +2) | +1 Naturale/Camuffamento su roccia", "comeOttenere": "Bottino.", "descrizione": "CA: 12 + Mod. Destrezza (max +2). Rinforzo o camuffamento per armature leggere/medie in ambienti rocciosi." },
    { "id": "pelle_manticora", "nome": "Pelle di Manticora (bottino)", "tipo": "Armatura Media", "tags": ["armatura media", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 12.0, "costo": "120 MO", "vendita": "60 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 + Mod. Destrezza (max +2) | -2 danni da Fuoco", "comeOttenere": "Bottino.", "descrizione": "CA: 14 + Mod. Destrezza (max +2). Corazza o mantello resistente al calore intenso e alle vampate." },
    { "id": "pelle_serpente_nebbie", "nome": "Pelle di Serpente delle Nebbie (bottino)", "tipo": "Armatura Media", "tags": ["armatura media", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 11.0, "costo": "220 MO", "vendita": "110 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 + Mod. Destrezza (max +2) | +1 TS veleni/gas, -2 Acido", "comeOttenere": "Bottino.", "descrizione": "CA: 14 + Mod. Destrezza (max +2). Tessuto o corazza media che respinge vapori corrosivi e riduce di 2 i danni da Acido." },

    // --- 3. ARMATURE PESANTI ---
    { "id": "strisce_acciaio_ring_mail", "nome": "Strisce d'Acciaio (Ring Mail)", "tipo": "Armatura Pesante", "tags": ["armatura pesante"], "effettoTipo": "altro", "curaPF": 0, "peso": 20.0, "costo": "30 MO", "vendita": "15 MO", "ca": 14, "danno": "", "proprieta": "CA: 14 | Svantaggio a Furtività", "comeOttenere": "Armerie.", "descrizione": "CA: 14. Anelli metallici pesanti cuciti su cuoio rigido." },
    { "id": "cotta_maglia_completa", "nome": "Cotta di Maglia Completa", "tipo": "Armatura Pesante", "tags": ["armatura pesante"], "effettoTipo": "altro", "curaPF": 0, "peso": 27.5, "costo": "75 MO", "vendita": "37 MO", "ca": 16, "danno": "", "proprieta": "CA: 16 | Forza 13, Svantaggio a Furtività", "comeOttenere": "Armerie.", "descrizione": "CA: 16. Copertura quasi totale di anelli intrecciati." },
    { "id": "corazza_rinforzata_splint", "nome": "Corazza Rinforzata (Splint)", "tipo": "Armatura Pesante", "tags": ["armatura pesante"], "effettoTipo": "altro", "curaPF": 0, "peso": 30.0, "costo": "200 MO", "vendita": "100 MO", "ca": 17, "danno": "", "proprieta": "CA: 17 | Forza 15, Svantaggio a Furtività", "comeOttenere": "Armerie.", "descrizione": "CA: 17. Stecche verticali d'acciaio su cuoio flessibile." },
    { "id": "armatura_completa_piastre_plate", "nome": "Armatura Completa a Piastre (Plate)", "tipo": "Armatura Pesante", "tags": ["armatura pesante"], "effettoTipo": "altro", "curaPF": 0, "peso": 32.5, "costo": "1.500 MO", "vendita": "750 MO", "ca": 18, "danno": "", "proprieta": "CA: 18 | Forza 15, Svantaggio a Furtività", "comeOttenere": "Armerie.", "descrizione": "CA: 18. Piastre anatomiche su misura su tutto il corpo." },
    { "id": "cotta_pesante_legione", "nome": "Cotta Pesante della Legione", "tipo": "Armatura Pesante", "tags": ["armatura pesante"], "effettoTipo": "altro", "curaPF": 0, "peso": 28.0, "costo": "400 MO", "vendita": "200 MO", "ca": 17, "danno": "", "proprieta": "CA: 17 | Forza 14, +1 CA se adiacente a un alleato", "comeOttenere": "Armerie militari.", "descrizione": "CA: 17. Progettata per combattimenti in formazione stretta." },
    { "id": "armatura_piastre_crociato_byron", "nome": "Armatura a Piastre del Crociato di Byron", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 32.0, "costo": "2.500 MO", "vendita": "1.250 MO", "ca": 18, "danno": "", "proprieta": "CA: 18 | Forza 16, +1 TS mentali (SAG, INT, CAR)", "comeOttenere": "Reliquia.", "descrizione": "CA: 18. Simboli sacri incisi sull'acciaio contro effetti mentali." },
    { "id": "piastre_mastino_aisu", "nome": "Piastre del Mastino di Aisu", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 31.0, "costo": "2.200 MO", "vendita": "1.100 MO", "ca": 18, "danno": "", "proprieta": "CA: 18 | Forza 15, Resistenza al Freddo", "comeOttenere": "Reliquia.", "descrizione": "CA: 18. Trattamenti runici delle tundre contro il gelo." },
    { "id": "armatura_pesante_fabbro_astrale_sven", "nome": "Armatura Pesante del Fabbro Astrale (Sven)", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 30.0, "costo": "4.000 MO", "vendita": "2.000 MO", "ca": 19, "danno": "", "proprieta": "CA: 19 | Forza 17, +1 CA fisso (19 di base)", "comeOttenere": "Forgiatura astrale.", "descrizione": "CA: 19. Forgiata con metalli celesti." },
    { "id": "piastre_behemoth", "nome": "Piastre del Behemoth", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 40.0, "costo": "6.000 MO", "vendita": "3.000 MO", "ca": 20, "danno": "", "proprieta": "CA: 20 | Forza 18, Velocità -3m, immunità critici minori", "comeOttenere": "Bottino epico.", "descrizione": "CA: 20. I colpi critici subiti infliggono danno normale." },
    { "id": "egida_sheridan", "nome": "L'Egida di Sheridan (Armatura Divina Primordiale)", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 28.0, "costo": "Inestimabile / Artefatto", "vendita": "Non in vendita", "ca": 21, "danno": "", "proprieta": "CA: 21 | Forza 20, Immunità elementale, danni fisici -3", "comeOttenere": "Artefatto.", "descrizione": "CA: 21. Armatura definitiva del Creatore." },
    { "id": "armatura_piastre_usurata", "nome": "Armatura a Piastre Usurata (bottino)", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 33.0, "costo": "250 MO", "vendita": "120 MO", "ca": 17, "danno": "", "proprieta": "CA: 17 (18 riparata) | Forza 15, Svantaggio a Furtività", "comeOttenere": "Bottino.", "descrizione": "CA: 17 (18 una volta riparata). Piastre arrugginite e incrostate; dopo riparazione e sanificazione torna a CA 18 piena." },
    { "id": "piastre_chitina_abissale", "nome": "Piastre di Chitina Abissale (bottino)", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 26.0, "costo": "80 MO (cad.)", "vendita": "40 MO (cad.)", "ca": 17, "danno": "", "proprieta": "CA: 17 + Mod. DES (max +1) | Forza 14, -2 danni Acido", "comeOttenere": "Bottino.", "descrizione": "CA: 17 + Mod. Destrezza (max +1). Componente denso e corrosivo ideale per forgiare armature pesanti resistenti all'acido." },
    { "id": "mantello_carneficina_spettrale", "nome": "Mantello della Carneficina Spettrale (bottino)", "tipo": "Armatura Pesante", "tags": ["armatura pesante", "bottino", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "Unico", "vendita": "500 MO", "ca": 1, "danno": "", "proprieta": "CA: +1 (cumulabile) | Artefatto, -2 danni Necrotici", "comeOttenere": "Bottino fine campagna.", "descrizione": "CA: +1 CA (cumulabile con armatura). Velo spettrale di fine campagna che riduce i danni necrotici subiti." },

    // --- SCUDI ---
    { "id": "brocchiero_leggero", "nome": "Brocchiero Leggero", "tipo": "Scudo", "tags": ["scudo"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "8 MO", "vendita": "4 MO", "ca": 1, "danno": "", "proprieta": "CA: +1 | Estrazione con Azione Bonus", "comeOttenere": "Armerie.", "descrizione": "Piccolo scudo da pugno, rapido da sollevare; può essere estratto o riposto con un'Azione Bonus." },
    { "id": "scudo_fanteria_legno", "nome": "Scudo da Fanteria in Legno", "tipo": "Scudo", "tags": ["scudo"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "7 MO", "vendita": "3 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Vulnerabile al fuoco", "comeOttenere": "Armerie.", "descrizione": "Scudo in legno rinforzato con bordi in ferro; subisce danni extra o svantaggio contro effetti incendiari." },
    { "id": "scudo_torre_standard", "nome": "Scudo Torre Standard (Metallo)", "tipo": "Scudo", "tags": ["scudo"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "10 MO", "vendita": "5 MO", "ca": 2, "danno": "", "proprieta": "CA: +2", "comeOttenere": "Armerie.", "descrizione": "Solido scudo rettangolare in ferro battuto; protezione base affidabile." },
    { "id": "scudo_grande_goccia_kite", "nome": "Scudo Grande a goccia (Kite Shield)", "tipo": "Scudo", "tags": ["scudo"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "15 MO", "vendita": "7 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | +1 TS contro attacchi ad area frontali", "comeOttenere": "Armerie.", "descrizione": "Copre dalle ginocchia alle spalle e concede +1 ai TS contro attacchi ad area frontali." },
    { "id": "scudo_torretta_pesante", "nome": "Scudo Torretta Pesante", "tipo": "Scudo", "tags": ["scudo"], "effettoTipo": "altro", "curaPF": 0, "peso": 8.0, "costo": "50 MO", "vendita": "25 MO", "ca": 3, "danno": "", "proprieta": "CA: +3 | Forza 15, Velocità -1,5m, Copertura Moderata", "comeOttenere": "Armerie d'assedio.", "descrizione": "Scudo d'assedio; quando ti ripari dietro di esso ottieni Copertura Moderata (+5 CA)." },
    { "id": "scudo_ishtar_rinascita", "nome": "Scudo di Ishtar (Rinascita)", "tipo": "Scudo", "tags": ["scudo", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "300 MO", "vendita": "150 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Reliquia, 1/combattimento", "comeOttenere": "Reliquia.", "descrizione": "Scudo consacrato; 1/combattimento cura un alleato adiacente colpito di 1d8 PF all'inizio del turno successivo." },
    { "id": "scudo_elettrico_vespera", "nome": "Scudo Elettrico di Vespera", "tipo": "Scudo", "tags": ["scudo", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "450 MO", "vendita": "225 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Reliquia, Scarica 1d6 Fulmine", "comeOttenere": "Reliquia.", "descrizione": "Scudo conduttivo; se un nemico colpisce in mischia sprigiona una scarica da 1d6 danni da fulmine." },
    { "id": "scudo_fede_vestal", "nome": "Scudo della Fede di Vestal", "tipo": "Scudo", "tags": ["scudo", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "400 MO", "vendita": "200 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Reliquia, +1 CA agli alleati entro 1,5m", "comeOttenere": "Reliquia.", "descrizione": "Scudo protettivo; estende un alone che concede +1 CA agli alleati entro 1,5m." },
    { "id": "scudo_spinoso_echidna", "nome": "Scudo Spinoso di Echidna", "tipo": "Scudo", "tags": ["scudo", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.0, "costo": "350 MO", "vendita": "175 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Reliquia, Spuntoni 1d6 Perforante", "comeOttenere": "Reliquia.", "descrizione": "Scudo irto di spine; se un nemico fallisce un attacco in mischia subisce 1d6 danni perforanti." },
    { "id": "occhio_equinox_scudo", "nome": "L'Occhio di Equinox (Scudo del Confine)", "tipo": "Scudo", "tags": ["scudo", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.0, "costo": "1.200 MO", "vendita": "600 MO", "ca": 3, "danno": "", "proprieta": "CA: +3 | Artefatto, Anti-invisibilità (3m)", "comeOttenere": "Artefatto.", "descrizione": "Scudo legato al Dio della Morte e della Pace; annulla bonus di occultamento degli invisibili entro 3m." },
    { "id": "guscio_magnesio_magnetico", "nome": "Guscio di Magnesio Magnetico (bottino)", "tipo": "Scudo", "tags": ["scudo", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "16 MO", "vendita": "8 MO", "ca": 1, "danno": "", "proprieta": "CA: +1 | Bottino, -2 danni proiettili metallici", "comeOttenere": "Bottino.", "descrizione": "Scudo conduttivo (bottino); devia parzialmente frecce, quadrelli e proiettili metallici." },
    { "id": "piastra_sangue_byron", "nome": "Piastra di Sangue di Byron (bottino)", "tipo": "Scudo", "tags": ["scudo", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "180 MO", "vendita": "90 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Bottino/Maledetto, +1 danni mischia", "comeOttenere": "Bottino.", "descrizione": "Scudo legato al dominio marziale; +1 danno in mischia (1/turno) e a 0 PF rilascia 1d4 PF Temp. all'alleato vicino." },
    { "id": "scudo_rotondo_frassino", "nome": "Scudo Rotondo di Frassino", "tipo": "Scudo", "tags": ["scudo"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.5, "costo": "12 MO", "vendita": "6 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Leggero, no Svantaggio in marcia", "comeOttenere": "Armerie.", "descrizione": "Scudo circolare ben bilanciato; non affatica durante le marce forzate." },
    { "id": "buckler_runico_sven", "nome": "Buckler Runico di Sven", "tipo": "Scudo", "tags": ["scudo", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "220 MO", "vendita": "110 MO", "ca": 1, "danno": "", "proprieta": "CA: +1 | Reliquia, +1 danni contundenti (1/turno)", "comeOttenere": "Reliquia.", "descrizione": "Scudo compatto inciso per l'impatto; 1/turno aggiunge +1 danno contundente." },
    { "id": "egida_vetro_astrale", "nome": "Egida di Vetro Astrale", "tipo": "Scudo", "tags": ["scudo", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "550 MO", "vendita": "275 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Reliquia, Rifrazione 1d4 Forza (6m)", "comeOttenere": "Reliquia.", "descrizione": "Lastra cristallina che assorbe l'impatto e sprigiona 1d4 danni da forza verso il bersaglio più vicino entro 6m." },
    { "id": "scudo_peste_bottino", "nome": "Scudo della Peste (Bottino)", "tipo": "Scudo", "tags": ["scudo", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "140 MO", "vendita": "70 MO", "ca": 2, "danno": "", "proprieta": "CA: +2 | Bottino/Maledetto, +1 TS malattie/veleni", "comeOttenere": "Bottino.", "descrizione": "+1 ai TS contro malattie e veleni, ma emana un odore che impone Svantaggio a Furtività in spazi chiusi." },
    { "id": "bastione_crepuscolo", "nome": "Bastione del Crepuscolo (Equinox & Selia)", "tipo": "Scudo", "tags": ["scudo", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.0, "costo": "1.800 MO", "vendita": "900 MO", "ca": 3, "danno": "", "proprieta": "CA: +3 | Artefatto, -2 Necrotici, +1 CA alleati occultati", "comeOttenere": "Artefatto.", "descrizione": "Scudo cerimoniale del confine; riduce di 2 i danni necrotici subiti e proietta un'ombra di 3m." },

    // --- ARMI LEGGERE ---
    { "id": "spada_corta_usurata", "nome": "Spada Corta usurata (bottino)", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "8 MO", "vendita": "3 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Perforante | Leggera, Schermaglia", "comeOttenere": "Bottino.", "descrizione": "Arma semplice da mischia (bottino); svantaggio o malus se non ripulita." },
    { "id": "pugnale_stivale", "nome": "Pugnale da Stivale", "tipo": "Arma Leggera", "tags": ["arma leggera", "pugnale"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.5, "costo": "2 MO", "vendita": "1 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Perforante | Accuratezza, Leggera, Lancio (6/18m)", "comeOttenere": "Armerie.", "descrizione": "Arma semplice da mischia/lancio; facile da nascondere sulla persona." },
    { "id": "falcetto_erborista", "nome": "Falcetto da Erborista", "tipo": "Arma Leggera", "tags": ["arma leggera", "falcetto"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "1 MO", "vendita": "5 MR", "ca": 0, "danno": "1d4", "proprieta": "1d4 Tagliente | Leggera", "comeOttenere": "Mercanti.", "descrizione": "Arma semplice da mischia; vantaggio nel raccogliere componenti vegetali." },
    { "id": "raffio_pescatore", "nome": "Raffio da Pescatore", "tipo": "Arma Leggera", "tags": ["arma leggera", "raffio"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "2 MO", "vendita": "1 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Perforante | Accuratezza, Leggera", "comeOttenere": "Mercanti.", "descrizione": "Arma semplice da mischia; +1 ai tiri per agganciare o disarmare." },
    { "id": "accetta_legna", "nome": "Accetta da Legna", "tipo": "Arma Leggera", "tags": ["arma leggera", "accetta"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "5 MO", "vendita": "2 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Tagliente | Leggera, Lancio (6/18m)", "comeOttenere": "Armerie.", "descrizione": "Arma semplice da mischia/lancio; utile anche nei lavori da campo." },
    { "id": "spada_corta_legione", "nome": "Spada Corta da Legione", "tipo": "Arma Leggera", "tags": ["arma leggera", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "10 MO", "vendita": "5 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante | Accuratezza, Leggera", "comeOttenere": "Armerie militari.", "descrizione": "Arma da guerra da mischia; permette attacchi rapidi e fluidi." },
    { "id": "balestra_polso_ingranata", "nome": "Balestra da Polso Ingranata", "tipo": "Arma Leggera", "tags": ["arma leggera", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.2, "costo": "100 MO", "vendita": "50 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante | Distanza (9/27m), Leggera, Ricarica", "comeOttenere": "Armerie speciali.", "descrizione": "Arma da guerra a distanza; lascia libera l'altra mano." },
    { "id": "cerbottana_caccia_ombra", "nome": "Cerbottana da Caccia Ombra", "tipo": "Arma Leggera", "tags": ["arma leggera", "cerbottana"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.5, "costo": "10 MO", "vendita": "5 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Perforante + Veleno | Distanza (8/32m), Ricarica", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra a distanza; silenziosa, ideale per applicare tossine." },
    { "id": "shuriken_ferro_5", "nome": "Shuriken di Ferro (Set da 5)", "tipo": "Arma Leggera", "tags": ["arma leggera", "shuriken"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.5, "costo": "5 MO", "vendita": "2 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Tagliente | Accuratezza, Leggera, Lancio (6/18m)", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra da lancio; scagliabili rapidamente in sequenza." },
    { "id": "lama_uncinata_echidna", "nome": "Lama Uncinata di Echidna", "tipo": "Arma Leggera", "tags": ["arma leggera", "reliquia", "raffio"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.2, "costo": "80 MO", "vendita": "40 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Tagliente | Reliquia, Accuratezza, Leggera", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma da mischia rara; vantaggio ai tiri per disarmare o atterrare." },
    { "id": "stocco_notte_selia", "nome": "Stocco della Notte di Selia", "tipo": "Arma Leggera", "tags": ["arma leggera", "reliquia", "stocco"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "400 MO", "vendita": "200 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Psichico | Reliquia, Accuratezza", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma da mischia rara; ignora CA fornita da scudi o armature non magiche." },
    { "id": "lama_risonante_fion", "nome": "Lama Risonante di Fion", "tipo": "Arma Leggera", "tags": ["arma leggera", "reliquia", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.2, "costo": "450 MO", "vendita": "225 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Sonoro | Reliquia, Accuratezza", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma da mischia rara; su critico stordisce il bersaglio fino al turno successivo." },
    { "id": "frammento_falce_astrale", "nome": "Frammento di Falce Astrale (bottino)", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "artefatto", "falce"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.9, "costo": "Unico", "vendita": "Non in vendita", "ca": 0, "danno": "1d8", "proprieta": "1d8 Forza/Necrotico | Bottino, Leggera, Lancio (9/27m)", "comeOttenere": "Bottino.", "descrizione": "Reliquia/catalizzatore divino; torna in mano a fine turno o componente di forgiatura." },

    // --- ARMI MEDIE ---
    { "id": "bordone_viandante", "nome": "Bordone del Viandante (Bastone)", "tipo": "Arma Media", "tags": ["arma media", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "2 MA", "vendita": "1 MA", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Versatile", "comeOttenere": "Mercanti.", "descrizione": "Arma semplice da mischia; può servire da focus magico o da passeggio." },
    { "id": "mazza_chiodata_milizia", "nome": "Mazza Chiodata da Milizia", "tipo": "Arma Media", "tags": ["arma media", "mazza"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "5 MO", "vendita": "2 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente", "comeOttenere": "Armerie.", "descrizione": "Arma semplice da mischia; efficace contro le armature leggere." },
    { "id": "giavellotto_caccia", "nome": "Giavellotto da Caccia", "tipo": "Arma Media", "tags": ["arma media", "giavellotto"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "5 MA", "vendita": "2 MA", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante | Lancio (9/36m)", "comeOttenere": "Armerie.", "descrizione": "Arma semplice da lancio a media gittata." },
    { "id": "lancia_corta", "nome": "Lancia Corta", "tipo": "Arma Media", "tags": ["arma media", "lancia"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "1 MO", "vendita": "5 MR", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante | Versatile, Lancio (6/18m)", "comeOttenere": "Armerie.", "descrizione": "Arma semplice versatile; alterna mischia e lancio rapido." },
    { "id": "balestra_leggera", "nome": "Balestra Leggera", "tipo": "Arma Media", "tags": ["arma media", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.5, "costo": "25 MO", "vendita": "12 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Distanza (24/96m), Due Mani, Ricarica", "comeOttenere": "Armerie.", "descrizione": "Arma semplice a distanza; balestra base per classi non marziali." },
    { "id": "balestra_leggera_10_dardi", "nome": "Balestra Leggera (con 10 dardi) (bottino)", "tipo": "Arma Media", "tags": ["arma media", "bottino", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "25 MO", "vendita": "12 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Bottino, Distanza (24/96m), Ricarica", "comeOttenere": "Bottino.", "descrizione": "Arma semplice a distanza (bottino); include 10 dardi." },
    { "id": "arco_corto_frassino", "nome": "Arco Corto in Frassino", "tipo": "Arma Media", "tags": ["arma media", "arco"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "25 MO", "vendita": "12 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante | Distanza (24/96m), Due Mani", "comeOttenere": "Armerie.", "descrizione": "Arma semplice a distanza; arco leggero senza ricarica." },
    { "id": "spada_lunga_tempra_zero", "nome": "Spada Lunga in Acciaio Tempra Zero", "tipo": "Arma Media", "tags": ["arma media", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "15 MO", "vendita": "7 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente | Versatile", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra da mischia; l'arma standard dei cavalieri." },
    { "id": "spada_lunga_bottino", "nome": "Spada Lunga (bottino)", "tipo": "Arma Media", "tags": ["arma media", "bottino", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "15 MO", "vendita": "7 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente | Bottino, Versatile", "comeOttenere": "Bottino.", "descrizione": "Arma da guerra da mischia (bottino); variante base recuperata dai predoni." },
    { "id": "spada_lunga_acciaio_solido", "nome": "Spada Lunga d'Acciaio Solido (bottino)", "tipo": "Arma Media", "tags": ["arma media", "bottino", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "40 MO", "vendita": "20 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente | Bottino, Versatile", "comeOttenere": "Bottino.", "descrizione": "Arma da guerra da mischia (bottino); arma a una o due mani ben bilanciata." },
    { "id": "stocco_duello", "nome": "Stocco da Duello", "tipo": "Arma Media", "tags": ["arma media", "stocco"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.0, "costo": "25 MO", "vendita": "12 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Accuratezza", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra da mischia; affonda con precisione nei punti scoperti." },
    { "id": "ascia_battaglia_bicipite", "nome": "Ascia da Battaglia Bicipite", "tipo": "Arma Media", "tags": ["arma media", "accetta"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "10 MO", "vendita": "5 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente | Versatile", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra da mischia; bilanciata per spaccare scudi e legname." },
    { "id": "tridente_tempesta_vespera", "nome": "Tridente della Tempesta di Vespera", "tipo": "Arma Media", "tags": ["arma media", "lancia"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "15 MO", "vendita": "7 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Versatile, Lancio (6/18m)", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra versatile/lancio; usata per trattenere e trafiggere." },
    { "id": "mazza_chiodata_pesante", "nome": "Mazza Chiodata Pesante (Stella del Mattino)", "tipo": "Arma Media", "tags": ["arma media", "mazza"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "15 MO", "vendita": "7 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra da mischia; unisce forza contundente a punte perforanti." },
    { "id": "arco_composto_corno_acciaio", "nome": "Arco Composto di Corno e Acciaio", "tipo": "Arma Media", "tags": ["arma media", "arco"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "75 MO", "vendita": "37 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Distanza (40/160m), Due Mani", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra a distanza; aggiunge fino a +2 dal Mod. Forza ai danni." },
    { "id": "arbalesta_doppia_raffica", "nome": "Arbalesta Doppia da Raffica", "tipo": "Arma Media", "tags": ["arma media", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "150 MO", "vendita": "75 MO", "ca": 0, "danno": "1d10", "proprieta": "1d10 Perforante | Distanza (18/72m), Due Mani, Ricarica", "comeOttenere": "Armerie speciali.", "descrizione": "Arma da guerra a distanza; può scoccare due dardi contemporaneamente." },
    { "id": "rete_cattura_rinforzata", "nome": "Rete da Cattura Rinforzata", "tipo": "Arma Media", "tags": ["arma media", "rete"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "20 MO", "vendita": "10 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Controllo | Distanza (3/9m), Speciale", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra speciale a distanza; applica la condizione Trattenuto." },
    { "id": "giavellotto_uncinato_caccia", "nome": "Giavellotto Uncinato da Caccia", "tipo": "Arma Media", "tags": ["arma media", "giavellotto"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.2, "costo": "15 MO", "vendita": "7 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Lancio (9/36m)", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra da lancio; +1d4 danni se la vittima si muove nel turno successivo." },
    { "id": "falcione_fratture", "nome": "Falcione delle Fratture", "tipo": "Arma Media", "tags": ["arma media", "reliquia", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.5, "costo": "120 MO", "vendita": "60 MO", "ca": 0, "danno": "1d10", "proprieta": "1d10 Tagliente | Reliquia, Versatile", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma da mischia rara; colpi critici con 19–20." },
    { "id": "lancia_singolare_oracoli", "nome": "Lancia Singolare degli Oracoli", "tipo": "Arma Media", "tags": ["arma media", "reliquia", "lancia"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "250 MO", "vendita": "125 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Forza/Perforante | Reliquia, Versatile", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma da mischia rara; converte danni fisici nel tipo della divinità invocata." },
    { "id": "arco_solare_solenis", "nome": "Arco Solare di Solenis", "tipo": "Arma Media", "tags": ["arma media", "reliquia", "arco"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "600 MO", "vendita": "300 MO", "ca": 0, "danno": "1d10", "proprieta": "1d10 Radioso/Fuoco | Reliquia, Distanza (45/180m)", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma a distanza rara; non richiede frecce fisiche e crea dardi di luce solare." },

    // --- ARMI PESANTI ---
    { "id": "spadone_due_mani_carneficina", "nome": "Spadone a Due Mani da Carneficina", "tipo": "Arma Pesante", "tags": ["arma pesante", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "50 MO", "vendita": "25 MO", "ca": 0, "danno": "2d6", "proprieta": "2d6 Tagliente | Pesante, Due Mani", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra pesante da mischia; devastante contro gruppi di nemici." },
    { "id": "maglio_guerra_guardiacaccia", "nome": "Maglio da Guerra della Guardiacaccia", "tipo": "Arma Pesante", "tags": ["arma pesante", "maglio"], "effettoTipo": "altro", "curaPF": 0, "peso": 5.0, "costo": "10 MO", "vendita": "5 MO", "ca": 0, "danno": "2d6", "proprieta": "2d6 Contundente | Pesante, Due Mani", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra pesante da mischia; ignora parte della resistenza di piastre e corazze." },
    { "id": "alabarda_guarnigione", "nome": "Alabarda della Guarnigione", "tipo": "Arma Pesante", "tags": ["arma pesante", "alabarda"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "20 MO", "vendita": "10 MO", "ca": 0, "danno": "1d10", "proprieta": "1d10 Tagliente | Pesante, Due Mani, Portata (3m)", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra pesante da mischia; controllo dello spazio in formazione." },
    { "id": "lancia_cavaliere", "nome": "Lancia da Cavaliere", "tipo": "Arma Pesante", "tags": ["arma pesante", "lancia"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.0, "costo": "10 MO", "vendita": "5 MO", "ca": 0, "danno": "1d12", "proprieta": "1d12 Perforante | Portata (3m), Speciale", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra speciale da mischia; devastante a cavallo." },
    { "id": "arco_lungo_tasso", "nome": "Arco Lungo in Legno di Tasso", "tipo": "Arma Pesante", "tags": ["arma pesante", "arco"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "50 MO", "vendita": "25 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Distanza (45/180m), Pesante, Due Mani", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra pesante a distanza; arco da lunga gittata per tiratori scelti." },
    { "id": "balestra_pesante_assedio", "nome": "Balestra Pesante da Assedio", "tipo": "Arma Pesante", "tags": ["arma pesante", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 9.0, "costo": "50 MO", "vendita": "25 MO", "ca": 0, "danno": "1d10", "proprieta": "1d10 Perforante | Distanza (30/120m), Pesante, Ricarica", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra pesante a distanza; colpi ad alto impatto, richiede ricarica." },
    { "id": "arco_lungo_ricurvo_esploratori", "nome": "Arco Lungo Ricurvo degli Esploratori", "tipo": "Arma Pesante", "tags": ["arma pesante", "arco"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "120 MO", "vendita": "60 MO", "ca": 0, "danno": "1d10", "proprieta": "1d10 Perforante | Distanza (50/200m), Pesante, Forza 13", "comeOttenere": "Armerie.", "descrizione": "Arma da guerra pesante a distanza; requisito Forza 13, gittata massima estesa." },
    { "id": "martello_forgia_stellare_sven", "nome": "Martello della Forgia Stellare (Sven)", "tipo": "Arma Pesante", "tags": ["arma pesante", "reliquia", "martello"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.5, "costo": "300 MO", "vendita": "150 MO", "ca": 0, "danno": "2d6", "proprieta": "2d6 Contundente/Fuoco | Reliquia, Pesante, Due Mani", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma pesante rara; +1d4 danni da Fuoco contro strutture e armature pesanti." },
    { "id": "martello_guerra_consacrato_sven", "nome": "Martello da Guerra Consacrato a Sven (bottino)", "tipo": "Arma Pesante", "tags": ["arma pesante", "bottino", "reliquia", "martello"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.5, "costo": "300 MO", "vendita": "150 MO", "ca": 0, "danno": "2d6", "proprieta": "2d6 Contundente Fuoco/Radioso | Bottino, Pesante", "comeOttenere": "Bottino.", "descrizione": "Reliquia/arma pesante (bottino); +1d4 Fuoco se corrotta o Radiosi se purificata (1/turno)." },
    { "id": "maglio_deformazione_abissale", "nome": "Maglio della Deformazione Abissale", "tipo": "Arma Pesante", "tags": ["arma pesante", "reliquia", "maglio"], "effettoTipo": "altro", "curaPF": 0, "peso": 5.5, "costo": "500 MO", "vendita": "250 MO", "ca": 0, "danno": "2d6", "proprieta": "2d6 Acido | Reliquia, Pesante, Due Mani", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma pesante rara; sui colpi a segno riduce la CA del bersaglio di -1 fino a fine scontro." },
    { "id": "catena_chiodata_giudizio", "nome": "Catena Chiodata del Giudizio", "tipo": "Arma Pesante", "tags": ["arma pesante", "reliquia", "catena"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.0, "costo": "200 MO", "vendita": "100 MO", "ca": 0, "danno": "1d12", "proprieta": "1d12 Perforante/Forza | Reliquia, Portata (3m), Due Mani", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma pesante rara; può essere usata per afferrare a distanza." },
    { "id": "falce_confine_equinox", "nome": "Falce del Confine di Equinox", "tipo": "Arma Pesante", "tags": ["arma pesante", "reliquia", "falce"], "effettoTipo": "altro", "curaPF": 0, "peso": 4.0, "costo": "850 MO", "vendita": "425 MO", "ca": 0, "danno": "2d6", "proprieta": "2d6 Necrotico/Tagliente | Reliquia, Pesante, Portata", "comeOttenere": "Reliquia.", "descrizione": "Reliquia/arma pesante rara; impedisce a chi subisce danno di recuperare PF per 1 turno." },
    { "id": "spadone_infernale", "nome": "Spadone dell'Infernale (bottino)", "tipo": "Arma Pesante", "tags": ["arma pesante", "bottino", "reliquia", "spada"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.5, "costo": "240 MO", "vendita": "120 MO", "ca": 0, "danno": "2d6", "proprieta": "2d6 Tagliente Fuoco | Bottino, Pesante, Due Mani", "comeOttenere": "Bottino.", "descrizione": "Reliquia/arma pesante (bottino); aggiunge 1d6 danni da Fuoco a un colpo a segno per turno." },

    // --- 10 BASTONI FERRATI / FOCUS ARCANI ---
    { "id": "bastone_ferrato_quercia", "nome": "Bastone Ferrato di Quercia", "tipo": "Arma Media", "tags": ["arma media", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "5 MO", "vendita": "2 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Versatile, Focus Arcano", "comeOttenere": "Mercanti o accademie.", "descrizione": "Bastone rinforzato con puntale in ferro; utilizzabile come focus per Mago, Stregone o Druido." },
    { "id": "bastone_ferrato_tasso_inciso", "nome": "Bastone Ferrato di Tasso Inciso", "tipo": "Arma Media", "tags": ["arma media", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "18 MO", "vendita": "9 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Versatile, +1 CD trucchetti", "comeOttenere": "Botteghe arcane.", "descrizione": "Rune di canalizzazione lungo il fusto; riduce gli errori nei lanci ravvicinati." },
    { "id": "verga_ferrata_sotterranea", "nome": "Verga Ferrata Sotterranea", "tipo": "Arma Media", "tags": ["arma media", "bottino", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.2, "costo": "35 MO", "vendita": "17 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Versatile, Luce 6m", "comeOttenere": "Bottino.", "descrizione": "Estremità a gancio e ferro battuto; illumina i cunicoli senza occupare una mano extra." },
    { "id": "bastone_ferrato_ramato_tempesta", "nome": "Bastone Ferrato Ramato della Tempesta", "tipo": "Arma Media", "tags": ["arma media", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.1, "costo": "90 MO", "vendita": "45 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Contundente/Fulmine | Versatile", "comeOttenere": "Mercanti speciali.", "descrizione": "Anelli in rame conducono una scarica residua sul colpo a segno (1/turno)." },
    { "id": "bastone_ferrato_radice_antica", "nome": "Bastone Ferrato Radice Antica", "tipo": "Arma Media", "tags": ["arma media", "reliquia", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "160 MO", "vendita": "80 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Contundente/Natura | Reliquia, Versatile", "comeOttenere": "Reliquia druidica.", "descrizione": "Legno pietrificato e ferro meteorico; ideale per Druido e Ranger." },
    { "id": "bastone_ferrato_cenere_nera", "nome": "Bastone Ferrato di Cenere Nera", "tipo": "Arma Media", "tags": ["arma media", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.9, "costo": "140 MO", "vendita": "70 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente/Fuoco | Versatile", "comeOttenere": "Mercanti arcani.", "descrizione": "Braci sigillate nel puntale; su critico aggiunge 1d4 danni da Fuoco." },
    { "id": "bastone_ferrato_specchio_vuoto", "nome": "Bastone Ferrato Specchio del Vuoto", "tipo": "Arma Media", "tags": ["arma media", "reliquia", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.8, "costo": "320 MO", "vendita": "160 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Forza | Reliquia, Versatile", "comeOttenere": "Reliquia.", "descrizione": "Il pomo riflette bagliori violacei; può fungere da focus per Warlock e Stregone." },
    { "id": "bastone_ferrato_brina_secca", "nome": "Bastone Ferrato di Brina Secca", "tipo": "Arma Media", "tags": ["arma media", "bottino", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "110 MO", "vendita": "55 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente/Freddo | Versatile", "comeOttenere": "Bottino.", "descrizione": "Riduce di 1,5m il movimento del bersaglio colpito fino alla fine del turno." },
    { "id": "bastone_ferrato_sigillo_archivio", "nome": "Bastone Ferrato del Sigillo d'Archivio", "tipo": "Arma Media", "tags": ["arma media", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.3, "costo": "210 MO", "vendita": "105 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Contundente/Psichico | Versatile", "comeOttenere": "Accademie.", "descrizione": "Cilindro metallico con pergamene interne; +1 a Arcana o Storia quando impugnato." },
    { "id": "bastone_ferrato_eclissi_ferrea", "nome": "Bastone Ferrato dell'Eclissi Ferrea", "tipo": "Arma Media", "tags": ["arma media", "artefatto", "bastone"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.2, "costo": "Unico", "vendita": "Non in vendita", "ca": 0, "danno": "1d10", "proprieta": "1d10 Necrotico/Contundente | Artefatto, Versatile", "comeOttenere": "Artefatto.", "descrizione": "Ferratura celeste annerita; converte il danno contundente in Necrotico o Radioso a riposo." },

    // --- 10 BALESTRE, DARDI & FIONDE ---
    { "id": "fionda_cuoio_piombato", "nome": "Fionda in Cuoio Piombato", "tipo": "Arma Leggera", "tags": ["arma leggera", "fionda"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "1 MO", "vendita": "5 MR", "ca": 0, "danno": "1d4", "proprieta": "1d4 Contundente | Distanza (9/36m), Munizioni", "comeOttenere": "Mercanti.", "descrizione": "Fionda semplice con tasca rinforzata; adatta a Mago, Stregone e Druido." },
    { "id": "fionda_contrappeso_bronzo", "nome": "Fionda a Contrappeso di Bronzo", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "fionda"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.4, "costo": "12 MO", "vendita": "6 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Distanza (12/48m), Munizioni", "comeOttenere": "Bottino.", "descrizione": "Aumenta la velocità dei proiettili di piombo; +1 ai tiri contro bersagli non corazzati." },
    { "id": "dardo_acciaio_bilanciato_10", "nome": "Dardi d'Acciaio Bilanciati (Set da 10)", "tipo": "Arma Leggera", "tags": ["arma leggera", "dardo"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.5, "costo": "6 MO", "vendita": "3 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Perforante | Accuratezza, Lancio (6/18m)", "comeOttenere": "Armerie.", "descrizione": "Dardi sottili pensati per lancio rapido e silenzioso." },
    { "id": "dardi_uncinati_notturni_6", "nome": "Dardi Uncinati Notturni (Set da 6)", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "dardo"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.4, "costo": "35 MO", "vendita": "17 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Perforante | Lancio (6/18m), Aggancio", "comeOttenere": "Bottino.", "descrizione": "Permettono di fissare corde o strappare piccoli oggetti a distanza." },
    { "id": "balestra_mano_gilda", "nome": "Balestra a Mano della Gilda", "tipo": "Arma Leggera", "tags": ["arma leggera", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.4, "costo": "75 MO", "vendita": "37 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante | Distanza (9/36m), Leggera, Ricarica", "comeOttenere": "Armerie.", "descrizione": "Balestra compatta per Bardo e Ladro; facile da occultare sotto il mantello." },
    { "id": "balestra_mano_silenziosa", "nome": "Balestra a Mano Silenziosa", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "180 MO", "vendita": "90 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante | Distanza (12/48m), Leggera, Furtiva", "comeOttenere": "Bottino.", "descrizione": "Archetto smorzato; riduce il rumore dello scocco in ambienti chiusi." },
    { "id": "balestra_leggera_cacciatore", "nome": "Balestra Leggera del Cacciatore", "tipo": "Arma Media", "tags": ["arma media", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.4, "costo": "45 MO", "vendita": "22 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Distanza (27/108m), Due Mani, Ricarica", "comeOttenere": "Armerie.", "descrizione": "Calcetto sagomato e mira fissa; ottima alternativa a distanza per incantatori." },
    { "id": "balestra_leggera_ripiegabile", "nome": "Balestra Leggera Ripiegabile", "tipo": "Arma Media", "tags": ["arma media", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.2, "costo": "110 MO", "vendita": "55 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Distanza (24/96m), Compatta", "comeOttenere": "Armerie speciali.", "descrizione": "Si chiude lungo l'avambraccio; estrazione rapida senza sprecare l'azione." },
    { "id": "balestra_a_ripetizione_minore", "nome": "Balestra a Ripetizione Minore", "tipo": "Arma Media", "tags": ["arma media", "bottino", "balestra"], "effettoTipo": "altro", "curaPF": 0, "peso": 3.2, "costo": "260 MO", "vendita": "130 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Perforante | Distanza (21/84m), Caricatore (3)", "comeOttenere": "Bottino.", "descrizione": "Serbatoio a gravità da 3 dardi; riduce i tempi morti di ricarica." },
    { "id": "fionda_runica_eco", "nome": "Fionda Runica dell'Eco", "tipo": "Arma Leggera", "tags": ["arma leggera", "reliquia", "fionda"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "340 MO", "vendita": "170 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Sonoro/Contundente | Reliquia, Distanza (15/60m)", "comeOttenere": "Reliquia.", "descrizione": "Ogni pietra scagliata rilascia un'onda sonora che può colpire un secondo bersaglio adiacente (1d4)." },

    // --- 10 SCIMITARRE & LAME CURVE ---
    { "id": "scimitarra_mercenaria", "nome": "Scimitarra Mercenaria", "tipo": "Arma Leggera", "tags": ["arma leggera", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.4, "costo": "25 MO", "vendita": "12 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Tagliente | Accuratezza, Leggera", "comeOttenere": "Armerie.", "descrizione": "Lama curva bilanciata per fendenti ampi e parate rapide." },
    { "id": "scimitarra_dune_calde", "nome": "Scimitarra delle Dune Calde", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.3, "costo": "55 MO", "vendita": "27 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Tagliente | Accuratezza, Leggera", "comeOttenere": "Bottino.", "descrizione": "Acciaio sabbiato resistente alla corrosione e alla polvere." },
    { "id": "scimitarra_bosco_brina", "nome": "Scimitarra del Bosco di Brina", "tipo": "Arma Leggera", "tags": ["arma leggera", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.2, "costo": "95 MO", "vendita": "47 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Tagliente/Freddo | Accuratezza, Leggera", "comeOttenere": "Mercanti elfici.", "descrizione": "Filo sottile che mantiene il gelo; efficace contro creature infiammabili." },
    { "id": "falchione_corto_corsaro", "nome": "Falchione Corto da Corsaro", "tipo": "Arma Leggera", "tags": ["arma leggera", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.6, "costo": "40 MO", "vendita": "20 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Tagliente | Accuratezza, Leggera", "comeOttenere": "Armerie portuali.", "descrizione": "Lama larga in punta; ottima per recidere funi e sartiame." },
    { "id": "khopesh_rituale_sabbia", "nome": "Khopesh Rituale della Sabbia", "tipo": "Arma Media", "tags": ["arma media", "bottino", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "130 MO", "vendita": "65 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente | Uncinata, Disarmo +1", "comeOttenere": "Bottino.", "descrizione": "Curvatura pensata per agganciare scudi o armi nemiche." },
    { "id": "scimitarra_mezzaluna_druidica", "nome": "Scimitarra Mezzaluna Druidica", "tipo": "Arma Leggera", "tags": ["arma leggera", "reliquia", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.1, "costo": "220 MO", "vendita": "110 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente/Radioso | Reliquia, Accuratezza", "comeOttenere": "Reliquia.", "descrizione": "Lama a falce lunare; emette luce fioca a comando." },
    { "id": "sciabola_duello_trovatore", "nome": "Sciabola da Duello del Trovatore", "tipo": "Arma Media", "tags": ["arma media", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.3, "costo": "85 MO", "vendita": "42 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente | Accuratezza", "comeOttenere": "Armerie.", "descrizione": "Guardia a campana leggera; ideale per Bardi combattenti." },
    { "id": "scimitarra_vento_tagliente", "nome": "Scimitarra del Vento Tagliente", "tipo": "Arma Leggera", "tags": ["arma leggera", "reliquia", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.2, "costo": "380 MO", "vendita": "190 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Tagliente/Aria | Reliquia, Leggera", "comeOttenere": "Reliquia.", "descrizione": "Il fendente estende la portata di 1,5m contro un singolo bersaglio (1/turno)." },
    { "id": "stiletto_curvo_ombra", "nome": "Stiletto Curvo dell'Ombra", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.7, "costo": "150 MO", "vendita": "75 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Perforante/Tagliente | Accuratezza, Leggera", "comeOttenere": "Bottino.", "descrizione": "Doppia curvatura per colpi di striscio e attacchi furtivi." },
    { "id": "scimitarra_marea_astrale", "nome": "Scimitarra della Marea Astrale", "tipo": "Arma Media", "tags": ["arma media", "artefatto", "scimitarra"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.6, "costo": "Unico", "vendita": "Non in vendita", "ca": 0, "danno": "1d10", "proprieta": "1d10 Tagliente/Forza | Artefatto, Accuratezza", "comeOttenere": "Artefatto.", "descrizione": "Lama ondulata che vibra come acqua; su critico spinge il bersaglio di 3m." },

    // --- 10 CLAVE, MAZZE & ARMI SEMPLICI ---
    { "id": "clava_nodosi_ferro", "nome": "Clava Nodosi in Ferro", "tipo": "Arma Leggera", "tags": ["arma leggera", "clava"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.5, "costo": "2 MO", "vendita": "1 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Leggera", "comeOttenere": "Armerie o bottino.", "descrizione": "Clava compatta con borchie; adatta a Monaco, Chierico e Druido." },
    { "id": "mazza_chierico_tempio", "nome": "Mazza del Tempio", "tipo": "Arma Media", "tags": ["arma media", "mazza"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.0, "costo": "8 MO", "vendita": "4 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Focus Sacro", "comeOttenere": "Tempio o armerie.", "descrizione": "Mazza cerimoniale con testa flangiata; utilizzabile come simbolo sacro." },
    { "id": "martello_leggero_artefice", "nome": "Martello Leggero dell'Artefice", "tipo": "Arma Leggera", "tags": ["arma leggera", "martello"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.1, "costo": "12 MO", "vendita": "6 MO", "ca": 0, "danno": "1d4", "proprieta": "1d4 Contundente | Leggera, Lancio (6/18m)", "comeOttenere": "Officine.", "descrizione": "Strumento da lavoro e difesa; utile per ribadire chiodi e piastre." },
    { "id": "mazza_frantoio_costrutti", "nome": "Mazza Frantoio per Costrutti", "tipo": "Arma Media", "tags": ["arma media", "bottino", "mazza"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.3, "costo": "65 MO", "vendita": "32 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Contundente | +1d4 contro Costrutti", "comeOttenere": "Bottino.", "descrizione": "Testa pesante studiata per incrinare corazze e giunti meccanici." },
    { "id": "tonfa_monastica_legno_ferro", "nome": "Tonfa Monastica in Legno di Ferro", "tipo": "Arma Leggera", "tags": ["arma leggera", "clava"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.9, "costo": "20 MO", "vendita": "10 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Leggera, Parata +1", "comeOttenere": "Monasteri.", "descrizione": "Arma da disciplina per Monaco; concede +1 CA se usi la Reazione per deviare." },
    { "id": "nunchaku_catena_corta", "nome": "Nunchaku a Catena Corta", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "clava"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.8, "costo": "30 MO", "vendita": "15 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente | Leggera, Disarmo", "comeOttenere": "Bottino.", "descrizione": "Due aste snodate; ottime per combinazioni rapide e controllo del polso." },
    { "id": "mazza_incensiere_cineraria", "nome": "Mazza Incensiere Cineraria", "tipo": "Arma Media", "tags": ["arma media", "reliquia", "mazza"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.2, "costo": "240 MO", "vendita": "120 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Contundente/Radioso | Reliquia", "comeOttenere": "Reliquia.", "descrizione": "Rilascia incenso consacrato a ogni colpo; +1d4 Radioso contro non morti." },
    { "id": "clava_chiodata_patto", "nome": "Clava Chiodata del Patto", "tipo": "Arma Leggera", "tags": ["arma leggera", "bottino", "clava"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.6, "costo": "85 MO", "vendita": "42 MO", "ca": 0, "danno": "1d6", "proprieta": "1d6 Contundente/Necrotico | Leggera", "comeOttenere": "Bottino.", "descrizione": "Chiodi in ossidiana legati a cuoio scuro; indicata per Warlock in mischia." },
    { "id": "mazza_battito_campana", "nome": "Mazza Battito di Campana", "tipo": "Arma Media", "tags": ["arma media", "reliquia", "mazza"], "effettoTipo": "altro", "curaPF": 0, "peso": 2.6, "costo": "310 MO", "vendita": "155 MO", "ca": 0, "danno": "1d8", "proprieta": "1d8 Contundente/Sonoro | Reliquia", "comeOttenere": "Reliquia.", "descrizione": "Risuona come un bronzo sacro; su critico assorda il bersaglio per 1 round." },
    { "id": "maglio_tascabile_ingranaggi", "nome": "Maglio Tascabile a Ingranaggi", "tipo": "Arma Leggera", "tags": ["arma leggera", "artefatto", "maglio"], "effettoTipo": "altro", "curaPF": 0, "peso": 1.2, "costo": "Unico", "vendita": "Non in vendita", "ca": 0, "danno": "1d8", "proprieta": "1d8 Forza/Contundente | Artefatto, Leggera", "comeOttenere": "Artefatto.", "descrizione": "Si espande a molla all'impatto; pensato per Artefice e combattenti agili." },

    // --- AMULETI ---
    { "id": "ciondolo_contapassi", "nome": "Ciondolo del Contapassi", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "25 MO", "vendita": "12 MO", "ca": 0, "danno": "", "proprieta": "+1 danno su carica (6m in linea retta)", "comeOttenere": "Mercanti.", "descrizione": "Quando ti muovi in linea retta per almeno 6m senza fermarti, il prossimo attacco ottiene +1 al danno." },
    { "id": "medaglione_spilla_rotta", "nome": "Medaglione della Spilla Rotta", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "30 MO", "vendita": "15 MO", "ca": 0, "danno": "", "proprieta": "1d4 PF Temporanei | Automatico", "comeOttenere": "Mercanti.", "descrizione": "Se un'arma non magica si rompe o subisce un malus contro di te, ottieni 1d4 PF Temporanei." },
    { "id": "amuleto_filtro_rame", "nome": "Amuleto del Filtro di Rame", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "40 MO", "vendita": "20 MO", "ca": 0, "danno": "", "proprieta": "Vantaggio TS inalazione | Passivo", "comeOttenere": "Mercanti.", "descrizione": "Concede Vantaggio ai Tiri Salvezza contro l'inalazione di fumi, spore o nebbie tossiche." },
    { "id": "talismano_bilancia_sbilenca", "nome": "Talismano della Bilancia Sbilenca", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "55 MO", "vendita": "27 MO", "ca": 0, "danno": "", "proprieta": "Rilancio 1–2 sui dadi danno | 1/Riposo Breve", "comeOttenere": "Mercanti.", "descrizione": "Quando ottieni 1 o 2 su un dado di danno (non d20), puoi ritirarlo e devi usare il nuovo risultato." },
    { "id": "corda_intrecciata_marinaio", "nome": "Corda Intrecciata del Marinaio", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "35 MO", "vendita": "17 MO", "ca": 0, "danno": "", "proprieta": "No Svantaggio nuoto, respiro x2", "comeOttenere": "Mercanti.", "descrizione": "In acqua profonda non subisci Svantaggio ad Atletica per nuotare e raddoppi l'apnea." },
    { "id": "piastrina_tamburino", "nome": "Piastrina del Tamburino", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "45 MO", "vendita": "22 MO", "ca": 0, "danno": "", "proprieta": "+2 PF Temporanei su Aiuto | Raggio 9m", "comeOttenere": "Mercanti.", "descrizione": "Quando usi l'Azione di Aiuto su un alleato entro 9m, ottiene anche 2 PF Temporanei." },
    { "id": "occhio_vetro_cartografo", "nome": "Occhio di Vetro del Cartografo", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "60 MO", "vendita": "30 MO", "ca": 0, "danno": "", "proprieta": "+3 Investigazione o Percezione | 1/Riposo Lungo", "comeOttenere": "Mercanti.", "descrizione": "Dopo 1 minuto di ispezione su mappa o congegno, +3 a Investigazione o Percezione." },
    { "id": "spilla_schivacolpi", "nome": "Spilla del Schivacolpi", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "70 MO", "vendita": "35 MO", "ca": 0, "danno": "", "proprieta": "Spostamento 1,5m | Nessun attacco d'opportunità", "comeOttenere": "Mercanti.", "descrizione": "Se un nemico ti manca in mischia con margine 1, ti muovi di 1,5m senza attacchi d'opportunità." },
    { "id": "campanello_mutevole", "nome": "Campanello Mutevole", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "50 MO", "vendita": "25 MO", "ca": 0, "danno": "", "proprieta": "Svantaggio Furtività (4,5m), no sorprese sonore", "comeOttenere": "Mercanti.", "descrizione": "Finché suona, Svantaggio a Furtività entro 4,5m, ma niente sorprese sonore." },
    { "id": "gemma_rammendo_rapido", "nome": "Gemma del Rammendo Rapido", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "80 MO", "vendita": "40 MO", "ca": 0, "danno": "", "proprieta": "Riparazione non magica | Riposo Breve", "comeOttenere": "Mercanti.", "descrizione": "Ripara un'arma o armatura non magica danneggiata senza materiali aggiuntivi." },
    { "id": "collana_riflesso_acciaio", "nome": "Collana del Riflesso d'Acciaio", "tipo": "Amuleto", "tags": ["amuleto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "320 MO", "vendita": "160 MO", "ca": 0, "danno": "", "proprieta": "Riduzione 1d10 + Mod. (DES/COS) | 1/round", "comeOttenere": "Mercanti d'élite.", "descrizione": "Il primo proiettile non magico a distanza del round infligge 1d10 + Mod. danni in meno." },
    { "id": "sigillo_faglia_minore", "nome": "Sigillo della Faglia Minore", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "450 MO", "vendita": "225 MO", "ca": 0, "danno": "", "proprieta": "Scambio posizione (9m) | Azione Bonus, 1/combattimento", "comeOttenere": "Reliquia.", "descrizione": "Scambi di posizione con un oggetto o alleato consenziente entro 9m." },
    { "id": "ciondolo_contrappeso_divino", "nome": "Ciondolo del Contrappeso Divino", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "500 MO", "vendita": "250 MO", "ca": 0, "danno": "", "proprieta": "Requisiti Forza -1, no malus velocità", "comeOttenere": "Reliquia.", "descrizione": "Riduce di 1 i requisiti di Forza di armature/scudi e annulla il malus di velocità." },
    { "id": "maschera_ossidiana_selia", "nome": "Maschera d'Ossidiana di Selia", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.4, "costo": "580 MO", "vendita": "290 MO", "ca": 0, "danno": "", "proprieta": "+1d6 Psichico | Penombra/Oscurità, 1/turno", "comeOttenere": "Reliquia.", "descrizione": "Armi Accuratezza o Leggere infliggono +1d6 danni psichici extra." },
    { "id": "anello_pendaglio_sven", "nome": "Anello-Pendaglio di Sven", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "620 MO", "vendita": "310 MO", "ca": 0, "danno": "", "proprieta": "+1d8 Contundente | Ricarica 5-6", "comeOttenere": "Reliquia.", "descrizione": "Contro armature metalliche o costrutti in mischia, +1d8 danni contundenti." },
    { "id": "cuore_brina_aisu", "nome": "Cuore di Brina di Aisu", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "1.400 MO", "vendita": "700 MO", "ca": 0, "danno": "", "proprieta": "Resistenza Freddo, conversione PF Temp. | 1/Riposo Lungo", "comeOttenere": "Reliquia.", "descrizione": "Converte metà dei danni da freddo subiti in PF Temporanei fino al turno successivo." },
    { "id": "prisma_doppia_scia", "nome": "Prisma della Doppia Scia", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "1.850 MO", "vendita": "925 MO", "ca": 0, "danno": "", "proprieta": "Replica 50% danno base (3m) | 1/turno", "comeOttenere": "Reliquia.", "descrizione": "Una replica spettrale infligge metà danno base a un secondo bersaglio entro 3m." },
    { "id": "reliquiario_giuramento_spezzato", "nome": "Reliquiario del Giuramento Spezzato", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "2.200 MO", "vendita": "1.100 MO", "ca": 0, "danno": "", "proprieta": "Anti-blocco cure, PF Temp. da necrotico | 1/Riposo Lungo", "comeOttenere": "Reliquia.", "descrizione": "Le cure ricevute non possono essere bloccate; danno necrotico genera PF Temp." },
    { "id": "corona_scintille_vespera", "nome": "Corona di Scintille di Vespera", "tipo": "Amuleto", "tags": ["amuleto", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "2.600 MO", "vendita": "1.300 MO", "ca": 0, "danno": "", "proprieta": "+1d8 Fulmine, arco critico 2d6 (6m)", "comeOttenere": "Reliquia.", "descrizione": "+1d8 danni da fulmine in movimento; su critico l'arco salta entro 6m per 2d6." },
    { "id": "occhio_confine_sheridan_equinox", "nome": "Occhio del Confine (Sheridan & Equinox)", "tipo": "Amuleto", "tags": ["amuleto", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "4.000 MO", "vendita": "Non in vendita", "ca": 0, "danno": "", "proprieta": "Resta a 1 PF, teletrasporto 12m, +2d6 | Artefatto", "comeOttenere": "Artefatto.", "descrizione": "A 0 PF resti a 1 PF, teletrasporti 12m e i prossimi attacchi fanno +2d6 radiosi o necrotici." },
    { "id": "medaglione_guerra_scheggiato", "nome": "Medaglione di Guerra scheggiato (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "12 MO", "vendita": "5 MO", "ca": 0, "danno": "", "proprieta": "+2 Carisma (fazione/battaglia) | Bottino", "comeOttenere": "Bottino.", "descrizione": "+2 a Intimidire o Persuasione contro fazioni legate alla battaglia d'origine." },
    { "id": "anelli_strappati_vittime", "nome": "Anelli strappati alle vittime (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "20 MO", "vendita": "10 MO", "ca": 0, "danno": "", "proprieta": "Ripetizione Intuizione/Indagare | Bottino", "comeOttenere": "Bottino.", "descrizione": "Ripeti una prova di Intuizione o Indagare davanti a PNG legati alle vittime." },
    { "id": "cristallo_risonanza_vocale", "nome": "Cristallo di Risonanza Vocale (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "24 MO", "vendita": "12 MO", "ca": 0, "danno": "", "proprieta": "+1 CD sonoro/canti, raggio 90m | Bottino", "comeOttenere": "Bottino.", "descrizione": "Amplifica voce o segnali fino a 90m e concede +1 alla CD di effetti sonori." },
    { "id": "medaglia_militare_consacrata", "nome": "Medaglia Militare Consacrata (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "60 MO", "vendita": "30 MO", "ca": 0, "danno": "", "proprieta": "3 PF Temporanei (9m) | Bottino", "comeOttenere": "Bottino.", "descrizione": "Autorità militare e, come Azione Bonus, 3 PF Temporanei a un alleato entro 9m." },
    { "id": "simbolo_sacro_corrotto_ishtar", "nome": "Simbolo Sacro Corrotto di Ishtar (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "160 MO", "vendita": "80 MO", "ca": 0, "danno": "", "proprieta": "Conversione radioso/necrotico | Bottino", "comeOttenere": "Bottino.", "descrizione": "Converte danni radiosi in necrotici o viceversa (1/turno)." },
    { "id": "diapason_argento_astrale", "nome": "Diapason d'Argento Astrale (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "180 MO", "vendita": "90 MO", "ca": 0, "danno": "", "proprieta": "2d6 Sonoro (barriere/costrutti) | Bottino", "comeOttenere": "Bottino.", "descrizione": "Come Azione infligge 2d6 danni sonori a una barriera o costrutto entro 9m." },
    { "id": "nucleo_fuoco_celeste", "nome": "Nucleo di Fuoco Celeste (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "200 MO", "vendita": "100 MO", "ca": 0, "danno": "", "proprieta": "+1d4 Fuoco o Radioso | Bottino", "comeOttenere": "Bottino.", "descrizione": "Attacchi o incantesimi aggiungono +1d4 danni di Fuoco o Radiosi." },
    { "id": "cristal_cuore_aisu", "nome": "Cristal-Cuore di Aisu (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "240 MO", "vendita": "120 MO", "ca": 0, "danno": "", "proprieta": "Riduzione Freddo 3, rallentamento 3m | Bottino", "comeOttenere": "Bottino.", "descrizione": "Riduce di 3 i danni da freddo e rallenta di 3m il bersaglio colpito da freddo." },
    { "id": "occhio_psionico_intatto", "nome": "Occhio Psionico Intatto (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "400 MO", "vendita": "200 MO", "ca": 0, "danno": "", "proprieta": "Vantaggio Percezione, +1d6 Psichico | Bottino", "comeOttenere": "Bottino.", "descrizione": "Vantaggio a Percezione contro invisibili e +1d6 danni psichici extra." },
    { "id": "cuore_tempesta", "nome": "Cuore della Tempesta (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "400 MO", "vendita": "200 MO", "ca": 0, "danno": "", "proprieta": "Scatto 9m, 2d6 Fulmine | Bottino", "comeOttenere": "Bottino.", "descrizione": "Azione Bonus: scatti 9m lasciando una scarica da 2d6 fulmine adiacente." },
    { "id": "nucleo_triplo_conflitto", "nome": "Nucleo Triplo del Conflitto (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.3, "costo": "600 MO", "vendita": "300 MO", "ca": 0, "danno": "", "proprieta": "+1d6 Fuoco/Acido/Fulmine | Bottino", "comeOttenere": "Bottino.", "descrizione": "Scegli uno dei tre elementi a inizio turno per aggiungere +1d6." },
    { "id": "cristallo_gravita_pura", "nome": "Cristallo di Gravità Pura (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.4, "costo": "800 MO", "vendita": "400 MO", "ca": 0, "danno": "", "proprieta": "Attrazione/spinta 6m (9m) | Bottino", "comeOttenere": "Bottino.", "descrizione": "Come Azione attiri o spingi di 6m una creatura Grande o inferiore entro 9m." },
    { "id": "gemma_anime_infrante", "nome": "Gemma delle Anime Infrante (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino", "reliquia"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "Unico", "vendita": "600 MO", "ca": 0, "danno": "", "proprieta": "Cariche (max 3): +1d8 PF Temp. o Necrotico", "comeOttenere": "Bottino.", "descrizione": "Accumula cariche da nemici morti entro 9m spendibili per +1d8 PF Temp. o Necrotico." },
    { "id": "cuore_gelo_assoluto", "nome": "Cuore del Gelo Assoluto (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.5, "costo": "Unico", "vendita": "800 MO", "ca": 0, "danno": "", "proprieta": "Immunità gelo, area difficile 6m | 1/Riposo Lungo", "comeOttenere": "Bottino.", "descrizione": "Immunità alle penalità di gelo e congela il terreno in un raggio di 6m." },
    { "id": "scintilla_creatore", "nome": "Scintilla del Creatore (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.2, "costo": "Unico", "vendita": "Non in vendita", "ca": 0, "danno": "", "proprieta": "Resurrezione (metà PF) | Artefatto unico", "comeOttenere": "Bottino.", "descrizione": "Riporta in vita una creatura morta da non più di 24 ore con metà PF." },
    { "id": "pietra_equilibrio_cosmico", "nome": "Pietra dell'Equilibrio Cosmico (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino", "artefatto"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.6, "costo": "Unico", "vendita": "Non in vendita", "ca": 0, "danno": "", "proprieta": "Sigilla/plasma territori, stabilizza 18m", "comeOttenere": "Bottino.", "descrizione": "Sigilla Zone Inabitabili e in combattimento stabilizza alleati a 0 PF entro 18m." },
    { "id": "eredita_divina_suprema", "nome": "Eredità Divina Suprema (bottino)", "tipo": "Amuleto", "tags": ["amuleto", "bottino"], "effettoTipo": "altro", "curaPF": 0, "peso": 0.1, "costo": "Unico", "vendita": "Non in vendita", "ca": 0, "danno": "", "proprieta": "+1 caratteristica o +2 CD | Ricompensa finale", "comeOttenere": "Bottino.", "descrizione": "Benedizione divina: +1 a un punteggio di caratteristica o +2 a una CD." }
];

const listenersCatalogo = new Set();

function escapeHtml(valore) {
    return String(valore ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function slugifyId(testo) {
    return String(testo || "oggetto")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "") || "oggetto";
}

function estraiDadoDefaultPerTipo(tipo) {
    const t = String(tipo || "").toLowerCase();
    if (!t.includes("arma")) return "";
    if (t.includes("leggera")) return "1d4";
    if (t.includes("media")) return "1d8";
    if (t.includes("pesante")) return "2d6";
    return "1d6";
}

function normalizzaOggettoCustom(obj) {
    if (!obj || typeof obj !== "object" || !obj.nome) return null;
    const tipo = String(obj.tipo || "Oggetto");
    const baseTags = Array.isArray(obj.tags) ? obj.tags.map(t => String(t).toLowerCase().trim()).filter(Boolean) : [];
    const isDifensivo = tipo.toLowerCase().includes("armatura") || tipo.toLowerCase().includes("scudo");
    const isArma = tipo.toLowerCase().includes("arma") || baseTags.some(tag => tag === "arma" || tag.startsWith("arma "));
    const isConsumabile = tipo.toLowerCase() === "consumabile";
    const effettoTipo = (isConsumabile && obj.effettoTipo === "curativo") ? "curativo" : "altro";
    const curaPF = effettoTipo === "curativo" ? Math.max(0, parseInt(obj.curaPF, 10) || 0) : 0;
    const ca = isDifensivo ? Math.max(0, parseInt(obj.ca, 10) || 0) : 0;
    const dannoRaw = String(obj.danno || "").trim();
    const danno = dannoRaw || (isArma ? estraiDadoDefaultPerTipo(tipo) : "");
    const peso = Math.max(0, parseFloat(String(obj.peso ?? 0).replace(",", ".")) || 0);
    const nomeStr = String(obj.nome).trim();
    const descStr = String(obj.descrizione || "");
    const tags = filtraTagAmmessi(baseTags, tipo, { includiCustom: true, nome: nomeStr, descrizione: descStr });
    return {
        ...obj,
        id: String(obj.id || `${slugifyId(nomeStr)}_${Date.now()}`),
        nome: nomeStr,
        tipo,
        tags,
        effettoTipo,
        curaPF,
        peso,
        costo: String(obj.costo || "—"),
        vendita: String(obj.vendita || ""),
        ca,
        danno,
        proprieta: obj.proprieta || (ca > 0 ? `CA: ${tipo.toLowerCase().includes("scudo") ? "+" : ""}${ca}` : (danno ? `${danno} Danni` : "")),
        comeOttenere: obj.comeOttenere || "Creato dal Master.",
        descrizione: descStr,
        custom: true
    };
}

function caricaCatalogoPersonalizzato() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CATALOGO_CUSTOM);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.map(normalizzaOggettoCustom).filter(Boolean);
    } catch (_) {
        return [];
    }
}

function salvaCatalogoPersonalizzato(listaCustom) {
    const normalizzati = (Array.isArray(listaCustom) ? listaCustom : [])
        .map(normalizzaOggettoCustom)
        .filter(Boolean);
    try {
        localStorage.setItem(STORAGE_KEY_CATALOGO_CUSTOM, JSON.stringify(normalizzati));
    } catch (_) {}
    listenersCatalogo.forEach(fn => {
        try { fn(normalizzati); } catch (_) {}
    });
    return normalizzati;
}

// --- COLLEGAMENTO SALVA / CARICA CAMPAGNA (diagnostica.js) ---
export function ottieniCatalogoPersonalizzatoMaster() {
    return caricaCatalogoPersonalizzato().map(o => ({ ...o }));
}

export function importaCatalogoPersonalizzatoMaster(listaOggetti = [], { sostituisci = false } = {}) {
    const incoming = (Array.isArray(listaOggetti) ? listaOggetti : [])
        .map(normalizzaOggettoCustom)
        .filter(Boolean);
    if (sostituisci) {
        return salvaCatalogoPersonalizzato(incoming);
    }
    const attuali = caricaCatalogoPersonalizzato();
    const mappa = new Map(attuali.map(o => [o.id, o]));
    for (const o of incoming) {
        mappa.set(o.id, o);
    }
    return salvaCatalogoPersonalizzato(Array.from(mappa.values()));
}

export function salvaCatalogoPersonalizzatoCampagna(listaOggetti = []) {
    return importaCatalogoPersonalizzatoMaster(listaOggetti, { sostituisci: true });
}

export async function sincronizzaCatalogoMasterConStanza(database, stanzaId) {
    const db = database || getDatabase();
    const id = risolviStanzaId(stanzaId);
    if (!db || !id) return false;
    const custom = ottieniCatalogoPersonalizzatoMaster();
    await update(ref(db, `stanze/${id}`), { catalogoOggettiCustom: custom });
    return true;
}

if (typeof window !== "undefined") {
    window.addEventListener("dnd:campagna-caricata", (ev) => {
        const d = ev && ev.detail ? ev.detail : {};
        const lista = d.catalogoOggettiCustom || d.oggettiCustomMaster || (d.stanza && d.stanza.catalogoOggettiCustom);
        if (Array.isArray(lista)) {
            importaCatalogoPersonalizzatoMaster(lista, { sostituisci: false });
        }
    });
}

function estraiIdStanzaDaLink(link = window.location.href) {
    if (!link) return "";
    try {
        const url = new URL(link, window.location.origin);
        const param = url.searchParams.get("stanza");
        if (param) {
            const m = String(param).match(/(\d+)\s*$/);
            if (m) return m[1];
        }
    } catch (_) {}
    const m = String(link).match(/[?&]stanza=(\d+)(?:[&#]|$)|(\d{6,})\s*$/);
    return m ? (m[1] || m[2]) : "";
}

function getIconaTipo(tipo, tags = []) {
    const t = String(tipo || "").toLowerCase();
    const tagList = Array.isArray(tags) ? tags.map(x => String(x).toLowerCase()) : [];
    const hasTagArmatura = tagList.some(tag => tag.startsWith("armatura"));
    const hasTagArma = tagList.some(tag => tag.startsWith("arma"));

    if (hasTagArmatura || t.includes("armatura")) return "🦺";
    if (t.includes("scudo") || tagList.includes("scudo")) return "🔰";
    if (hasTagArma || t.includes("arma")) return "⚔️";
    if (t.includes("amuleto") || tagList.includes("amuleto")) return "📿";
    if (t.includes("consumabile") || t.includes("pozione") || tagList.includes("consumabile")) return "🧪";
    if (t.includes("kit") || tagList.includes("kit")) return "🧰";
    return "🎒";
}

function normalizzaArrayZaino(raw) {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw.filter(Boolean).map(x => ({ ...x }));
    if (typeof raw === "object") {
        return Object.entries(raw)
            .filter(([, v]) => v && typeof v === "object")
            .map(([k, v]) => ({ id: v.id || k, ...v }));
    }
    return [];
}

function calcolaPesoTotalePG(datiPG) {
    let totale = 0;
    const zaino = normalizzaArrayZaino(datiPG.inventarioZaino || datiPG.inventario);
    zaino.forEach(obj => {
        const pesoUnit = parseFloat(String(obj.peso ?? 0).replace(",", ".")) || 0;
        const qta = Math.max(1, parseInt(obj.quantita, 10) || 1);
        totale += pesoUnit * qta;
    });
    const eq = datiPG.equipaggiamento || {};
    Object.values(eq).forEach(obj => {
        if (obj && typeof obj === "object") {
            const pesoUnit = parseFloat(String(obj.peso ?? 0).replace(",", ".")) || 0;
            const qta = Math.max(1, parseInt(obj.quantita, 10) || 1);
            totale += pesoUnit * qta;
        }
    });
    return Math.round(totale * 100) / 100;
}

function risolviStanzaId(stanzaPassata) {
    const daPassata = estraiIdStanzaDaLink(stanzaPassata) || String(stanzaPassata || "").trim();
    if (daPassata) return daPassata;
    const daUrl = estraiIdStanzaDaLink(window.location.href);
    if (daUrl) return daUrl;
    const storageVal = localStorage.getItem("idStanzaPredefinita") || localStorage.getItem("stanzaIdAttuale") || localStorage.getItem("ultimaStanzaDnd") || "";
    return estraiIdStanzaDaLink(storageVal) || storageVal.trim() || "";
}

function chiaveCachePGStanza(stanzaId) {
    return `dnd_oggetti_pg_cache_${stanzaId}_v1`;
}

function caricaCachePGStanza(stanzaId, { ignoraScadenza = false } = {}) {
    if (!stanzaId || typeof localStorage === "undefined") return null;
    try {
        const raw = localStorage.getItem(chiaveCachePGStanza(stanzaId));
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.lista)) return null;
        if (!ignoraScadenza && (Date.now() - (parsed.ts || 0)) > TTL_CACHE_PG_MS) return null;
        return parsed.lista;
    } catch (_) {
        return null;
    }
}

function salvaCachePGStanza(stanzaId, lista) {
    if (!stanzaId || typeof localStorage === "undefined") return;
    try {
        localStorage.setItem(chiaveCachePGStanza(stanzaId), JSON.stringify({
            ts: Date.now(),
            lista: Array.isArray(lista) ? lista : []
        }));
    } catch (_) {}
}

async function caricaGiocatoriStanza(database, stanzaId, { forzaRete = false } = {}) {
    if (!database || !stanzaId) return [];
    if (!forzaRete) {
        const cached = caricaCachePGStanza(stanzaId);
        if (cached) return cached;
    }
    try {
        const snap = await get(child(ref(database), `stanze/${stanzaId}`));
        const stanza = snap.val();
        if (!stanza) return caricaCachePGStanza(stanzaId, { ignoraScadenza: true }) || [];
        const mappaPG = new Map();
        if (stanza.personaggi && typeof stanza.personaggi === "object") {
            Object.entries(stanza.personaggi).forEach(([chiave, pg]) => {
                if (!chiave || chiave === "Master") return;
                const dati = (pg && typeof pg === "object") ? pg : {};
                mappaPG.set(chiave, { chiaveFirebase: chiave, nomePG: dati.nomePG || chiave, classe: dati.classe || "", pesoAttuale: calcolaPesoTotalePG(dati) });
            });
        }
        if (stanza.giocatori && typeof stanza.giocatori === "object") {
            Object.entries(stanza.giocatori).forEach(([nome, ruolo]) => {
                if (!nome || nome === "Master" || ruolo === "Master") return;
                if (!mappaPG.has(nome)) {
                    const dati = (stanza.personaggi && stanza.personaggi[nome]) || {};
                    mappaPG.set(nome, { chiaveFirebase: nome, nomePG: dati.nomePG || nome, classe: dati.classe || "", pesoAttuale: calcolaPesoTotalePG(dati) });
                }
            });
        }
        const lista = Array.from(mappaPG.values());
        salvaCachePGStanza(stanzaId, lista);
        return lista;
    } catch (_) {
        return caricaCachePGStanza(stanzaId, { ignoraScadenza: true }) || [];
    }
}

async function assegnaOggettoAPG(database, stanzaId, elencoChiaviPG, oggettoBase, quantita) {
    const qta = Math.max(1, parseInt(quantita, 10) || 1);
    const pesoUnit = Math.max(0, parseFloat(String(oggettoBase.peso ?? 0).replace(",", ".")) || 0);
    const caVal = parseInt(oggettoBase.ca ?? oggettoBase.bonusCA ?? 0, 10) || 0;
    const dannoVal = String(oggettoBase.danno || "").trim();
    const isConsumabile = String(oggettoBase.tipo || "").toLowerCase() === "consumabile";
    const effettoTipo = (isConsumabile && oggettoBase.effettoTipo === "curativo") ? "curativo" : "altro";
    const curaPF = effettoTipo === "curativo" ? Math.max(0, parseInt(oggettoBase.curaPF, 10) || 0) : 0;

    for (const chiavePG of elencoChiaviPG) {
        const pgPath = `stanze/${stanzaId}/personaggi/${chiavePG}`;
        const snap = await get(child(ref(database), pgPath));
        const datiPG = snap.val() || { nomePG: chiavePG };
        const zainoAttuale = normalizzaArrayZaino(datiPG.inventarioZaino || datiPG.inventario);
        const idx = zainoAttuale.findIndex(item =>
            item.nome === oggettoBase.nome &&
            (parseFloat(item.peso) || 0) === pesoUnit &&
            (parseInt(item.ca, 10) || 0) === caVal &&
            String(item.danno || "").trim() === dannoVal &&
            (item.effettoTipo || "altro") === effettoTipo &&
            (parseInt(item.curaPF, 10) || 0) === curaPF
        );
        if (idx >= 0) {
            const vecchiaQta = Math.max(1, parseInt(zainoAttuale[idx].quantita, 10) || 1);
            zainoAttuale[idx] = { ...zainoAttuale[idx], quantita: vecchiaQta + qta, effettoTipo, curaPF };
        } else {
            zainoAttuale.push({
                id: `${oggettoBase.id || "item"}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                nome: oggettoBase.nome,
                tipo: oggettoBase.tipo || "Oggetto",
                effettoTipo,
                curaPF,
                peso: pesoUnit,
                quantita: qta,
                costo: oggettoBase.costo || "",
                vendita: oggettoBase.vendita || "",
                descrizione: oggettoBase.descrizione || "",
                ca: caVal,
                danno: dannoVal
            });
        }
        await update(ref(database, pgPath), {
            inventarioZaino: zainoAttuale,
            pesoAttuale: calcolaPesoTotalePG({ ...datiPG, inventarioZaino: zainoAttuale })
        });
    }
}

export function apriSchermataOggettiMaster(arg1, arg2) {
    let database = (arg1 && typeof arg1 === "object") ? arg1 : getDatabase();
    let stanzaId = risolviStanzaId((arg1 && typeof arg1 === "object") ? arg2 : arg1);
    if (stanzaId) {
        localStorage.setItem("idStanzaPredefinita", stanzaId);
        localStorage.setItem("stanzaIdAttuale", stanzaId);
    }

    let customCatalogo = caricaCatalogoPersonalizzato();
    let catalogo = [...customCatalogo, ...OGGETTI_INIZIALI];
    let giocatori = [];
    let modalOggetti = document.getElementById("modal-oggetti-master");

    const ricomponiCatalogo = () => {
        customCatalogo = caricaCatalogoPersonalizzato();
        catalogo = [...customCatalogo, ...OGGETTI_INIZIALI];
    };

    const aggiornaCampiCreazione = () => {
        const tipo = document.getElementById("crea-tipo")?.value || "Oggetto";
        const boxArmatura = document.getElementById("box-crea-armatura");
        const boxArma = document.getElementById("box-crea-arma");
        const boxConsumabile = document.getElementById("box-crea-consumabile");
        const effetto = document.getElementById("crea-effetto-consumabile")?.value || "altro";
        const boxPF = document.getElementById("box-crea-pf");

        const isDifensivo = tipo.toLowerCase().includes("armatura") || tipo.toLowerCase().includes("scudo");
        const isArma = tipo.toLowerCase().includes("arma");
        const isConsumabile = tipo.toLowerCase() === "consumabile";

        if (boxArmatura) boxArmatura.style.display = isDifensivo ? "inline-flex" : "none";
        if (boxArma) boxArma.style.display = isArma ? "inline-flex" : "none";
        if (boxConsumabile) boxConsumabile.style.display = isConsumabile ? "inline-flex" : "none";
        if (boxPF) boxPF.style.display = (isConsumabile && effetto === "curativo") ? "inline-flex" : "none";
    };

    const renderizzaListaPG = () => {
        const boxPG = document.getElementById("lista-pg-assegnazione");
        const inputStanza = document.getElementById("input-stanza-master");
        if (inputStanza && inputStanza.value !== stanzaId) inputStanza.value = stanzaId;
        if (!boxPG) return;

        const stanzaSafe = escapeHtml(stanzaId);
        if (!stanzaId) {
            boxPG.innerHTML = `<span style="color:#ff9999;font-size:13px;">Nessun ID stanza rilevato.</span>`;
            return;
        }
        if (giocatori.length === 0) {
            boxPG.innerHTML = `<span style="color:#aaa;font-size:13px;">Nessun PG nella stanza <b>${stanzaSafe}</b>.</span>`;
            return;
        }
        boxPG.innerHTML = giocatori.map(g => `
            <label style="display:inline-flex;align-items:center;gap:6px;background:#1b1d24;border:1px solid #485066;border-radius:6px;padding:6px 10px;cursor:pointer;font-size:13px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.04);">
                <input type="checkbox" class="chk-pg-destinatario" value="${escapeHtml(g.chiaveFirebase)}">
                <span><b>${escapeHtml(g.nomePG)}</b>${g.classe ? ` <span style="color:#c58af9;">(${escapeHtml(g.classe)})</span>` : ""}</span>
                <span style="color:#66ccff;font-size:11px;background:#12202c;border:1px solid #2d5c78;border-radius:4px;padding:1px 6px;">${escapeHtml(g.pesoAttuale)} kg</span>
            </label>
        `).join("");
    };

    const renderizzaCatalogo = (filtroTesto = "", filtroTag = "") => {
        const contenitore = document.getElementById("contenitore-oggetti-master");
        if (!contenitore) return;
        const q = filtroTesto.trim().toLowerCase();
        const tagQ = filtroTag.trim().toLowerCase();

        const filtrati = catalogo.filter(o => {
            const matchesTesto = !q ||
                o.nome.toLowerCase().includes(q) ||
                (o.tipo || "").toLowerCase().includes(q) ||
                (o.danno || "").toLowerCase().includes(q) ||
                (o.descrizione || "").toLowerCase().includes(q) ||
                (o.proprieta || "").toLowerCase().includes(q);

            const tagsObj = filtraTagAmmessi(o.tags, o.tipo, { includiCustom: Boolean(o.custom), nome: o.nome, descrizione: o.descrizione });
            const matchesTag = !tagQ || tagsObj.some(t => t === tagQ || t.includes(tagQ));
            return matchesTesto && matchesTag;
        });

        if (filtrati.length === 0) {
            contenitore.innerHTML = `<p style="color:#aaa;">Nessun oggetto trovato.</p>`;
            return;
        }

        contenitore.innerHTML = filtrati.map((obj, idx) => {
            const isConsumabile = String(obj.tipo || "").toLowerCase() === "consumabile";
            const isCurativo = isConsumabile && obj.effettoTipo === "curativo";
            const caBadge = (parseInt(obj.ca, 10) || 0) > 0
                ? `<span style="background:#2b233d;border:1px solid #c58af9;color:#e0c3fc;padding:3px 9px;border-radius:4px;font-size:12px;font-weight:bold;">CA: ${obj.tipo.toLowerCase().includes("scudo") ? "+" : ""}${escapeHtml(obj.ca)}</span>`
                : "";
            const dannoBadge = obj.danno
                ? `<span style="background:#3a1d22;border:1px solid #ff7b72;color:#ffb4ad;padding:3px 9px;border-radius:4px;font-size:12px;font-weight:bold;">🎲 Danno: ${escapeHtml(obj.danno)}</span>`
                : "";
            const tagsVisibili = filtraTagAmmessi(obj.tags, obj.tipo, { includiCustom: Boolean(obj.custom), nome: obj.nome, descrizione: obj.descrizione });
            const tagsBadges = tagsVisibili
                .map(t => {
                    const tagSafe = escapeHtml(t);
                    return `<button type="button" class="chip-tag-inline" data-tag="${tagSafe}" style="background:#171920;border:1px solid #475066;color:#cbd5e1;border-radius:12px;padding:2px 9px;font-size:11px;cursor:pointer;">#${tagSafe}</button>`;
                })
                .join(" ");

            return `
                <div class="oggetto-item" data-obj-id="${escapeHtml(obj.id)}" style="background:linear-gradient(180deg,#2c2d35 0%,#23242b 100%);border:1px solid #454857;border-left:4px solid ${obj.custom ? "#ffcc00" : "#ff9900"};border-radius:8px;padding:14px;margin-bottom:14px;box-shadow:0 4px 12px rgba(0,0,0,0.28);">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                        <h3 style="color:#ff9900;margin:0;letter-spacing:0.2px;">${getIconaTipo(obj.tipo, tagsVisibili)} ${escapeHtml(obj.nome)}${obj.custom ? ' <span style="font-size:11px;background:#3a2e00;border:1px solid #ffcc00;color:#ffcc00;padding:2px 7px;border-radius:4px;vertical-align:middle;">CUSTOM</span>' : ''}</h3>
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                            ${caBadge}
                            ${dannoBadge}
                            ${isCurativo ? `<span style="background:#173624;border:1px solid #7bed9f;color:#7bed9f;padding:3px 9px;border-radius:4px;font-size:13px;font-weight:bold;">💚 Curativo: +${escapeHtml(obj.curaPF)} PF</span>` : (isConsumabile ? `<span style="background:#262830;border:1px solid #666;color:#ccc;padding:3px 9px;border-radius:4px;font-size:12px;">Effetto: Altro</span>` : "")}
                            <span style="background:#152533;border:1px solid #66ccff;color:#66ccff;padding:3px 9px;border-radius:4px;font-size:13px;font-weight:bold;">Peso: ${escapeHtml(obj.peso)} kg</span>
                            <button type="button" class="btn-elimina-oggetto" data-obj-id="${escapeHtml(obj.id)}" style="background:#7a1f24;color:#fff;border:1px solid #e05a62;border-radius:4px;padding:3px 9px;cursor:pointer;font-size:12px;font-weight:bold;">🗑️ Elimina</button>
                        </div>
                    </div>
                    <p style="color:#cfd3dc;font-size:13px;margin:7px 0;"><b>Tipo:</b> ${escapeHtml(obj.tipo)} &bull; <b>Costo:</b> <span style="color:#ffcc00;">${escapeHtml(obj.costo || "-")}</span>${obj.vendita ? ` &bull; <b>Vendita:</b> <span style="color:#7bed9f;">${escapeHtml(obj.vendita)}</span>` : ""}</p>
                    ${obj.requisito ? `<p style="color:#d6b4fc;font-size:12px;margin:4px 0;background:#261e36;border-left:3px solid #c58af9;padding:4px 8px;border-radius:0 4px 4px 0;"><b>Requisito:</b> ${escapeHtml(obj.requisito)}</p>` : ""}
                    <p style="color:#f1f3f5;font-size:13px;margin:6px 0 9px 0;line-height:1.45;">${escapeHtml(obj.descrizione || "")}</p>
                    ${tagsBadges ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">${tagsBadges}</div>` : ""}
                    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                        <label style="font-size:13px;color:#ddd;">Quantità: <input type="number" class="qta-oggetto-master" data-index="${idx}" min="1" value="1" style="width:65px;padding:5px;background:#15171d;color:#fff;border:1px solid #596075;border-radius:4px;"></label>
                        <button type="button" class="btn-assegna-oggetto" data-obj-id="${escapeHtml(obj.id)}" style="background:linear-gradient(180deg,#2fb344 0%,#218838 100%);color:#fff;border:1px solid #5cd670;border-radius:4px;padding:6px 12px;cursor:pointer;font-weight:bold;">Assegna ai PG selezionati</button>
                    </div>
                </div>
            `;
        }).join("");

        contenitore.querySelectorAll(".chip-tag-inline").forEach(chip => {
            chip.addEventListener("click", () => {
                const inputTag = document.getElementById("input-ricerca-tag");
                if (inputTag) {
                    inputTag.value = chip.dataset.tag || "";
                    renderizzaCatalogo(
                        document.getElementById("input-ricerca-oggetti")?.value || "",
                        inputTag.value
                    );
                }
            });
        });

        contenitore.querySelectorAll(".btn-elimina-oggetto").forEach(btn => {
            btn.addEventListener("click", async () => {
                const idElim = btn.dataset.objId;
                catalogo = catalogo.filter(o => o.id !== idElim);
                customCatalogo = customCatalogo.filter(o => o.id !== idElim);
                salvaCatalogoPersonalizzato(customCatalogo);

                const stanzaAttiva = risolviStanzaId(stanzaId);
                if (stanzaAttiva) {
                    try { await sincronizzaCatalogoMasterConStanza(database, stanzaAttiva); } catch (_) {}
                }

                renderizzaCatalogo(
                    document.getElementById("input-ricerca-oggetti")?.value || "",
                    document.getElementById("input-ricerca-tag")?.value || ""
                );
            });
        });

        contenitore.querySelectorAll(".btn-assegna-oggetto").forEach(btn => {
            btn.addEventListener("click", async () => {
                const obj = catalogo.find(o => o.id === btn.dataset.objId);
                const selezionati = Array.from(document.querySelectorAll(".chk-pg-destinatario:checked")).map(c => c.value);
                if (!obj || selezionati.length === 0) return alert("Seleziona almeno un PG.");
                const stanzaAttiva = risolviStanzaId(stanzaId);
                if (!stanzaAttiva) return alert("Inserisci l'ID stanza.");
                const qta = Math.max(1, parseInt(btn.closest(".oggetto-item")?.querySelector(".qta-oggetto-master")?.value, 10) || 1);
                btn.disabled = true;
                try {
                    await assegnaOggettoAPG(database, stanzaAttiva, selezionati, obj, qta);
                    giocatori = await caricaGiocatoriStanza(database, stanzaAttiva, { forzaRete: true });
                    renderizzaListaPG();
                    const statoBox = document.getElementById("stato-assegnazione-master");
                    if (statoBox) {
                        statoBox.style.color = "#7bed9f";
                        statoBox.textContent = `Assegnato "${obj.nome}" (x${qta}) a: ${selezionati.join(", ")}.`;
                    }
                } finally {
                    btn.disabled = false;
                }
            });
        });
    };

    const onCatalogoAggiornato = () => {
        ricomponiCatalogo();
        if (modalOggetti && modalOggetti.style.display !== "none") {
            renderizzaCatalogo(
                document.getElementById("input-ricerca-oggetti")?.value || "",
                document.getElementById("input-ricerca-tag")?.value || ""
            );
        }
    };
    listenersCatalogo.add(onCatalogoAggiornato);

    if (!modalOggetti) {
        modalOggetti = document.createElement("div");
        modalOggetti.id = "modal-oggetti-master";
        modalOggetti.style.cssText = "position:fixed;top:5%;left:7%;width:86%;height:90%;background:linear-gradient(180deg,#23242b 0%,#1b1c22 100%);color:#fff;padding:20px;border:1px solid #485066;border-radius:10px;z-index:1000;overflow-y:auto;font-family:sans-serif;box-shadow:0 12px 36px rgba(0,0,0,0.65);";
        modalOggetti.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #454857;padding-bottom:10px;">
                <h2 style="margin:0;color:#ffcc00;">Catalogo e Assegnazione Oggetti (Solo Master)</h2>
                <button id="chiudi-oggetti-master" style="background:linear-gradient(180deg,#d9534f 0%,#9b2926 100%);color:#fff;border:1px solid #e05a62;padding:6px 12px;cursor:pointer;border-radius:4px;font-weight:bold;">Chiudi</button>
            </div>

            <div style="background:linear-gradient(180deg,#2d2617 0%,#231e13 100%);border:1.5px solid #ffcc00;border-radius:8px;padding:12px 14px;margin-top:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                    <div><b style="color:#ffcc00;">1. Seleziona PG:</b> Stanza: <input type="text" id="input-stanza-master" style="width:130px;padding:3px 6px;background:#15171d;color:#fff;border:1px solid #596075;border-radius:4px;"></div>
                    <div style="display:flex;gap:6px;">
                        <button type="button" id="btn-seleziona-tutti-pg" style="background:#1b1d24;color:#eee;border:1px solid #485066;border-radius:4px;padding:4px 9px;cursor:pointer;font-size:12px;">Tutti</button>
                        <button type="button" id="btn-deseleziona-tutti-pg" style="background:#1b1d24;color:#eee;border:1px solid #485066;border-radius:4px;padding:4px 9px;cursor:pointer;font-size:12px;">Nessuno</button>
                        <button type="button" id="btn-aggiorna-pg" style="background:#152533;color:#66ccff;border:1px solid #2d5c78;border-radius:4px;padding:4px 9px;cursor:pointer;font-size:12px;font-weight:bold;">Aggiorna PG</button>
                    </div>
                </div>
                <div id="lista-pg-assegnazione" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
                <div id="stato-assegnazione-master" style="margin-top:8px;font-size:13px;color:#7bed9f;"></div>
            </div>

            <details style="background:linear-gradient(180deg,#1d2633 0%,#161d27 100%);border:1px solid #4a78a8;border-radius:8px;padding:12px 14px;margin-top:14px;">
                <summary style="cursor:pointer;font-weight:bold;color:#8cc8ff;">➕ Crea nuovo oggetto personalizzato (incluso in Salva Campagna)</summary>
                <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;align-items:center;">
                    <input type="text" id="crea-nome" placeholder="Nome (es. Excalibur)" style="flex:1;min-width:180px;padding:8px;background:#111318;color:#fff;border:1px solid #485066;border-radius:4px;">
                    <select id="crea-tipo" style="padding:8px;background:#111318;color:#fff;border:1px solid #485066;border-radius:4px;">
                        <option value="Arma Leggera">Arma Leggera</option>
                        <option value="Arma Media">Arma Media</option>
                        <option value="Arma Pesante">Arma Pesante</option>
                        <option value="Scudo">Scudo</option>
                        <option value="Armatura Leggera">Armatura Leggera</option>
                        <option value="Armatura Media">Armatura Media</option>
                        <option value="Armatura Pesante">Armatura Pesante</option>
                        <option value="Amuleto">Amuleto</option>
                        <option value="Consumabile">Consumabile</option>
                        <option value="Kit">Kit</option>
                        <option value="Oggetto">Oggetto</option>
                    </select>
                    <input type="text" id="crea-costo" placeholder="Costo in oro (es. 500 MO)" style="width:150px;padding:8px;background:#111318;color:#fff;border:1px solid #485066;border-radius:4px;">
                    <input type="number" id="crea-peso" placeholder="Peso kg" step="0.1" min="0" value="1" style="width:90px;padding:8px;background:#111318;color:#fff;border:1px solid #485066;border-radius:4px;">

                    <label id="box-crea-armatura" style="display:none;align-items:center;gap:6px;font-size:13px;color:#e0c3fc;">
                        CA aggiuntiva:
                        <input type="number" id="crea-ca" min="0" value="2" style="width:70px;padding:7px;background:#111318;color:#fff;border:1px solid #c58af9;border-radius:4px;">
                    </label>

                    <label id="box-crea-arma" style="display:none;align-items:center;gap:6px;font-size:13px;color:#ffb4ad;">
                        Dado danno:
                        <input type="text" id="crea-danno" placeholder="es. 1d8" value="1d8" style="width:80px;padding:7px;background:#111318;color:#fff;border:1px solid #ff7b72;border-radius:4px;">
                    </label>

                    <label id="box-crea-consumabile" style="display:none;align-items:center;gap:6px;font-size:13px;color:#7bed9f;">
                        Effetto:
                        <select id="crea-effetto-consumabile" style="padding:7px;background:#111318;color:#fff;border:1px solid #7bed9f;border-radius:4px;">
                            <option value="altro">altro</option>
                            <option value="curativo">curativo</option>
                        </select>
                    </label>

                    <label id="box-crea-pf" style="display:none;align-items:center;gap:6px;font-size:13px;color:#7bed9f;">
                        PF curati:
                        <input type="number" id="crea-cura-pf" min="1" value="10" style="width:80px;padding:7px;background:#111318;color:#fff;border:1px solid #7bed9f;border-radius:4px;">
                    </label>
                </div>
                <textarea id="crea-descrizione" placeholder="Descrizione e proprietà..." rows="2" style="width:100%;margin-top:10px;padding:8px;background:#111318;color:#fff;border:1px solid #485066;border-radius:4px;box-sizing:border-box;"></textarea>
                <div style="margin-top:10px;">
                    <button type="button" id="btn-salva-nuovo-oggetto" style="background:linear-gradient(180deg,#1b76ff 0%,#0d5bd6 100%);color:#fff;border:1px solid #5ca0ff;padding:8px 16px;border-radius:4px;cursor:pointer;font-weight:bold;">Aggiungi al catalogo</button>
                </div>
            </details>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 8px 0;">
                <input type="text" id="input-ricerca-oggetti" placeholder="Cerca per nome o descrizione..." style="width:100%;padding:10px;font-size:14px;border-radius:5px;border:1px solid #485066;background:#1b1d24;color:#fff;box-sizing:border-box;">
                <input type="text" id="input-ricerca-tag" placeholder="Cerca per tag (es. bastone, balestra, clava, scudo, bottino)..." style="width:100%;padding:10px;font-size:14px;border-radius:5px;border:1px solid #8cc8ff;background:#182230;color:#fff;box-sizing:border-box;">
            </div>
            <div id="barre-tag-rapidi" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
                ${[
                    "",
                    "armatura leggera", "armatura media", "armatura pesante", "scudo",
                    "arma leggera", "arma media", "arma pesante",
                    "amuleto", "consumabile", "reliquia", "artefatto", "bottino",
                    ...TAG_ARMA_SOTTOCATEGORIE
                ].map(t =>
                    `<button type="button" class="btn-tag-rapido" data-tag="${t}" style="background:#1b1d24;border:1px solid #485066;color:#eee;border-radius:14px;padding:3px 10px;font-size:12px;cursor:pointer;">${t ? `#${t}` : "Tutti"}</button>`
                ).join("")}
            </div>
            <div id="contenitore-oggetti-master"></div>
        `;
        document.body.appendChild(modalOggetti);

        document.getElementById("chiudi-oggetti-master").addEventListener("click", () => { modalOggetti.style.display = "none"; });
        document.getElementById("btn-seleziona-tutti-pg").addEventListener("click", () => document.querySelectorAll(".chk-pg-destinatario").forEach(c => c.checked = true));
        document.getElementById("btn-deseleziona-tutti-pg").addEventListener("click", () => document.querySelectorAll(".chk-pg-destinatario").forEach(c => c.checked = false));
        document.getElementById("btn-aggiorna-pg").addEventListener("click", async () => {
            const val = document.getElementById("input-stanza-master")?.value.trim();
            if (val) stanzaId = estraiIdStanzaDaLink(val) || val;
            giocatori = await caricaGiocatoriStanza(database, stanzaId, { forzaRete: true });
            renderizzaListaPG();
        });

        document.getElementById("crea-tipo").addEventListener("change", aggiornaCampiCreazione);
        document.getElementById("crea-effetto-consumabile").addEventListener("change", aggiornaCampiCreazione);
        aggiornaCampiCreazione();

        document.getElementById("btn-salva-nuovo-oggetto").addEventListener("click", async () => {
            const nome = (document.getElementById("crea-nome")?.value || "").trim();
            if (!nome) return alert("Inserisci il nome dell'oggetto.");

            const tipo = document.getElementById("crea-tipo")?.value || "Oggetto";
            const costoRaw = (document.getElementById("crea-costo")?.value || "").trim();
            const costo = costoRaw ? (/\bMO\b/i.test(costoRaw) ? costoRaw : `${costoRaw} MO`) : "—";
            const peso = Math.max(0, parseFloat(document.getElementById("crea-peso")?.value || "0") || 0);
            const descrizione = (document.getElementById("crea-descrizione")?.value || "").trim();

            const isDifensivo = tipo.toLowerCase().includes("armatura") || tipo.toLowerCase().includes("scudo");
            const isArma = tipo.toLowerCase().includes("arma");
            const isConsumabile = tipo.toLowerCase() === "consumabile";
            const ca = isDifensivo ? Math.max(0, parseInt(document.getElementById("crea-ca")?.value || "0", 10) || 0) : 0;
            const danno = isArma ? (document.getElementById("crea-danno")?.value || "").trim() : "";
            const effettoTipo = isConsumabile ? (document.getElementById("crea-effetto-consumabile")?.value || "altro") : "altro";
            const curaPF = (isConsumabile && effettoTipo === "curativo")
                ? Math.max(0, parseInt(document.getElementById("crea-cura-pf")?.value || "0", 10) || 0)
                : 0;

            const nuovoOggetto = normalizzaOggettoCustom({
                id: `${slugifyId(nome)}_${Date.now()}`,
                nome,
                tipo,
                effettoTipo,
                curaPF,
                peso,
                costo,
                vendita: "",
                ca,
                danno,
                descrizione,
                custom: true
            });

            customCatalogo = [nuovoOggetto, ...customCatalogo];
            salvaCatalogoPersonalizzato(customCatalogo);
            ricomponiCatalogo();

            if (stanzaId) {
                try { await sincronizzaCatalogoMasterConStanza(database, stanzaId); } catch (_) {}
            }

            document.getElementById("crea-nome").value = "";
            document.getElementById("crea-costo").value = "";
            document.getElementById("crea-danno").value = "1d8";
            document.getElementById("crea-descrizione").value = "";
            document.getElementById("input-ricerca-oggetti").value = "";
            document.getElementById("input-ricerca-tag").value = "";
            renderizzaCatalogo("", "");
        });

        const triggerFiltro = () => renderizzaCatalogo(
            document.getElementById("input-ricerca-oggetti")?.value || "",
            document.getElementById("input-ricerca-tag")?.value || ""
        );
        document.getElementById("input-ricerca-oggetti").addEventListener("input", triggerFiltro);
        document.getElementById("input-ricerca-tag").addEventListener("input", triggerFiltro);

        document.querySelectorAll(".btn-tag-rapido").forEach(btn => {
            btn.addEventListener("click", () => {
                const inputTag = document.getElementById("input-ricerca-tag");
                if (inputTag) inputTag.value = btn.dataset.tag || "";
                triggerFiltro();
            });
        });
    } else {
        modalOggetti.style.display = "block";
    }

    ricomponiCatalogo();
    renderizzaCatalogo(
        document.getElementById("input-ricerca-oggetti")?.value || "",
        document.getElementById("input-ricerca-tag")?.value || ""
    );
    const cachedPG = caricaCachePGStanza(stanzaId);
    if (cachedPG) {
        giocatori = cachedPG;
        renderizzaListaPG();
    }
    caricaGiocatoriStanza(database, stanzaId, { forzaRete: !cachedPG }).then(lista => {
        giocatori = lista;
        renderizzaListaPG();
    });
}
