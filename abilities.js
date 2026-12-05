// abilities.js - Gestisce la schermata delle abilità con progressione livelli, tag e due barre di ricerca (Classe e Razza)

const databaseAbilita = [
    // --- ABILITÀ DEL BARBARO ---
    { nome: "Furia", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["Combattimento", "Difesa", "Lv. 1"], descrizione: "Entra in una furia feroce: ottieni resistenza ai danni taglienti, contundenti e penetranti, vantaggio alle prove di Forza e bonus ai danni in mischia." },
    { nome: "Difesa Senza Armatura", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["CA", "Difesa", "Lv. 1"], descrizione: "Quando non indossi armature, la tua CA è 10 + modificatore di Destrezza + modificatore di Costituzione (puoi usare uno scudo)." },
    { nome: "Attacco Irruento", tipo: "Barbaro", categoria: "classe", livello: 2, tag: ["Attacco", "Forza", "Lv. 2"], descrizione: "Ottieni vantaggio ai tiri per colpire in mischia basati su Forza nel tuo turno, ma i tiri contro di te hanno vantaggio." },
    { nome: "Pericolo Scampato", tipo: "Barbaro", categoria: "classe", livello: 2, tag: ["Tiri Salvezza", "Destrezza", "Lv. 2"], descrizione: "Ottieni vantaggio ai tiri salvezza di Destrezza contro effetti che puoi vedere (se non sei accecato, stordito o assordato)." },
    { nome: "Cammino Primitivo", tipo: "Barbaro", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Furia", "Lv. 3"], descrizione: "Scegli una sottoclasse (es. Berserker o Totem Guerriero) che plasma la natura della tua furia." },
    { nome: "Incremento Caratteristica (Barbaro)", tipo: "Barbaro", categoria: "classe", livello: 4, tag: ["ASI", "Talento", "Lv. 4-19"], descrizione: "Aumenta i punteggi di caratteristica o ottieni un talento (ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Attacco Extra", tipo: "Barbaro", categoria: "classe", livello: 5, tag: ["Attacco", "Azione", "Lv. 5"], descrizione: "Puoi attaccare due volte, anziché una, quando effettui l'azione di Attacco nel tuo turno." },
    { nome: "Movimento Veloce", tipo: "Barbaro", categoria: "classe", livello: 5, tag: ["Velocità", "Mobilità", "Lv. 5"], descrizione: "La tua velocità di movimento aumenta di 3 metri quando non indossi un'armatura pesante." },
    { nome: "Istinto Ferale", tipo: "Barbaro", categoria: "classe", livello: 7, tag: ["Iniziativa", "Furia", "Lv. 7"], descrizione: "Ottieni vantaggio ai tiri di Iniziativa e puoi agire nel primo turno anche se sorpreso, purché entri in furia." },
    { nome: "Critico Brutale", tipo: "Barbaro", categoria: "classe", livello: 9, tag: ["Critico", "Danni", "Lv. 9"], descrizione: "Aggiungi dadi extra per i danni dell'arma quando metti a segno un colpo critico in mischia (da 1 a 3 dadi in base al livello)." },
    { nome: "Irremovibile", tipo: "Barbaro", categoria: "classe", livello: 11, tag: ["Sopravvivenza", "Costituzione", "Lv. 11"], descrizione: "Se scendi a 0 PF in furia puoi superare un TS di Costituzione per scendere a 1 PF anziché cadere privo di sensi." },
    { nome: "Furia Persistente", tipo: "Barbaro", categoria: "classe", livello: 15, tag: ["Furia", "Durata", "Lv. 15"], descrizione: "La tua furia termina solo se cadi privo di sensi o se decidi tu stesso di interromperla." },
    { nome: "Potenza Vigorosa", tipo: "Barbaro", categoria: "classe", livello: 18, tag: ["Forza", "Prove", "Lv. 18"], descrizione: "Se il totale di una tua prova di Forza è inferiore al tuo punteggio di Forza, puoi usare quel punteggio." },
    { nome: "Campione Primordiale", tipo: "Barbaro", categoria: "classe", livello: 20, tag: ["Forza", "Costituzione", "Lv. 20"], descrizione: "I tuoi punteggi di Forza e Costituzione aumentano di 4 e il loro limite massimo passa da 20 a 24." },

    // --- ABILITÀ DELL'ARTEFICE (LIVELLI 1–20 + SOTTOCLASSI) ---
    { nome: "Magia degli Strumenti", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Intelligenza", "Strumenti", "Lv. 1"], descrizione: "Con 1 Azione e strumenti da artigiano in cui sei competente (senza costi di materiali aggiuntivi), incanta fino a un numero di oggetti minuscoli non magici pari al Mod. Intelligenza (durata 8 ore o fino a disattivazione; max oggetti attivi simultanei pari a Mod. INT, min. 1) per emettere luce, suoni registrati, odori/rumori o messaggi visivi/scritti." },
    { nome: "Incantesimi da Artefice", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Incantesimi", "Rituale", "Lv. 1"], descrizione: "Usa l'Intelligenza come caratteristica da incantatore, conosce 2 trucchetti, prepara incantesimi giornalieri di 1° livello e può lanciare incantesimi con tag Rituale. Slot Lv. 1: 2 slot di 1° livello." },
    { nome: "Focus Arcano", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Focus", "CD Incantesimi", "Lv. 1"], descrizione: "Può usare strumenti da artigiano competenti o un focus arcano per lanciare incantesimi da Artefice (CD = 8 + Comp. + Mod. INT)." },
    { nome: "Infusioni Oggetti", tipo: "Artefice", categoria: "classe", livello: 2, tag: ["Infusioni", "Oggetti", "Lv. 2-18"], descrizione: "Impara 4 infusioni arcane su oggetti non magici e mantiene attivi fino a 2 oggetti infusi contemporaneamente (bonus numerici base +1). Scala ai livelli 6 (6 conosciute, 3 attive), 10 (8 conosciute, 4 attive, bonus +2), 14 (10 conosciute, 5 attive) e 18 (12 conosciute, 6 attive)." },
    { nome: "Specializzazione da Artefice", tipo: "Artefice", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Lv. 3"], descrizione: "Sceglie la sottoclasse (Alchimista, Artigliere, Mastro di Ferri o Armaiolo), ottenendo incantesimi sempre preparati e la meccanica base di sottoclasse. Slot Lv. 3: 3 slot di 1° livello." },
    { nome: "Strumento Giusto per il Lavoro", tipo: "Artefice", categoria: "classe", livello: 3, tag: ["Strumenti", "Creazione", "Lv. 3"], descrizione: "Con 1 ora di lavoro crea magicamente un set completo di strumenti da artigiano a scelta." },
    { nome: "Incremento Caratteristica / Talento (Artefice)", tipo: "Artefice", categoria: "classe", livello: 4, tag: ["ASI", "Talento", "Lv. 4-19"], descrizione: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento (ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Privilegio di Sottoclasse (5° Livello)", tipo: "Artefice", categoria: "classe", livello: 5, tag: ["Sottoclasse", "Slot 2°", "Lv. 5"], descrizione: "Alchimista (Alchimia Magistrale: +Mod. INT a danni fuoco/acido/veleno o cure con strumenti da alchimista), Artigliere (Focus d'Attacco Arcano: +1d8 ai danni di incantesimi con strumenti falegname/fabbro), Mastro di Ferri e Armaiolo (Attacco Extra). Slot Lv. 5: 4 slot di 1°, 2 slot di 2°." },
    { nome: "Maestria negli Strumenti", tipo: "Artefice", categoria: "classe", livello: 6, tag: ["Competenza", "Strumenti", "Lv. 6"], descrizione: "Raddoppia il bonus di competenza per le prove di caratteristica con uno strumento in cui sei competente." },
    { nome: "Genio del Flash", tipo: "Artefice", categoria: "classe", livello: 7, tag: ["Reazione", "Intelligenza", "Lv. 7"], descrizione: "Usa la Reazione per aggiungere il Mod. Intelligenza a una prova di caratteristica o a un tiro salvezza proprio o di una creatura entro 9 m (usi pari a Mod. INT per Riposo Lungo)." },
    { nome: "Privilegio di Sottoclasse (9° Livello)", tipo: "Artefice", categoria: "classe", livello: 9, tag: ["Sottoclasse", "Slot 3°", "Lv. 9"], descrizione: "Alchimista (Elisir Rinvigorenti: +2d6 + Mod. INT PF temporanei con elisir e incantesimi tematici di 3°), Artigliere (Cannone Esplosivo: +1d8 danni o detonazione 3d8 forza in 6 m), Mastro di Ferri (Colpo Arcano: +2d6 forza o cura 2d6 + Mod. INT), Armaiolo (Modifiche dell'Armatura). Slot Lv. 9: 4 slot di 1°, 3 slot di 2°, 2 slot di 3°." },
    { nome: "Esperto negli Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 10, tag: ["Sintonia", "Creazione", "Lv. 10"], descrizione: "Porta a 4 il limite di oggetti magici sintonizzati; dimezza tempi e riduce a un quarto i costi in oro per creare oggetti magici comuni o non comuni. Porta a 3 i trucchetti conosciuti." },
    { nome: "Oggetto Infonde-Incantesimi", tipo: "Artefice", categoria: "classe", livello: 11, tag: ["Incantesimi", "Oggetti", "Lv. 11"], descrizione: "A fine Riposo Lungo immette un incantesimo da Artefice di 1° o 2° livello (1 Azione) in un'arma o focus arcano; chi lo impugna può lanciarlo con 1 Azione (usando bonus/CD dell'Artefice, senza Concentrazione propria salvo scelta) per 2 x Mod. Intelligenza volte." },
    { nome: "Slot Incantesimo (4° Livello)", tipo: "Artefice", categoria: "classe", livello: 13, tag: ["Slot 4°", "Incantesimi", "Lv. 13"], descrizione: "Sblocca il 4° livello di incantesimi: 4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 1 slot di 4°." },
    { nome: "Maestro degli Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 14, tag: ["Sintonia", "Requisiti", "Lv. 14"], descrizione: "Porta a 5 il limite di oggetti magici sintonizzati e ignora i requisiti di classe, razza, incantesimo e livello per sintonizzarli o usarli." },
    { nome: "Privilegio di Sottoclasse (15° Livello)", tipo: "Artefice", categoria: "classe", livello: 15, tag: ["Sottoclasse", "Lv. 15"], descrizione: "Alchimista (Maestro Chimico: resistenza acido/veleno, immunità Avvelenato, Guarigione e Ristorazione Maggiore 1/giorno senza slot), Artigliere (fino a 2 Cannoni Arcani attivi e Mezza Copertura entro 3 m), Mastro di Ferri (Difensore Perfezionato: +1d4 + Mod. INT danni forza su Deviare Attacco e potenziamento costrutto), Armaiolo (Armatura Perfezionata)." },
    { nome: "Slot Incantesimo (5° Livello)", tipo: "Artefice", categoria: "classe", livello: 17, tag: ["Slot 5°", "Incantesimi", "Lv. 17"], descrizione: "Sblocca il 5° livello di incantesimi e porta a 3 quelli di 4°: 4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 1 slot di 5°." },
    { nome: "Padrone degli Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 18, tag: ["Sintonia", "Oggetti", "Lv. 18"], descrizione: "Porta a 6 il limite di oggetti magici sintonizzati contemporaneamente." },
    { nome: "Anima dell'Artificio", tipo: "Artefice", categoria: "classe", livello: 20, tag: ["Tiri Salvezza", "Reazione", "Lv. 20"], descrizione: "Ottiene +1 a tutti i Tiri Salvezza per ogni oggetto magico sintonizzato (fino a +6) e può usare la Reazione per porre fine a 1 infusione scendendo a 1 PF anziché a 0." },

    // --- ALTRE CLASSI E RAZZE ---
    { nome: "Ispirazione Bardica", tipo: "Bardo", categoria: "classe", livello: 1, tag: ["Supporto", "Dadi", "Lv. 1"], descrizione: "Ispira un alleato permettendogli di aggiungere un d6 a un tiro a sua scelta." },
    { nome: "Imposizione delle Mani", tipo: "Paladino", categoria: "classe", livello: 1, tag: ["Cura", "Riserva", "Lv. 1"], descrizione: "Riserva di potere curativo che guarisce ferite o rimuove malattie." },
    { nome: "Attacco Furtivo", tipo: "Ladro", categoria: "classe", livello: 1, tag: ["Danni", "Furtività", "Lv. 1"], descrizione: "Infliggi danni extra quando colpisci un nemico distratto o hai vantaggio." },
    { nome: "Palla di Fuoco", tipo: "Mago", categoria: "classe", livello: 5, tag: ["Fuoco", "Area", "Lv. 5"], descrizione: "Lancia una sfera infuocata che esplode nell'area bersaglio." },
    { nome: "Scurovisione", tipo: "Elfo", categoria: "razza", livello: 1, tag: ["Vista", "Oscurità", "Razza"], descrizione: "Puoi vedere nell'oscurità fioca come se fosse luce viva." },
    { nome: "Resistenza Nanica", tipo: "Nano", categoria: "razza", livello: 1, tag: ["Veleno", "Resistenza", "Razza"], descrizione: "Vantaggio ai tiri salvezza contro il veleno e resistenza ai danni da veleno." },
    { nome: "Soffio di Ghiaccio", tipo: "Dragonide Bianco", categoria: "razza", livello: 1, tag: ["Freddo", "Cono", "Razza"], descrizione: "Emetti un soffio congelante in un cono che infligge danni da freddo." }
];

const progressioneArteficeCompleta = [
    {
        livello: 1,
        slot: "2 slot di 1°",
        privilegi: [
            { titolo: "Magia degli Strumenti", testo: "Con 1 Azione e strumenti da artigiano in cui sei competente (senza costi di materiali aggiuntivi), incanta fino a un numero di oggetti minuscoli non magici pari al Mod. Intelligenza (durata 8 ore o fino a disattivazione; max oggetti attivi simultanei pari a Mod. INT, min. 1) per emettere luce, suoni registrati, odori/rumori o messaggi visivi/scritti." },
            { titolo: "Incantesimi da Artefice", testo: "Usa l'Intelligenza come caratteristica da incantatore, conosce 2 trucchetti, prepara incantesimi giornalieri di 1° livello e può lanciare incantesimi con tag Rituale." },
            { titolo: "Focus Arcano", testo: "Può usare strumenti da artigiano competenti o un focus arcano per lanciare incantesimi da Artefice (CD = 8 + Comp. + Mod. INT)." }
        ]
    },
    {
        livello: 2,
        slot: "2 slot di 1°",
        privilegi: [
            { titolo: "Infusioni Oggetti", testo: "Impara 4 infusioni arcane su oggetti non magici e mantiene attivi fino a 2 oggetti infusi contemporaneamente (bonus numerici base +1)." }
        ]
    },
    {
        livello: 3,
        slot: "3 slot di 1°",
        privilegi: [
            { titolo: "Specializzazione da Artefice", testo: "Sceglie la sottoclasse (Alchimista, Artigliere, Mastro di Ferri o Armaiolo), ottenendo incantesimi sempre preparati e la meccanica base di sottoclasse." },
            { titolo: "Strumento Giusto per il Lavoro", testo: "Con 1 ora di lavoro crea magicamente un set completo di strumenti da artigiano a scelta." }
        ]
    },
    {
        livello: 4,
        slot: "3 slot di 1°",
        privilegi: [
            { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
        ]
    },
    {
        livello: 5,
        slot: "4 slot di 1°, 2 slot di 2°",
        privilegi: [
            { titolo: "Privilegio di Sottoclasse (5° Livello)", testo: "Alchimista — Alchimia Magistrale (+Mod. INT a danni fuoco/acido/veleno o cure usando strumenti da alchimista come focus). Artigliere — Focus d'Attacco Arcano (+1d8 ai danni di incantesimi con strumenti falegname/fabbro). Mastro di Ferri e Armaiolo — Attacco Extra (2 attacchi con l'azione di Attacco)." }
        ]
    },
    {
        livello: 6,
        slot: "4 slot di 1°, 2 slot di 2°",
        privilegi: [
            { titolo: "Maestria negli Strumenti", testo: "Raddoppia il bonus di competenza per le prove di caratteristica con uno strumento in cui sei competente." },
            { titolo: "Infusioni Oggetti (6° Livello)", testo: "Porta a 6 le infusioni conosciute e a 3 gli oggetti infusi attivi contemporaneamente." }
        ]
    },
    {
        livello: 7,
        slot: "4 slot di 1°, 2 slot di 2°",
        privilegi: [
            { titolo: "Genio del Flash", testo: "Usa la Reazione per aggiungere il Mod. Intelligenza a una prova di caratteristica o a un tiro salvezza proprio o di una creatura entro 9 m (usi pari a Mod. INT per Riposo Lungo)." }
        ]
    },
    {
        livello: 8,
        slot: "4 slot di 1°, 3 slot di 2°",
        privilegi: [
            { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
        ]
    },
    {
        livello: 9,
        slot: "4 slot di 1°, 3 slot di 2°, 2 slot di 3°",
        privilegi: [
            { titolo: "Privilegio di Sottoclasse (9° Livello)", testo: "Alchimista — Elisir Rinvigorenti (+2d6 + Mod. INT PF temporanei con elisir e incantesimi tematici di 3°). Artigliere — Cannone Esplosivo (+1d8 danni o detonazione 3d8 forza in 6 m). Mastro di Ferri — Colpo Arcano (+2d6 forza o cura 2d6 + Mod. INT). Armaiolo — Modifiche dell'Armatura." }
        ]
    },
    {
        livello: 10,
        slot: "4 slot di 1°, 3 slot di 2°, 2 slot di 3°",
        privilegi: [
            { titolo: "Esperto negli Oggetti Magici", testo: "Porta a 4 il limite di oggetti magici sintonizzati; dimezza tempi e riduce a un quarto i costi in oro per creare oggetti magici comuni o non comuni." },
            { titolo: "Trucchetti Conosciuti (10° Livello)", testo: "Porta a 3 i trucchetti conosciuti da Artefice." },
            { titolo: "Infusioni Oggetti (10° Livello)", testo: "Porta a 8 le infusioni conosciute, a 4 gli oggetti infusi attivi e aumenta a +2 i bonus numerici delle infusioni base." }
        ]
    },
    {
        livello: 11,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°",
        privilegi: [
            { titolo: "Oggetto Infonde-Incantesimi", testo: "A fine Riposo Lungo immette un incantesimo da Artefice di 1° o 2° livello (1 Azione) in un'arma o focus arcano; chi lo impugna può lanciarlo con 1 Azione (usando bonus/CD dell'Artefice, senza Concentrazione propria salvo scelta) per 2 x Mod. Intelligenza volte." }
        ]
    },
    {
        livello: 12,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°",
        privilegi: [
            { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
        ]
    },
    {
        livello: 13,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 1 slot di 4°",
        privilegi: [
            { titolo: "Slot Incantesimo", testo: "Sblocca il 4° livello di incantesimi (1 slot di 4° livello)." }
        ]
    },
    {
        livello: 14,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°",
        privilegi: [
            { titolo: "Maestro degli Oggetti Magici", testo: "Porta a 5 il limite di oggetti magici sintonizzati e ignora i requisiti di classe, razza, incantesimo e livello per sintonizzarli o usarli." },
            { titolo: "Infusioni Oggetti (14° Livello)", testo: "Porta a 10 le infusioni conosciute e a 5 gli oggetti infusi attivi contemporaneamente." }
        ]
    },
    {
        livello: 15,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°",
        privilegi: [
            { titolo: "Privilegio di Sottoclasse (15° Livello)", testo: "Alchimista — Maestro Chimico (resistenza acido/veleno, immunità Avvelenato, Guarigione e Ristorazione Maggiore 1/giorno senza slot). Artigliere — fino a 2 Cannoni Arcani attivi e Mezza Copertura entro 3 m. Mastro di Ferri — Difensore Perfezionato (+1d4 + Mod. INT danni forza su Deviare Attacco e potenziamento costrutto). Armaiolo — Armatura Perfezionata." }
        ]
    },
    {
        livello: 16,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°",
        privilegi: [
            { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
        ]
    },
    {
        livello: 17,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 1 slot di 5°",
        privilegi: [
            { titolo: "Slot Incantesimo", testo: "Sblocca il 5° livello di incantesimi e porta a 3 quelli di 4°." }
        ]
    },
    {
        livello: 18,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 1 slot di 5°",
        privilegi: [
            { titolo: "Padrone degli Oggetti Magici", testo: "Porta a 6 il limite di oggetti magici sintonizzati contemporaneamente." },
            { titolo: "Infusioni Oggetti (18° Livello)", testo: "Porta a 12 le infusioni conosciute e a 6 gli oggetti infusi attivi contemporaneamente." }
        ]
    },
    {
        livello: 19,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 2 slot di 5°",
        privilegi: [
            { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento (e 2° slot di 5°)." }
        ]
    },
    {
        livello: 20,
        slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 2 slot di 5°",
        privilegi: [
            { titolo: "Anima dell'Artificio", testo: "Ottiene +1 a tutti i Tiri Salvezza per ogni oggetto magico sintonizzato (fino a +6) e può usare la Reazione per porre fine a 1 infusione scendendo a 1 PF anziché a 0." }
        ]
    }
];

const dettaglioSottoclassiArtefice = `
    <div style="margin-top: 18px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 12px;">
            <h4 style="margin: 0 0 6px 0; color: #7bed9f;">1. Alchimista</h4>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Strumenti:</b> Strumenti da alchimista (o Strumento Giusto per il Lavoro).</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Incantesimi (Lv. 3):</b> Cura Ferite, Ristorare Inferiore (e tematici a salire, es. Ristorazione Maggiore).</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Elisir Sperimentali:</b> 1 gratis a fine Riposo Lungo (extra spendendo 1 slot). Durano fino al prossimo Riposo Lungo; uso con 1 Azione (effetto 1 min salvo indicato): 1) Guarigione 2d4 + Mod. INT PF; 2) Rapidità +3 m velocità; 3) Resilienza +1 CA; 4) Audacia +1d4 tiri per colpire/TS; 5) Volo 3 m; 6) Trasformazione 2d6 + Mod. INT PF temp. (1 ora).</p>
            <p style="margin: 0; font-size: 12px; color: #bbb;"><b>Lv. 5/9/15:</b> Alchimia Magistrale, Elisir Rinvigorenti, Maestro Chimico.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 12px;">
            <h4 style="margin: 0 0 6px 0; color: #ff9900;">2. Artigliere</h4>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Strumenti:</b> Strumenti da falegname o da fabbro.</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Incantesimi (Lv. 3):</b> Onde d'Urto / Scudo e Raggio Rovente / Frantumare.</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Cannone Arcano:</b> 1 Azione per schierare (1 attivo al Lv. 3, 1 gratis a Riposo Lungo, poi 1 slot; dura 1 ora; CA 18, PF = 5 x liv. Artefice). Azione Bonus per attivare: Lanciafiamme (cono/linea 4,5 m, TS DES, 2d8 fuoco), Balista (attacco incantesimo entro 36 m, 2d8 forza + spinta 1,5 m), Protettore (1d8 + Mod. INT PF temp. entro 3 m).</p>
            <p style="margin: 0; font-size: 12px; color: #bbb;"><b>Lv. 5/9/15:</b> Focus d'Attacco Arcano (+1d8), Cannone Esplosivo, doppio cannone e copertura entro 3 m.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 12px;">
            <h4 style="margin: 0 0 6px 0; color: #66ccff;">3. Mastro di Ferri</h4>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Strumenti:</b> Strumenti da fabbro.</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Incantesimi (Lv. 3):</b> Scudo, Marchio del Cacciatore / Eroismo e Marca del Castigo / Riscaldare il Metallo.</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Difensore d'Acciaio:</b> Costrutto Taglia Media (CA 15, PF = 2 + Mod. INT + 5 x liv. Artefice, vel. 12 m). Azione Bonus per muovere e attaccare (1d8 + Mod. INT forza); Reazione Deviare Attacco entro 1,5 m. Usa Mod. INT per colpire e danni con armi magiche.</p>
            <p style="margin: 0; font-size: 12px; color: #bbb;"><b>Lv. 5/9/15:</b> Attacco Extra, Colpo Arcano, Difensore Perfezionato.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 12px;">
            <h4 style="margin: 0 0 6px 0; color: #ffcc00;">4. Armaiolo</h4>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Strumenti:</b> Strumenti da fabbro.</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Incantesimi (Lv. 3):</b> Dardo Incantato / Tuononda e Specchio Oscuro / Frantumare.</p>
            <p style="margin: 0 0 6px 0; font-size: 13px;"><b>Armatura Arcana:</b> Funziona da Focus Arcano, niente requisiti di Forza e vestizione/svestizione rapida. <i>Guardiano:</i> Guanto Fulminante (1d8 + Mod. INT fulmine + svantaggio vs altri) e Campo Protettivo (PF temp. = liv. Artefice). <i>Infiltratore:</i> Lanciatore di Fulmini (27/90 m, 1d6 + Mod. INT fulmine, +1d6 con vantaggio) e +1,5 m vel. + vantaggio Furtività.</p>
            <p style="margin: 0; font-size: 12px; color: #bbb;"><b>Lv. 5/9/15:</b> Attacco Extra, Modifiche dell'Armatura, Armatura Perfezionata.</p>
        </div>
    </div>
`;

export function apriSchermataAbilita(isMaster) {
    let modalAbilita = document.getElementById('modal-abilita');

    if (!modalAbilita) {
        modalAbilita = document.createElement('div');
        modalAbilita.id = 'modal-abilita';
        modalAbilita.style.cssText = `
            position: fixed; top: 8%; left: 8%; width: 84%; height: 84%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; overflow-y: auto;
            font-family: sans-serif;
        `;
        document.body.appendChild(modalAbilita);
    }

    const tuttiITag = Array.from(new Set(databaseAbilita.flatMap(item => item.tag || [])));

    const progressioneHtml = progressioneArteficeCompleta.map(step => `
        <div class="blocco-livello-artefice" style="background: #252525; border: 1px solid #444; border-left: 4px solid #ffcc00; border-radius: 6px; padding: 10px 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                <strong style="color: #ffcc00; font-size: 14px;">Livello ${step.livello}</strong>
                <span style="font-size: 11px; background: #383838; color: #7bed9f; padding: 2px 7px; border-radius: 4px;">Slot: ${step.slot}</span>
            </div>
            ${step.privilegi.map(p => `
                <div style="font-size: 12.5px; line-height: 1.4; margin-top: 4px;">
                    <b style="color: #66ccff;">${p.titolo}:</b> <span>${p.testo}</span>
                </div>
            `).join('')}
        </div>
    `).join('');

    const contenutoHTML = `
        <div style="display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 14px;">
            <div style="flex: 1; min-width: 220px;">
                <label style="display: block; margin-bottom: 5px; color: #4da6ff; font-weight: bold;">Cerca Classe:</label>
                <input type="text" id="ricerca-classe" placeholder="Es. Artefice, Barbaro..." style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
            <div style="flex: 1; min-width: 220px;">
                <label style="display: block; margin-bottom: 5px; color: #4da6ff; font-weight: bold;">Cerca Razza:</label>
                <input type="text" id="ricerca-razza" placeholder="Es. Dragonide Bianco, Elfo..." style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
        </div>

        <div id="barra-tag-abilita" style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 18px;">
            <span style="font-size: 12px; color: #bbb; margin-right: 4px;"><b>Tag:</b></span>
            <button type="button" class="btn-tag-filtro" data-tag="" style="background: #4da6ff; color: #111; border: none; border-radius: 12px; padding: 3px 10px; font-size: 12px; font-weight: bold; cursor: pointer;">Tutti</button>
            ${tuttiITag.map(tag => `
                <button type="button" class="btn-tag-filtro" data-tag="${tag.toLowerCase()}" style="background: #333; color: #eee; border: 1px solid #555; border-radius: 12px; padding: 3px 10px; font-size: 12px; cursor: pointer;">#${tag}</button>
            `).join('')}
        </div>

        <section id="sezione-progressione-classi" style="margin-bottom: 22px; background: #1e1e1e; border: 1px solid #4a4a4a; border-radius: 8px; padding: 14px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; border-bottom: 1px solid #3a3a3a; padding-bottom: 8px; margin-bottom: 12px;">
                <h3 style="margin: 0; color: #ffcc00; font-size: 17px;">Progressione Completa Livelli (1–20) — Artefice</h3>
                <span style="font-size: 12px; color: #bbb;">Privilegi base, slot incantesimi, infusioni e sottoclassi</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                ${progressioneHtml}
            </div>
            ${dettaglioSottoclassiArtefice}
        </section>

        <h3 style="margin: 0 0 10px 0; color: #4da6ff; font-size: 16px;">Elenco Abilità e Privilegi</h3>
        <div id="risultati-ricerca-libera">
            ${databaseAbilita.map(item => {
                const tags = Array.isArray(item.tag) ? item.tag : [];
                return `
                <div class="abilita-filtro-item"
                     data-tipo="${item.tipo.toLowerCase()}"
                     data-tags="${tags.join(',').toLowerCase()}"
                     style="margin-bottom: 15px; background: #2a2a2a; padding: 12px; border-radius: 5px; border-left: 4px solid #4da6ff;">
                    <h4 style="margin: 0 0 6px 0; font-size: 15px;">
                        ${item.nome}
                        <span style="font-size: 12px; color: #fff; background: #444; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">${item.tipo}</span>
                        <span style="font-size: 11px; color: #ffcc00; background: #333; padding: 2px 6px; border-radius: 4px; margin-left: 4px;">Lv. ${item.livello || 1}</span>
                    </h4>
                    <p style="margin: 0 0 8px 0; font-size: 13.5px; line-height: 1.45;">${item.descrizione}</p>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        ${tags.map(t => `<span style="font-size: 11px; color: #9ad0ff; background: #1f2d3d; border: 1px solid #355273; padding: 1px 7px; border-radius: 10px;">#${t}</span>`).join('')}
                    </div>
                </div>
            `;
            }).join('')}
        </div>
    `;

    modalAbilita.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
            <h2 style="margin: 0;">${isMaster ? "Database Globale Abilità & Progressione (Filtri Classe/Razza)" : "Abilità, Progressione Livelli & Filtri Classe/Razza"}</h2>
            <button id="chiudi-abilita" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
        </div>
        <div style="margin-top: 15px;">
            ${contenutoHTML}
        </div>
    `;

    modalAbilita.style.display = 'block';

    document.getElementById('chiudi-abilita').addEventListener('click', () => {
        modalAbilita.style.display = 'none';
    });

    const inputClasse = document.getElementById('ricerca-classe');
    const inputRazza = document.getElementById('ricerca-razza');
    const sezioneProgressione = document.getElementById('sezione-progressione-classi');
    const bottoniTag = modalAbilita.querySelectorAll('.btn-tag-filtro');
    let tagAttivo = "";

    function aggiornaStileBottoniTag() {
        bottoniTag.forEach(btn => {
            const èAttivo = (btn.getAttribute('data-tag') || "") === tagAttivo;
            btn.style.background = èAttivo ? "#4da6ff" : "#333";
            btn.style.color = èAttivo ? "#111" : "#eee";
            btn.style.fontWeight = èAttivo ? "bold" : "normal";
        });
    }

    function aggiornaFiltriAbilita() {
        const testoClasse = inputClasse.value.toLowerCase().trim();
        const testoRazza = inputRazza.value.toLowerCase().trim();
        const elementi = document.querySelectorAll('.abilita-filtro-item');

        if (sezioneProgressione) {
            const mostraProgressione = (testoClasse === "" && testoRazza === "") || testoClasse.includes("artefice");
            sezioneProgressione.style.display = mostraProgressione ? "block" : "none";
        }

        elementi.forEach(item => {
            const tipoItem = item.getAttribute('data-tipo') || "";
            const tagsItem = item.getAttribute('data-tags') || "";

            let matchTesto = true;
            if (testoClasse !== "" || testoRazza !== "") {
                matchTesto = false;
                if (testoClasse !== "" && tipoItem.includes(testoClasse)) matchTesto = true;
                if (testoRazza !== "" && tipoItem.includes(testoRazza)) matchTesto = true;
            }

            const matchTag = (tagAttivo === "") || tagsItem.split(',').includes(tagAttivo);

            item.style.display = (matchTesto && matchTag) ? 'block' : 'none';
        });
    }

    bottoniTag.forEach(btn => {
        btn.addEventListener('click', () => {
            const cliccato = btn.getAttribute('data-tag') || "";
            tagAttivo = (tagAttivo === cliccato) ? "" : cliccato;
            aggiornaStileBottoniTag();
            aggiornaFiltriAbilita();
        });
    });

    if (inputClasse && inputRazza) {
        inputClasse.addEventListener('input', aggiornaFiltriAbilita);
        inputRazza.addEventListener('input', aggiornaFiltriAbilita);
    }
}
