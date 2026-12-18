// oggetti-master.js - Catalogo completo oggetti, consumabili, kit, armi, scudi, armature, amuleti

import { getDatabase, ref, get, child, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const OGGETTI_INIZIALI = [
    {
        "id": "razioni",
        "nome": "Razioni",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "1 MO",
        "vendita": "5 MA",
        "ca": 0,
        "proprieta": "Vendita: 5 MA",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Sostentamento per 1 giorno di viaggio."
    },
    {
        "id": "sacca_biliare_tossica",
        "nome": "Sacca Biliare Tossica",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "6 MO",
        "vendita": "3 MO",
        "ca": 0,
        "proprieta": "Vendita: 3 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Applica un veleno base da contatto o ferita con Kit Velenaro (+1d4 danni da Veleno sul prossimo colpo a segno)."
    },
    {
        "id": "pozione_guarigione_minore",
        "nome": "Pozione di Guarigione Minore",
        "tipo": "Consumabile",
        "effettoTipo": "curativo",
        "curaPF": 8,
        "peso": 0.5,
        "costo": "25 MO",
        "vendita": "12 MO",
        "ca": 0,
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione Bonus o Azione recupera 8."
    },
    {
        "id": "pozione_guarigione_media",
        "nome": "Pozione di Guarigione Media",
        "tipo": "Consumabile",
        "effettoTipo": "curativo",
        "curaPF": 18,
        "peso": 0.5,
        "costo": "75 MO",
        "vendita": "37 MO",
        "ca": 0,
        "proprieta": "Vendita: 37 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 18."
    },
    {
        "id": "pozione_guarigione_grande",
        "nome": "Pozione di Guarigione Grande",
        "tipo": "Consumabile",
        "effettoTipo": "curativo",
        "curaPF": 32,
        "peso": 0.5,
        "costo": "110 MO",
        "vendita": "55 MO",
        "ca": 0,
        "proprieta": "Vendita: 55 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 32."
    },
    {
        "id": "pozione_respiro_astrale",
        "nome": "Pozione di Respiro Astrale",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "40 MO",
        "vendita": "20 MO",
        "ca": 0,
        "proprieta": "Vendita: 20 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione permette di respirare sott'acqua o in aree miasmatiche per 1 ora."
    },
    {
        "id": "boccetta_acido_concentrato",
        "nome": "Boccetta di Acido Concentrato",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "20 MO",
        "vendita": "10 MO",
        "ca": 0,
        "proprieta": "Vendita: 10 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Fiala da lancio (gittata 6/18m): 2d6 danni da Acido a un bersaglio."
    },
    {
        "id": "boccetta_polvere_pirofagica",
        "nome": "Boccetta di Polvere Pirofagica",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "20 MO",
        "vendita": "10 MO",
        "ca": 0,
        "proprieta": "Vendita: 10 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Innesco/bomba incendiaria da lancio (gittata 6/18m): 2d6 danni da Fuoco in area di 1,5m."
    },
    {
        "id": "aculei_incandescenti",
        "nome": "Aculei Incandescenti",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "20 MO (cad.)",
        "vendita": "10 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 10 MO (cad.)",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Proiettile/componente incendiario usa-e-getta: aggiunge +1d6 danni da Fuoco a un colpo a segno."
    },
    {
        "id": "antitossina_lande",
        "nome": "Antitossina delle Lande",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione cura la condizione Avvelenato e concede Vantaggio ai TS contro veleni per 1 ora."
    },
    {
        "id": "dardi_pesanti_perfetti_50",
        "nome": "Dardi Pesanti perfetti (50x)",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.5,
        "costo": "50 MO (lotto)",
        "vendita": "25 MO (lotto)",
        "ca": 0,
        "proprieta": "Vendita: 25 MO (lotto)",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Munizioni di precisione per balestre pesanti o macchine d'assedio (+1 al tiro per colpire)."
    },
    {
        "id": "unguento_rammendo_rapido",
        "nome": "Unguento di Rammendo Rapido",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "55 MO",
        "vendita": "27 MO",
        "ca": 0,
        "proprieta": "Vendita: 27 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Applicato in 1 minuto su un'armatura o arma non magica danneggiata, rimuove 1 livello di usura o penalità temporanea."
    },
    {
        "id": "boccette_acido_corrosivo_naturale",
        "nome": "Boccette di Acido Corrosivo Naturale",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "60 MO (cad.)",
        "vendita": "30 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 30 MO (cad.)",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Fiala o applicazione corrosiva: 3d6 danni da Acido oppure scioglie barriere/serrature non magiche."
    },
    {
        "id": "pozione_celerita_breve",
        "nome": "Pozione di Celerità Breve",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "90 MO",
        "vendita": "45 MO",
        "ca": 0,
        "proprieta": "Vendita: 45 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione Bonus aumenta la velocità di +6m per 3 round e concede +1 CA contro attacchi a distanza."
    },
    {
        "id": "elisir_visione_notturna",
        "nome": "Elisir di Visione Notturna",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "100 MO",
        "vendita": "50 MO",
        "ca": 0,
        "proprieta": "Vendita: 50 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Concede Scurovisione fino a 18m (o estende quella esistente di 9m) per 2 ore."
    },
    {
        "id": "pozione_guarigione_superiore",
        "nome": "Pozione di Guarigione Superiore",
        "tipo": "Consumabile",
        "effettoTipo": "curativo",
        "curaPF": 14,
        "peso": 0.5,
        "costo": "150 MO",
        "vendita": "75 MO",
        "ca": 0,
        "proprieta": "Vendita: 75 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 4d4 + 4 PF."
    },
    {
        "id": "veleno_echidna_concentrato",
        "nome": "Veleno di Echidna Concentrato",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "180 MO",
        "vendita": "90 MO",
        "ca": 0,
        "proprieta": "Vendita: 90 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Veleno militare letale (1 dose): +3d6 danni da Veleno e TS Costituzione o Avvelenato per 1 minuto."
    },
    {
        "id": "fiala_nebbia_miasmatica",
        "nome": "Fiala di Nebbia Miasmatica",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "120 MO",
        "vendita": "60 MO",
        "ca": 0,
        "proprieta": "Vendita: 60 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Lanciata (gittata 9m) crea una nube di 3m per 2 round: area pesantemente oscurata e 1d6 danni da Veleno a chi inizia il turno dentro."
    },
    {
        "id": "carica_voltana_monouso",
        "nome": "Carica Voltana Monouso",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "140 MO",
        "vendita": "70 MO",
        "ca": 0,
        "proprieta": "Vendita: 70 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Applicata come Azione Bonus a un'arma: i prossimi 2 colpi a segno infliggono +1d8 danni da Fulmine."
    },
    {
        "id": "elisir_tempra_divina",
        "nome": "Elisir di Tempra Divina",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "240 MO",
        "vendita": "120 MO",
        "ca": 0,
        "proprieta": "Vendita: 120 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Concede 2d6 + 4 PF Temporanei per 10 minuti e riduce di 1 i danni fisici non magici subiti (1/turno)."
    },
    {
        "id": "pozione_guarigione_suprema",
        "nome": "Pozione di Guarigione Suprema",
        "tipo": "Consumabile",
        "effettoTipo": "curativo",
        "curaPF": 28,
        "peso": 0.5,
        "costo": "450 MO",
        "vendita": "225 MO",
        "ca": 0,
        "proprieta": "Vendita: 225 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione recupera 8d4 + 8 PF."
    },
    {
        "id": "fiala_essenza_liminale",
        "nome": "Fiala di Essenza Liminale",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "800 MO",
        "vendita": "400 MO",
        "ca": 0,
        "proprieta": "Vendita: 400 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione stabilizza una creatura a 0 PF e le concede 3d6 PF Temporanei; in alternativa, versata su un rituale, riduce il tempo di lancio di 1 passo."
    },
    {
        "id": "torcia_resina_catramata",
        "nome": "Torcia di Resina Catramata",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "5 MO",
        "vendita": "2 MO",
        "ca": 0,
        "proprieta": "Vendita: 2 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Brucia per 2 ore illuminando 9m/18m; se usata come arma improvvisata in mischia infligge 1d4 danni da Fuoco."
    },
    {
        "id": "benda_alchemica_antisettica",
        "nome": "Benda Alchemica Antisettica",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "15 MO",
        "vendita": "7 MO",
        "ca": 0,
        "proprieta": "Vendita: 7 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione stabilizza una creatura a 0 PF e le concede 1d4 PF Temporanei (non cumulabili con altre bende)."
    },
    {
        "id": "fiala_grasso_incendiario",
        "nome": "Fiala di Grasso Incendiario",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Lanciata (gittata 6/18m) cosparge un'area di 3m: terreno difficile per 2 round e +1d6 danni da Fuoco extra se incendiata."
    },
    {
        "id": "siero_adrenalina_legione",
        "nome": "Siero d'Adrenalina della Legione",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "75 MO",
        "vendita": "37 MO",
        "ca": 0,
        "proprieta": "Vendita: 37 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione Bonus concede +2 ai tiri per colpire in mischia per 1 round, ma a fine effetto subisci 1d4 danni da affaticamento (non letali)."
    },
    {
        "id": "inalatore_spore_purificate",
        "nome": "Inalatore di Spore Purificate",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "85 MO",
        "vendita": "42 MO",
        "ca": 0,
        "proprieta": "Vendita: 42 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Come Azione rimuove la condizione Spaventato o Confuso (se dovuta a tossine/illusioni) e concede +1 a Saggezza per 10 minuti."
    },
    {
        "id": "bomba_criogenica_frammentazione",
        "nome": "Bomba Criogenica a Frammentazione",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "130 MO",
        "vendita": "65 MO",
        "ca": 0,
        "proprieta": "Vendita: 65 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Lanciata (gittata 6/18m): 2d8 danni da Freddo in un raggio di 3m e riduce di 3m la velocità di chi fallisce il TS Costituzione per 1 round."
    },
    {
        "id": "elisir_eco_sonoro",
        "nome": "Elisir di Eco Sonoro",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "160 MO",
        "vendita": "80 MO",
        "ca": 0,
        "proprieta": "Vendita: 80 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Per 10 minuti i tuoi attacchi a distanza o canti possono rimbalzare su una superficie entro 9m per ignorare Copertura Moderata."
    },
    {
        "id": "polvere_sbarramento_astrale",
        "nome": "Polvere di Sbarramento Astrale",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "220 MO",
        "vendita": "110 MO",
        "ca": 0,
        "proprieta": "Vendita: 110 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Dispersa come Azione in un'area di 3m: crea una barriera temporanea di 1 round che riduce di 3 i danni da proiettili e incantesimi a distanza che la attraversano."
    },
    {
        "id": "cristallo_carica_radiosa",
        "nome": "Cristallo di Carica Radiosa",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "320 MO",
        "vendita": "160 MO",
        "ca": 0,
        "proprieta": "Vendita: 160 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Frantumato come Azione Bonus su un'arma: i prossimi 3 colpi a segno infliggono +1d6 danni Radiosi extra (raddoppiati contro non morti o creature corrotte)."
    },
    {
        "id": "fiala_sangue_confine",
        "nome": "Fiala di Sangue del Confine",
        "tipo": "Consumabile",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "950 MO",
        "vendita": "475 MO",
        "ca": 0,
        "proprieta": "Vendita: 475 MO",
        "comeOttenere": "Empori, speziali o bottino.",
        "descrizione": "Bevuta come Azione recupera 6d6 PF e ricarica 1 utilizzo esaurito di un'abilità a Riposo Breve; a Riposo Lungo il Master può assegnare un tratto narrativo di risonanza."
    },
    {
        "id": "kit_velenaro",
        "nome": "Kit Velenaro",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza nel kit (non esclusivo dell'Artefice)",
        "variantiCrafting": "(1) 4 Sacche Biliari Tossiche + 2 Spore Allucinogene intatte (1–11); (2) 2 Zanne di Piaga + 1 Ghiandola Acida Integra (5–44); (3) 1 Veleno di Echidna Concentrato (36)",
        "ca": 0,
        "proprieta": "Requisito: Competenza nel kit (non esclusivo dell'Artefice)",
        "comeOttenere": "Crafting: (1) 4 Sacche Biliari Tossiche + 2 Spore Allucinogene intatte (1–11); (2) 2 Zanne di Piaga + 1 Ghiandola Acida Integra (5–44); (3) 1 Veleno di Echidna Concentrato (36)",
        "descrizione": "Applica e distilla veleni da contatto, inalazione o ferita."
    },
    {
        "id": "kit_bomba_alchemica_incendiaria",
        "nome": "Kit Bomba Alchemica / Incendiaria",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 4 Boccette di Polvere Pirofagica + 2 Essenze di Cenere Calda (14–15); (2) 3 Frammenti di Magma Solidificato + 2 Aculei Incandescenti (29–45); (3) 1 Cuore di Magma Intatto (32)",
        "ca": 0,
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 4 Boccette di Polvere Pirofagica + 2 Essenze di Cenere Calda (14–15); (2) 3 Frammenti di Magma Solidificato + 2 Aculei Incandescenti (29–45); (3) 1 Cuore di Magma Intatto (32)",
        "descrizione": "Assembla inneschi incendiari e cariche esplosive a corto raggio."
    },
    {
        "id": "kit_corrosivo_neutralizzante",
        "nome": "Kit Corrosivo / Neutralizzante",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 4 Ghiandole Acide Integre + 2 Boccette di Acido Concentrato (5–23); (2) 2 Boccette di Acido Corrosivo Naturale + 1 Linfa Acida Purificabile (34–41); (3) 2 Linfe Acide Purificabili",
        "ca": 0,
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 4 Ghiandole Acide Integre + 2 Boccette di Acido Concentrato (5–23); (2) 2 Boccette di Acido Corrosivo Naturale + 1 Linfa Acida Purificabile (34–41); (3) 2 Linfe Acide Purificabili",
        "descrizione": "Prepara fiale d'acido, neutralizzanti o soluzioni per sciogliere barriere."
    },
    {
        "id": "kit_criogenico_conservazione",
        "nome": "Kit Criogenico / Conservazione",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 5 Schegge di Ghiaccio Eterno (21); (2) 2 Cuori di Ghiaccio Astrale + 1 Zanna di Ghiaccio Eterno (26–35); (3) 1 Cuore del Gelo Assoluto o 1 Zanna d'Ossidiana Glaciale (54)",
        "ca": 0,
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 5 Schegge di Ghiaccio Eterno (21); (2) 2 Cuori di Ghiaccio Astrale + 1 Zanna di Ghiaccio Eterno (26–35); (3) 1 Cuore del Gelo Assoluto o 1 Zanna d'Ossidiana Glaciale (54)",
        "descrizione": "Conserva campioni organici, pozioni o incantamenti di freddo."
    },
    {
        "id": "kit_elettrico_accumulatori",
        "nome": "Kit Elettrico / Accumulatori",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza tecnica/strumenti o Artefice",
        "variantiCrafting": "(1) 4 Scintille Condensate in Boccetta + 2 Batterie di Luce Fusa (19–27); (2) 2 Piume Conduttive di Vespera + 1 Ghiandola Elettrica (33); (3) 2 Cristalli Voltani Puri (47)",
        "ca": 0,
        "proprieta": "Requisito: Competenza tecnica/strumenti o Artefice",
        "comeOttenere": "Crafting: (1) 4 Scintille Condensate in Boccetta + 2 Batterie di Luce Fusa (19–27); (2) 2 Piume Conduttive di Vespera + 1 Ghiandola Elettrica (33); (3) 2 Cristalli Voltani Puri (47)",
        "descrizione": "Realizza cariche per trappole, armi elettrificate e dispositivi a energia."
    },
    {
        "id": "kit_alchemico_miasmatico",
        "nome": "Kit Alchemico / Miasmatico",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza alchemica o Artefice",
        "variantiCrafting": "(1) 4 Nuclei di Fango Alchemico + 2 Polveri di Etere Necrotico (7–30); (2) 2 Essenze di Miasma Puro + 1 Ghiandola Miasmatica Integrata (28–49); (3) 1 Caldaia Alchemica + 1 Essenza di Notte Liquida o 1 Nucleo Genetico della Spaccatura (37–57)",
        "ca": 0,
        "proprieta": "Requisito: Competenza alchemica o Artefice",
        "comeOttenere": "Crafting: (1) 4 Nuclei di Fango Alchemico + 2 Polveri di Etere Necrotico (7–30); (2) 2 Essenze di Miasma Puro + 1 Ghiandola Miasmatica Integrata (28–49); (3) 1 Caldaia Alchemica + 1 Essenza di Notte Liquida o 1 Nucleo Genetico della Spaccatura (37–57)",
        "descrizione": "Distilla nubi tossiche, filtri e unità di pressione o vapore."
    },
    {
        "id": "kit_medico_chirurgico",
        "nome": "Kit Medico / Chirurgico",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Competenza in Medicina o kit da erborista/chirurgo",
        "variantiCrafting": "(1) 2 Attrezzi da Cerusico + 5 Razioni (10–18); (2) 2 Attrezzi da Cerusico + 1 Linfa Acida Purificabile (41); (3) 1 Cuore Rigenerativo (44)",
        "ca": 0,
        "proprieta": "Requisito: Competenza in Medicina o kit da erborista/chirurgo",
        "comeOttenere": "Crafting: (1) 2 Attrezzi da Cerusico + 5 Razioni (10–18); (2) 2 Attrezzi da Cerusico + 1 Linfa Acida Purificabile (41); (3) 1 Cuore Rigenerativo (44)",
        "descrizione": "Esegue suture, chirurgia avanzata, unguenti o elisir rigenerativi."
    },
    {
        "id": "kit_forgiatura_armeria",
        "nome": "Kit Forgiatura e Armeria",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Strumenti da fabbro o Artefice",
        "variantiCrafting": "(1) 5 Denti d'Ossidiana + 4 Piastre di Chitina Grezza + 2 Artigli affilati (1–8); (2) 3 Lingotti di Ferro Astrale Fuso + 2 Zanne di Piombo fuso + 1 Cuore di Legno Astrale (32–41); (3) 2 Frammenti di Roccia Astrale o 1 Incudine tascabile di Sven (51–52)",
        "ca": 0,
        "proprieta": "Requisito: Strumenti da fabbro o Artefice",
        "comeOttenere": "Crafting: (1) 5 Denti d'Ossidiana + 4 Piastre di Chitina Grezza + 2 Artigli affilati (1–8); (2) 3 Lingotti di Ferro Astrale Fuso + 2 Zanne di Piombo fuso + 1 Cuore di Legno Astrale (32–41); (3) 2 Frammenti di Roccia Astrale o 1 Incudine tascabile di Sven (51–52)",
        "descrizione": "Ripara, innesta componenti su armi/armature e potenzia fino a +2."
    },
    {
        "id": "kit_costrutti_automa",
        "nome": "Kit Costrutti e Automa",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Strumenti da falegname/fabbro o Artefice",
        "variantiCrafting": "(1) 4 Ingranaggi d'Acciaio Armonico + 2 Cristalli di Terra Fusa (2–19); (2) 3 Ingranaggi in Bronzo Armonico + 1 Cuore di Pietra Magica (16–37); (3) 2 Nuclei di Mercurio Liquido + 1 Caldaia Alchemica (37–40)",
        "ca": 0,
        "proprieta": "Requisito: Strumenti da falegname/fabbro o Artefice",
        "comeOttenere": "Crafting: (1) 4 Ingranaggi d'Acciaio Armonico + 2 Cristalli di Terra Fusa (2–19); (2) 3 Ingranaggi in Bronzo Armonico + 1 Cuore di Pietra Magica (16–37); (3) 2 Nuclei di Mercurio Liquido + 1 Caldaia Alchemica (37–40)",
        "descrizione": "Assembla e ripara costrutti, serrature complesse e meccanismi di precisione."
    },
    {
        "id": "kit_rituale_astrale",
        "nome": "Kit Rituale / Astrale",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Conoscenza arcana/rituale o Artefice",
        "variantiCrafting": "(1) 4 Polveri di Etere Astrale + 3 Piume di Cristallo Astrale (8–31); (2) 2 Occhi di Basilisco integri + 1 Cervello Astrale Cristallizzato (34–42); (3) 1 Essenza Incorrotta del Confine o 1 Frammento di Falce Astrale (55)",
        "ca": 0,
        "proprieta": "Requisito: Conoscenza arcana/rituale o Artefice",
        "comeOttenere": "Crafting: (1) 4 Polveri di Etere Astrale + 3 Piume di Cristallo Astrale (8–31); (2) 2 Occhi di Basilisco integri + 1 Cervello Astrale Cristallizzato (34–42); (3) 1 Essenza Incorrotta del Confine o 1 Frammento di Falce Astrale (55)",
        "descrizione": "Prepara focus, lenti, rituali liminali o ricerche sulle mutazioni."
    },
    {
        "id": "kit_munizioni_balistica",
        "nome": "Kit Munizioni e Balistica",
        "tipo": "Kit",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Crafting",
        "requisito": "Strumenti da intagliatore/fabbrica o Artefice",
        "variantiCrafting": "(1) 1 lotto Dardi Pesanti perfetti (50x) + 4 Aculei Incandescenti (37–45); (2) 3 Piume Conduttive di Vespera + 2 Piume di Cristallo Astrale (8–33); (3) 4 Aculei Incandescenti",
        "ca": 0,
        "proprieta": "Requisito: Strumenti da intagliatore/fabbrica o Artefice",
        "comeOttenere": "Crafting: (1) 1 lotto Dardi Pesanti perfetti (50x) + 4 Aculei Incandescenti (37–45); (2) 3 Piume Conduttive di Vespera + 2 Piume di Cristallo Astrale (8–33); (3) 4 Aculei Incandescenti",
        "descrizione": "Assembla dardi, proiettili incendiari o frecce speciali."
    },
    {
        "id": "dente_ossidiana",
        "nome": "Dente d'Ossidiana",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "2 MO",
        "vendita": "1 MO",
        "ca": 0,
        "proprieta": "Vendita: 1 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Trofeo o componente grezzo per armi e alchimia."
    },
    {
        "id": "elmo_infranto_soldato",
        "nome": "Elmo Infranto da Soldato",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.5,
        "costo": "2 MO",
        "vendita": "1 MO",
        "ca": 0,
        "proprieta": "Vendita: 1 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Cimelio o rottame da collezione/fusione."
    },
    {
        "id": "zanna_frattura",
        "nome": "Zanna della Frattura",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "2 MO",
        "vendita": "1 MO",
        "ca": 0,
        "proprieta": "Vendita: 1 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente per rituali o armi necrotiche minori."
    },
    {
        "id": "cristallo_terra_fusa",
        "nome": "Cristallo di Terra Fusa",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "4 MO",
        "vendita": "2 MO",
        "ca": 0,
        "proprieta": "Vendita: 2 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente minerario o catalizzatore minore."
    },
    {
        "id": "piastre_chitina_grezza",
        "nome": "Piastre di Chitina Grezza",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.8,
        "costo": "4 MO (cad.)",
        "vendita": "2 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 2 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale per artigianato o rinforzo leggero."
    },
    {
        "id": "orecchie_secche",
        "nome": "Orecchie secche",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "—",
        "vendita": "5 MA",
        "ca": 0,
        "proprieta": "Vendita: 5 MA",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Trofeo o prova di taglia; non vendibile nei negozi ordinari."
    },
    {
        "id": "ghiandola_acida_integra",
        "nome": "Ghiandola Acida Integra",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "10 MO",
        "vendita": "5 MO",
        "ca": 0,
        "proprieta": "Vendita: 5 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente alchemico per fiale d'acido o neutralizzanti."
    },
    {
        "id": "schegge_ghiaccio_eterno",
        "nome": "Schegge di Ghiaccio Eterno",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "10 MO (cad.)",
        "vendita": "5 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 5 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente alchemico per effetti di freddo o conservazione."
    },
    {
        "id": "pelliccia_contaminata",
        "nome": "Pelliccia Contaminata",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.2,
        "costo": "10 MO",
        "vendita": "5 MO",
        "ca": 0,
        "proprieta": "Vendita: 5 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale conciario contaminato; richiede purificazione per capi sicuri."
    },
    {
        "id": "spore_allucinogene_intatte",
        "nome": "Spore Allucinogene intatte",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "16 MO (cad.)",
        "vendita": "8 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 8 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Base per pozioni disorientanti o veleni inalabili."
    },
    {
        "id": "appunti_mostri",
        "nome": "Appunti sui mostri",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "20 MO",
        "vendita": "10 MO",
        "ca": 0,
        "proprieta": "Vendita: 10 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Informazioni su punti deboli e abitudini delle creature della Frattura."
    },
    {
        "id": "frammenti_magma_solidificato",
        "nome": "Frammenti di Magma Solidificato",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.7,
        "costo": "20 MO (cad.)",
        "vendita": "10 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 10 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale vulcanico per forgiatura o catalizzatori di fuoco."
    },
    {
        "id": "essenza_cenere_calda",
        "nome": "Essenza di Cenere Calda",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "24 MO",
        "vendita": "12 MO",
        "ca": 0,
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per forgiatura termica o incantesimi di fuoco."
    },
    {
        "id": "secrezione_adesiva",
        "nome": "Secrezione Adesiva",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "24 MO",
        "vendita": "12 MO",
        "ca": 0,
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Colla ad alta tenuta o trappola/rallentamento improvvisato."
    },
    {
        "id": "nucleo_fango_alchemico",
        "nome": "Nucleo di Fango Alchemico",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "24 MO",
        "vendita": "12 MO",
        "ca": 0,
        "proprieta": "Vendita: 12 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Base per argille sigillanti, costrutti minori o filtri."
    },
    {
        "id": "attrezzi_cerusico",
        "nome": "Attrezzi da Cerusico",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Strumenti per chirurgia, medicina avanzata e suture."
    },
    {
        "id": "ingranaggi_acciaio_armonico",
        "nome": "Ingranaggi d'Acciaio Armonico",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "30 MO (cad.)",
        "vendita": "15 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 15 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componenti di precisione per riparazioni o costrutti."
    },
    {
        "id": "polvere_etere_necrotico",
        "nome": "Polvere di Etere Necrotico",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per incantesimi, pozioni necrotiche o bombe spettrali."
    },
    {
        "id": "cuore_ghiaccio_astrale",
        "nome": "Cuore di Ghiaccio Astrale",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Nucleo criogenico per incantamenti o pozioni di resistenza."
    },
    {
        "id": "scintilla_condensata_boccetta",
        "nome": "Scintilla Condensata in Boccetta",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Accumulo elettrico per inneschi, trappole o armi a carica."
    },
    {
        "id": "essenza_miasma_puro",
        "nome": "Essenza di Miasma Puro",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "30 MO",
        "vendita": "15 MO",
        "ca": 0,
        "proprieta": "Vendita: 15 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente tossico/necrotico per distillazioni avanzate."
    },
    {
        "id": "piume_cristallo_astrale",
        "nome": "Piume di Cristallo Astrale",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "40 MO (cad.)",
        "vendita": "20 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 20 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente per incantamenti a distanza, frecce o focus arcani."
    },
    {
        "id": "gemma_intatta",
        "nome": "Gemma intatta",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Pietra preziosa non corrosa; valore commerciale o incastonatura."
    },
    {
        "id": "cuore_pietra_magica",
        "nome": "Cuore di Pietra Magica",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.2,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Nucleo per costrutti, trappole o vendita a studiosi."
    },
    {
        "id": "note_alchemiche",
        "nome": "Note Alchemiche",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "50 MO",
        "vendita": "25 MO",
        "ca": 0,
        "proprieta": "Vendita: 25 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Ricette e formule; sblocca bonus o progetti di creazione."
    },
    {
        "id": "piume_conduttive_vespera",
        "nome": "Piume Conduttive di Vespera",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.1,
        "costo": "50 MO (cad.)",
        "vendita": "25 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 25 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componenti per frecce, aste elettrificate o parafulmini."
    },
    {
        "id": "batteria_luce_fusa",
        "nome": "Batteria di Luce Fusa",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "60 MO",
        "vendita": "30 MO",
        "ca": 0,
        "proprieta": "Vendita: 30 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Fonte energetica per dispositivi o armi arcane (cariche limitate)."
    },
    {
        "id": "zanne_piombo_fuso",
        "nome": "Zanne di Piombo fuso",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.9,
        "costo": "60 MO (cad.)",
        "vendita": "30 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 30 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Materiale per appesantire armi o schermature."
    },
    {
        "id": "zanne_piaga",
        "nome": "Zanne di Piaga",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "60 MO (cad.)",
        "vendita": "30 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 30 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Trofeo o materiale per armi e veleni."
    },
    {
        "id": "essenza_notte_liquida",
        "nome": "Essenza di Notte Liquida",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "70 MO",
        "vendita": "35 MO",
        "ca": 0,
        "proprieta": "Vendita: 35 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per elisir d'oscurità, occultamento o illusioni."
    },
    {
        "id": "nucleo_carne_maledetta",
        "nome": "Nucleo di Carne Maledetta",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.7,
        "costo": "80 MO",
        "vendita": "40 MO",
        "ca": 0,
        "proprieta": "Vendita: 40 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente proibito per alchimia o negromanzia ad alto rischio."
    },
    {
        "id": "polvere_etere_astrale",
        "nome": "Polvere di Etere Astrale",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "80 MO",
        "vendita": "40 MO",
        "ca": 0,
        "proprieta": "Vendita: 40 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente per rituali astrali, teletrasporto o dissoluzione."
    },
    {
        "id": "linfa_acida_purificabile",
        "nome": "Linfa Acida Purificabile",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "80 MO (cad.)",
        "vendita": "40 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 40 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Se purificata diventa elisir/reagente; grezza è corrosiva."
    },
    {
        "id": "ingranaggi_bronzo_armonico",
        "nome": "Ingranaggi in Bronzo Armonico",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "80 MO (cad.)",
        "vendita": "40 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 40 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Ricambi per automi, serrature complesse o artiglieria."
    },
    {
        "id": "ghiandola_elettrica",
        "nome": "Ghiandola Elettrica",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "100 MO",
        "vendita": "50 MO",
        "ca": 0,
        "proprieta": "Vendita: 50 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Organo organico ad alta carica per armi o trappole."
    },
    {
        "id": "lingotti_ferro_astrale_fuso",
        "nome": "Lingotti di Ferro Astrale Fuso",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.5,
        "costo": "100 MO (cad.)",
        "vendita": "50 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 50 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Metallo pregiato per armi o armature di qualità superiore."
    },
    {
        "id": "cuori_legno_astrale",
        "nome": "Cuori di Legno Astrale",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "100 MO (cad.)",
        "vendita": "50 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 50 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Legname magico per bastoni, archi o scudi."
    },
    {
        "id": "essenza_suono_cristallizzato",
        "nome": "Essenza di Suono Cristallizzato",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "120 MO",
        "vendita": "60 MO",
        "ca": 0,
        "proprieta": "Vendita: 60 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente sonoro per granate o incantesimi d'urto."
    },
    {
        "id": "caldaia_alchemica",
        "nome": "Caldaia Alchemica",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 4.0,
        "costo": "120 MO",
        "vendita": "60 MO",
        "ca": 0,
        "proprieta": "Vendita: 60 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Unità di pressione/vapore per laboratori o macchine."
    },
    {
        "id": "occhio_basilisco_integro",
        "nome": "Occhio di Basilisco integro",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.3,
        "costo": "150 MO",
        "vendita": "75 MO",
        "ca": 0,
        "proprieta": "Vendita: 75 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente raro per lenti, maledizioni o studi arcani."
    },
    {
        "id": "cuore_magma_intatto",
        "nome": "Cuore di Magma Intatto",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.2,
        "costo": "160 MO",
        "vendita": "80 MO",
        "ca": 0,
        "proprieta": "Vendita: 80 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Fonte termica concentrata per forgiatura o detonazioni."
    },
    {
        "id": "cristalli_voltani_puri",
        "nome": "Cristalli Voltani Puri",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.4,
        "costo": "160 MO (cad.)",
        "vendita": "80 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 80 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Accumulatori d'energia elettrica ad alta capacità."
    },
    {
        "id": "ghiandola_miasmatica_integrata",
        "nome": "Ghiandola Miasmatica Integrata",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.6,
        "costo": "160 MO",
        "vendita": "80 MO",
        "ca": 0,
        "proprieta": "Vendita: 80 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Serbatoio alchemico per nubi tossiche o neutralizzanti."
    },
    {
        "id": "nucleo_mercurio_liquido",
        "nome": "Nucleo di Mercurio Liquido",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.0,
        "costo": "200 MO",
        "vendita": "100 MO",
        "ca": 0,
        "proprieta": "Vendita: 100 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Metallo liquido per trasmutazioni o alchimia superiore."
    },
    {
        "id": "cuori_elementali_puri",
        "nome": "Cuori Elementali Puri",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.8,
        "costo": "200 MO (cad.)",
        "vendita": "100 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 100 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagenti supremi per forgiature o incantesimi elementali."
    },
    {
        "id": "cervello_astrale_cristallizzato",
        "nome": "Cervello Astrale Cristallizzato",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.7,
        "costo": "300 MO",
        "vendita": "150 MO",
        "ca": 0,
        "proprieta": "Vendita: 150 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Componente raro per artefatti o ricerche sull'abominio."
    },
    {
        "id": "frammenti_roccia_astrale",
        "nome": "Frammenti di Roccia Astrale",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 1.8,
        "costo": "300 MO (cad.)",
        "vendita": "150 MO (cad.)",
        "ca": 0,
        "proprieta": "Vendita: 150 MO (cad.)",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Minerali cosmici per forgiatura epica o ricerca."
    },
    {
        "id": "cuore_rigenerativo",
        "nome": "Cuore Rigenerativo",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.9,
        "costo": "500 MO",
        "vendita": "250 MO",
        "ca": 0,
        "proprieta": "Vendita: 250 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente d'élite per speziali (pozioni/ungenti rigenerativi)."
    },
    {
        "id": "essenza_incorrotta_confine",
        "nome": "Essenza Incorrotta del Confine",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.2,
        "costo": "Unico",
        "vendita": "1.500 MO",
        "ca": 0,
        "proprieta": "Vendita: 1.500 MO",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Reagente divino/liminale per rituali estremi."
    },
    {
        "id": "nucleo_genetico_spaccatura",
        "nome": "Nucleo Genetico della Spaccatura",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 0.5,
        "costo": "Unico",
        "vendita": "Non in vendita",
        "ca": 0,
        "proprieta": "Vendita: Non in vendita",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Artefatto alchemico di valore inestimabile (mutazioni/ricerca)."
    },
    {
        "id": "incudine_tascabile_sven",
        "nome": "Incudine tascabile di Sven",
        "tipo": "Oggetto",
        "effettoTipo": "altro",
        "curaPF": 0,
        "peso": 2.0,
        "costo": "Unico",
        "vendita": "Non in vendita",
        "ca": 0,
        "proprieta": "Vendita: Non in vendita",
        "comeOttenere": "Bottino, mercanti o scavi.",
        "descrizione": "Artefatto da forgiatura per creare o potenziare armi fino a +2."
    }
];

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

function getIconaTipo(tipo) {
    const t = String(tipo || "").toLowerCase();
    if (t.includes("arma")) return "⚔️";
    if (t.includes("scudo")) return "🛡️";
    if (t.includes("armatura")) return "🦺";
    if (t.includes("amuleto")) return "📿";
    if (t.includes("consumabile") || t.includes("pozione")) return "🧪";
    if (t.includes("kit")) return "🧰";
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

async function caricaGiocatoriStanza(database, stanzaId) {
    if (!database || !stanzaId) return [];
    const snap = await get(child(ref(database), `stanze/${stanzaId}`));
    const stanza = snap.val();
    if (!stanza) return [];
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
    return Array.from(mappaPG.values());
}

async function assegnaOggettoAPG(database, stanzaId, elencoChiaviPG, oggettoBase, quantita) {
    const qta = Math.max(1, parseInt(quantita, 10) || 1);
    const pesoUnit = Math.max(0, parseFloat(String(oggettoBase.peso ?? 0).replace(",", ".")) || 0);
    const caVal = parseInt(oggettoBase.ca ?? oggettoBase.bonusCA ?? 0, 10) || 0;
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
                ca: caVal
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

    let catalogo = [...OGGETTI_INIZIALI];
    let giocatori = [];
    let modalOggetti = document.getElementById("modal-oggetti-master");

    const renderizzaListaPG = () => {
        const boxPG = document.getElementById("lista-pg-assegnazione");
        const inputStanza = document.getElementById("input-stanza-master");
        if (inputStanza && inputStanza.value !== stanzaId) inputStanza.value = stanzaId;
        if (!boxPG) return;
        if (!stanzaId) {
            boxPG.innerHTML = `<span style="color:#ff9999;font-size:13px;">Nessun ID stanza rilevato.</span>`;
            return;
        }
        if (giocatori.length === 0) {
            boxPG.innerHTML = `<span style="color:#aaa;font-size:13px;">Nessun PG nella stanza <b>${stanzaId}</b>.</span>`;
            return;
        }
        boxPG.innerHTML = giocatori.map(g => `
            <label style="display:inline-flex;align-items:center;gap:6px;background:#1e1e1e;border:1px solid #555;border-radius:5px;padding:6px 10px;cursor:pointer;font-size:13px;">
                <input type="checkbox" class="chk-pg-destinatario" value="${g.chiaveFirebase}">
                <span><b>${g.nomePG}</b>${g.classe ? ` (${g.classe})` : ""}</span>
                <span style="color:#66ccff;font-size:11px;">[${g.pesoAttuale} kg]</span>
            </label>
        `).join("");
    };

    const renderizzaCatalogo = (filtro = "") => {
        const contenitore = document.getElementById("contenitore-oggetti-master");
        if (!contenitore) return;
        const q = filtro.trim().toLowerCase();
        const filtrati = catalogo.filter(o =>
            !q ||
            o.nome.toLowerCase().includes(q) ||
            (o.tipo || "").toLowerCase().includes(q) ||
            (o.descrizione || "").toLowerCase().includes(q) ||
            (o.proprieta || "").toLowerCase().includes(q)
        );
        if (filtrati.length === 0) {
            contenitore.innerHTML = `<p style="color:#aaa;">Nessun oggetto trovato.</p>`;
            return;
        }
        contenitore.innerHTML = filtrati.map((obj, idx) => {
            const isConsumabile = String(obj.tipo || "").toLowerCase() === "consumabile";
            const isCurativo = isConsumabile && obj.effettoTipo === "curativo";
            return `
                <div class="oggetto-item" data-obj-id="${obj.id}" style="background:#2a2a2a;border:1px solid #444;border-radius:8px;padding:14px;margin-bottom:14px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                        <h3 style="color:#ff9900;margin:0;">${getIconaTipo(obj.tipo)} ${obj.nome}</h3>
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                            ${isCurativo ? `<span style="background:#173624;border:1px solid #7bed9f;color:#7bed9f;padding:3px 9px;border-radius:4px;font-size:13px;font-weight:bold;">💚 Curativo: +${obj.curaPF} PF</span>` : (isConsumabile ? `<span style="background:#2d2d2d;border:1px solid #777;color:#ccc;padding:3px 9px;border-radius:4px;font-size:12px;">Effetto: Altro</span>` : "")}
                            <span style="background:#1b2a38;border:1px solid #66ccff;color:#66ccff;padding:3px 9px;border-radius:4px;font-size:13px;font-weight:bold;">Peso: ${obj.peso} kg</span>
                            <button type="button" class="btn-elimina-oggetto" data-obj-id="${obj.id}" style="background:#8b2626;color:#fff;border:1px solid #d9534f;border-radius:4px;padding:3px 9px;cursor:pointer;font-size:12px;font-weight:bold;">🗑️ Elimina</button>
                        </div>
                    </div>
                    <p style="color:#ccc;font-size:13px;margin:6px 0;"><b>Tipo:</b> ${obj.tipo} &bull; <b>Costo:</b> <span style="color:#ffcc00;">${obj.costo || "-"}</span>${obj.vendita ? ` &bull; <b>Vendita:</b> ${obj.vendita}` : ""}</p>
                    ${obj.requisito ? `<p style="color:#c58af9;font-size:12px;margin:4px 0;"><b>Requisito:</b> ${obj.requisito}</p>` : ""}
                    <p style="color:#eee;font-size:13px;margin:6px 0 10px 0;">${obj.descrizione || ""}</p>
                    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                        <label style="font-size:13px;color:#ddd;">Quantità: <input type="number" class="qta-oggetto-master" data-index="${idx}" min="1" value="1" style="width:65px;padding:5px;background:#181818;color:#fff;border:1px solid #666;border-radius:4px;"></label>
                        <button type="button" class="btn-assegna-oggetto" data-obj-id="${obj.id}" style="background:#28a745;color:#fff;border:none;border-radius:4px;padding:6px 12px;cursor:pointer;font-weight:bold;">Assegna ai PG selezionati</button>
                    </div>
                </div>
            `;
        }).join("");

        contenitore.querySelectorAll(".btn-elimina-oggetto").forEach(btn => {
            btn.addEventListener("click", () => {
                catalogo = catalogo.filter(o => o.id !== btn.dataset.objId);
                renderizzaCatalogo(document.getElementById("input-ricerca-oggetti")?.value || "");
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
                    giocatori = await caricaGiocatoriStanza(database, stanzaAttiva);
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

    if (!modalOggetti) {
        modalOggetti = document.createElement("div");
        modalOggetti.id = "modal-oggetti-master";
        modalOggetti.style.cssText = "position:fixed;top:6%;left:8%;width:84%;height:88%;background:#222;color:#fff;padding:20px;border-radius:10px;z-index:1000;overflow-y:auto;font-family:sans-serif;";
        modalOggetti.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #444;padding-bottom:10px;">
                <h2 style="margin:0;color:#ffcc00;">Catalogo e Assegnazione Oggetti (Solo Master)</h2>
                <button id="chiudi-oggetti-master" style="background:#d9534f;color:#fff;border:none;padding:6px 12px;cursor:pointer;border-radius:4px;font-weight:bold;">Chiudi</button>
            </div>
            <div style="background:#2a2416;border:1.5px solid #ffcc00;border-radius:8px;padding:12px 14px;margin-top:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                    <div><b style="color:#ffcc00;">1. Seleziona PG:</b> Stanza: <input type="text" id="input-stanza-master" style="width:130px;padding:3px 6px;background:#181818;color:#fff;border:1px solid #666;border-radius:4px;"></div>
                    <div style="display:flex;gap:6px;">
                        <button type="button" id="btn-seleziona-tutti-pg">Tutti</button>
                        <button type="button" id="btn-deseleziona-tutti-pg">Nessuno</button>
                        <button type="button" id="btn-aggiorna-pg">Aggiorna PG</button>
                    </div>
                </div>
                <div id="lista-pg-assegnazione" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
                <div id="stato-assegnazione-master" style="margin-top:8px;font-size:13px;color:#7bed9f;"></div>
            </div>
            <div style="margin:14px 0;">
                <input type="text" id="input-ricerca-oggetti" placeholder="Cerca consumabile, kit o oggetto..." style="width:100%;padding:10px;font-size:15px;border-radius:5px;border:1px solid #555;background:#333;color:#fff;box-sizing:border-box;">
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
            giocatori = await caricaGiocatoriStanza(database, stanzaId);
            renderizzaListaPG();
        });
        document.getElementById("input-ricerca-oggetti").addEventListener("input", e => renderizzaCatalogo(e.target.value));
    } else {
        modalOggetti.style.display = "block";
    }

    renderizzaCatalogo(document.getElementById("input-ricerca-oggetti")?.value || "");
    caricaGiocatoriStanza(database, stanzaId).then(lista => {
        giocatori = lista;
        renderizzaListaPG();
    });
}
