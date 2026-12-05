// abilities.js - Gestisce la schermata delle abilità con struttura a zone per classe, tag e filtri Classe/Razza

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

    // --- ABILITÀ, INCANTESIMI E INFUSIONI DELL'ARTEFICE ---
    { nome: "Magia degli Strumenti", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Intelligenza", "Strumenti", "Lv. 1"], descrizione: "Con 1 Azione e strumenti da artigiano in cui sei competente (senza costi di materiali aggiuntivi), incanta fino a un numero di oggetti minuscoli non magici pari al Mod. Intelligenza (durata 8 ore o fino a disattivazione; max oggetti attivi simultanei pari a Mod. INT, min. 1) per emettere luce, suoni registrati, odori/rumori o messaggi visivi/scritti." },
    { nome: "Incantesimi da Artefice", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Incantesimi", "Rituale", "Lv. 1"], descrizione: "Usa l'Intelligenza come caratteristica da incantatore, conosce 2 trucchetti (3 al Lv. 10), prepara incantesimi giornalieri di 1° livello e può lanciare incantesimi con tag Rituale. Slot Lv. 1: 2 slot di 1° livello." },
    { nome: "Focus Arcano", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Focus", "CD Incantesimi", "Lv. 1"], descrizione: "Può usare strumenti da artigiano competenti o un focus arcano per lanciare incantesimi da Artefice (CD = 8 + Comp. + Mod. INT)." },
    { nome: "Infusioni Oggetti", tipo: "Artefice", categoria: "classe", livello: 2, tag: ["Infusioni", "Oggetti", "Lv. 2-18"], descrizione: "Richiede oggetto non magico idoneo e strumenti da artigiano (0 slot incantesimo; si applica a fine Riposo Lungo). Impara 4 infusioni e mantiene attivi fino a 2 oggetti infusi (bonus base +1). Scala ai Lv. 6 (6/3), 10 (8/4, bonus +2), 14 (10/5) e 18 (12/6)." },
    { nome: "Specializzazione da Artefice", tipo: "Artefice", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Lv. 3"], descrizione: "Sceglie la sottoclasse (Alchimista, Artigliere, Mastro di Ferri o Armaiolo), ottenendo incantesimi sempre preparati e la meccanica base di sottoclasse. Slot Lv. 3: 3 slot di 1° livello." },
    { nome: "Strumento Giusto per il Lavoro", tipo: "Artefice", categoria: "classe", livello: 3, tag: ["Strumenti", "Creazione", "Lv. 3"], descrizione: "Con 1 ora di lavoro crea magicamente un set completo di strumenti da artigiano a scelta." },
    { nome: "Incremento Caratteristica / Talento (Artefice)", tipo: "Artefice", categoria: "classe", livello: 4, tag: ["ASI", "Talento", "Lv. 4-19"], descrizione: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento (ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Privilegio di Sottoclasse (5° Livello)", tipo: "Artefice", categoria: "classe", livello: 5, tag: ["Sottoclasse", "Slot 2°", "Lv. 5"], descrizione: "Alchimista (Alchimia Magistrale), Artigliere (Focus d'Attacco Arcano +1d8), Mastro di Ferri e Armaiolo (Attacco Extra). Slot Lv. 5: 4 slot di 1°, 2 slot di 2°." },
    { nome: "Maestria negli Strumenti", tipo: "Artefice", categoria: "classe", livello: 6, tag: ["Competenza", "Strumenti", "Lv. 6"], descrizione: "Raddoppia il bonus di competenza per le prove di caratteristica con uno strumento in cui sei competente." },
    { nome: "Genio del Flash", tipo: "Artefice", categoria: "classe", livello: 7, tag: ["Reazione", "Intelligenza", "Lv. 7"], descrizione: "Usa la Reazione per aggiungere il Mod. Intelligenza a una prova di caratteristica o a un tiro salvezza proprio o di una creatura entro 9 m (usi pari a Mod. INT per Riposo Lungo)." },
    { nome: "Privilegio di Sottoclasse (9° Livello)", tipo: "Artefice", categoria: "classe", livello: 9, tag: ["Sottoclasse", "Slot 3°", "Lv. 9"], descrizione: "Alchimista (Elisir Rinvigorenti), Artigliere (Cannone Esplosivo), Mastro di Ferri (Colpo Arcano), Armaiolo (Modifiche dell'Armatura). Slot Lv. 9: 4 slot di 1°, 3 slot di 2°, 2 slot di 3°." },
    { nome: "Esperto negli Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 10, tag: ["Sintonia", "Creazione", "Lv. 10"], descrizione: "Porta a 4 il limite di oggetti magici sintonizzati; dimezza tempi e riduce a un quarto i costi in oro per creare oggetti magici comuni o non comuni. Porta a 3 i trucchetti conosciuti." },
    { nome: "Oggetto Infonde-Incantesimi", tipo: "Artefice", categoria: "classe", livello: 11, tag: ["Incantesimi", "Oggetti", "Lv. 11"], descrizione: "A fine Riposo Lungo immette un incantesimo da Artefice di 1° o 2° livello (1 Azione) in un'arma o focus arcano; chi lo impugna può lanciarlo con 1 Azione (usando bonus/CD dell'Artefice, senza Concentrazione propria salvo scelta) per 2 x Mod. Intelligenza volte." },
    { nome: "Slot Incantesimo (4° Livello)", tipo: "Artefice", categoria: "classe", livello: 13, tag: ["Slot 4°", "Incantesimi", "Lv. 13"], descrizione: "Sblocca il 4° livello di incantesimi: 4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 1 slot di 4°." },
    { nome: "Maestro degli Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 14, tag: ["Sintonia", "Requisiti", "Lv. 14"], descrizione: "Porta a 5 il limite di oggetti magici sintonizzati e ignora i requisiti di classe, razza, incantesimo e livello per sintonizzarli o usarli." },
    { nome: "Privilegio di Sottoclasse (15° Livello)", tipo: "Artefice", categoria: "classe", livello: 15, tag: ["Sottoclasse", "Lv. 15"], descrizione: "Alchimista (Maestro Chimico), Artigliere (fino a 2 Cannoni Arcani attivi e Mezza Copertura entro 3 m), Mastro di Ferri (Difensore Perfezionato), Armaiolo (Armatura Perfezionata)." },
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
    { livello: 1, slot: "2 slot di 1°", privilegi: [
        { titolo: "Magia degli Strumenti", testo: "Con 1 Azione e strumenti da artigiano in cui sei competente (senza costi di materiali aggiuntivi), incanta fino a un numero di oggetti minuscoli non magici pari al Mod. Intelligenza (durata 8 ore o fino a disattivazione; max oggetti attivi simultanei pari a Mod. INT, min. 1) per emettere luce, suoni registrati, odori/rumori o messaggi visivi/scritti." },
        { titolo: "Incantesimi da Artefice", testo: "Usa l'Intelligenza come caratteristica da incantatore, conosce 2 trucchetti, prepara incantesimi giornalieri di 1° livello e può lanciare incantesimi con tag Rituale." },
        { titolo: "Focus Arcano", testo: "Può usare strumenti da artigiano competenti o un focus arcano per lanciare incantesimi da Artefice (CD = 8 + Comp. + Mod. INT)." }
    ]},
    { livello: 2, slot: "2 slot di 1°", privilegi: [
        { titolo: "Infusioni Oggetti", testo: "Impara 4 infusioni arcane su oggetti non magici e mantiene attivi fino a 2 oggetti infusi contemporaneamente (bonus numerici base +1)." }
    ]},
    { livello: 3, slot: "3 slot di 1°", privilegi: [
        { titolo: "Specializzazione da Artefice", testo: "Sceglie la sottoclasse (Alchimista, Artigliere, Mastro di Ferri o Armaiolo), ottenendo incantesimi sempre preparati e la meccanica base di sottoclasse." },
        { titolo: "Strumento Giusto per il Lavoro", testo: "Con 1 ora di lavoro crea magicamente un set completo di strumenti da artigiano a scelta." }
    ]},
    { livello: 4, slot: "3 slot di 1°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 5, slot: "4 slot di 1°, 2 slot di 2°", privilegi: [
        { titolo: "Privilegio di Sottoclasse (5° Livello)", testo: "Alchimista — Alchimia Magistrale (+Mod. INT a danni fuoco/acido/veleno o cure con strumenti da alchimista come focus). Artigliere — Focus d'Attacco Arcano (+1d8 ai danni di incantesimi con strumenti falegname/fabbro). Mastro di Ferri e Armaiolo — Attacco Extra (2 attacchi con l'azione di Attacco)." }
    ]},
    { livello: 6, slot: "4 slot di 1°, 2 slot di 2°", privilegi: [
        { titolo: "Maestria negli Strumenti", testo: "Raddoppia il bonus di competenza per le prove di caratteristica con uno strumento in cui sei competente." },
        { titolo: "Infusioni Oggetti (6° Livello)", testo: "Porta a 6 le infusioni conosciute e a 3 gli oggetti infusi attivi contemporaneamente." }
    ]},
    { livello: 7, slot: "4 slot di 1°, 2 slot di 2°", privilegi: [
        { titolo: "Genio del Flash", testo: "Usa la Reazione per aggiungere il Mod. Intelligenza a una prova di caratteristica o a un tiro salvezza proprio o di una creatura entro 9 m (usi pari a Mod. INT per Riposo Lungo)." }
    ]},
    { livello: 8, slot: "4 slot di 1°, 3 slot di 2°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 9, slot: "4 slot di 1°, 3 slot di 2°, 2 slot di 3°", privilegi: [
        { titolo: "Privilegio di Sottoclasse (9° Livello)", testo: "Alchimista — Elisir Rinvigorenti (+2d6 + Mod. INT PF temporanei con elisir e incantesimi tematici di 3°). Artigliere — Cannone Esplosivo (+1d8 danni o detonazione 3d8 forza in 6 m). Mastro di Ferri — Colpo Arcano (+2d6 forza o cura 2d6 + Mod. INT). Armaiolo — Modifiche dell'Armatura." }
    ]},
    { livello: 10, slot: "4 slot di 1°, 3 slot di 2°, 2 slot di 3°", privilegi: [
        { titolo: "Esperto negli Oggetti Magici", testo: "Porta a 4 il limite di oggetti magici sintonizzati; dimezza tempi e riduce a un quarto i costi in oro per creare oggetti magici comuni o non comuni." },
        { titolo: "Trucchetti Conosciuti (10° Livello)", testo: "Porta a 3 i trucchetti conosciuti da Artefice." },
        { titolo: "Infusioni Oggetti (10° Livello)", testo: "Porta a 8 le infusioni conosciute, a 4 gli oggetti infusi attivi e aumenta a +2 i bonus numerici delle infusioni base." }
    ]},
    { livello: 11, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°", privilegi: [
        { titolo: "Oggetto Infonde-Incantesimi", testo: "A fine Riposo Lungo immette un incantesimo da Artefice di 1° o 2° livello (1 Azione) in un'arma o focus arcano; chi lo impugna può lanciarlo con 1 Azione (usando bonus/CD dell'Artefice, senza Concentrazione propria salvo scelta) per 2 x Mod. Intelligenza volte." }
    ]},
    { livello: 12, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 13, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 1 slot di 4°", privilegi: [
        { titolo: "Slot Incantesimo", testo: "Sblocca il 4° livello di incantesimi (1 slot di 4° livello)." }
    ]},
    { livello: 14, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°", privilegi: [
        { titolo: "Maestro degli Oggetti Magici", testo: "Porta a 5 il limite di oggetti magici sintonizzati e ignora i requisiti di classe, razza, incantesimo e livello per sintonizzarli o usarli." },
        { titolo: "Infusioni Oggetti (14° Livello)", testo: "Porta a 10 le infusioni conosciute e a 5 gli oggetti infusi attivi contemporaneamente." }
    ]},
    { livello: 15, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°", privilegi: [
        { titolo: "Privilegio di Sottoclasse (15° Livello)", testo: "Alchimista — Maestro Chimico (resistenza acido/veleno, immunità Avvelenato, Guarigione e Ristorazione Maggiore 1/giorno senza slot). Artigliere — fino a 2 Cannoni Arcani attivi e Mezza Copertura entro 3 m. Mastro di Ferri — Difensore Perfezionato (+1d4 + Mod. INT danni forza su Deviare Attacco e potenziamento costrutto). Armaiolo — Armatura Perfezionata." }
    ]},
    { livello: 16, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 17, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 1 slot di 5°", privilegi: [
        { titolo: "Slot Incantesimo", testo: "Sblocca il 5° livello di incantesimi e porta a 3 quelli di 4°." }
    ]},
    { livello: 18, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 1 slot di 5°", privilegi: [
        { titolo: "Padrone degli Oggetti Magici", testo: "Porta a 6 il limite di oggetti magici sintonizzati contemporaneamente." },
        { titolo: "Infusioni Oggetti (18° Livello)", testo: "Porta a 12 le infusioni conosciute e a 6 gli oggetti infusi attivi contemporaneamente." }
    ]},
    { livello: 19, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 2 slot di 5°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento (e 2° slot di 5°)." }
    ]},
    { livello: 20, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 2 slot di 5°", privilegi: [
        { titolo: "Anima dell'Artificio", testo: "Ottiene +1 a tutti i Tiri Salvezza per ogni oggetto magico sintonizzato (fino a +6) e può usare la Reazione per porre fine a 1 infusione scendendo a 1 PF anziché a 0." }
    ]}
];

const progressioneBarbaroEsempio = [
    { livello: 1, nota: "Furia, Difesa Senza Armatura" },
    { livello: 2, nota: "Attacco Irruento, Pericolo Scampato" },
    { livello: 3, nota: "Cammino Primitivo (Sottoclasse: Berserker, Totem Guerriero, ecc.)" },
    { livello: 4, nota: "Incremento Caratteristica / Talento" },
    { livello: 5, nota: "Attacco Extra, Movimento Veloce" },
    { livello: 6, nota: "Privilegio di Sottoclasse (6° Livello)" },
    { livello: 7, nota: "Istinto Ferale" },
    { livello: 8, nota: "Incremento Caratteristica / Talento" },
    { livello: 9, nota: "Critico Brutale (1 dado extra)" },
    { livello: 10, nota: "Privilegio di Sottoclasse (10° Livello)" },
    { livello: 11, nota: "Irremovibile" },
    { livello: 12, nota: "Incremento Caratteristica / Talento" },
    { livello: 13, nota: "Critico Brutale (2 dadi extra)" },
    { livello: 14, nota: "Privilegio di Sottoclasse (14° Livello)" },
    { livello: 15, nota: "Furia Persistente" },
    { livello: 16, nota: "Incremento Caratteristica / Talento" },
    { livello: 17, nota: "Critico Brutale (3 dadi extra)" },
    { livello: 18, nota: "Potenza Vigorosa" },
    { livello: 19, nota: "Incremento Caratteristica / Talento" },
    { livello: 20, nota: "Campione Primordiale (+4 FOR e COS, max 24)" }
];

const zonaTrucchettiArteficeHtml = `
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc;">
        <b>Scaling al livello totale del personaggio:</b> 1d al Lv. 1, 2d al Lv. 5, 3d al Lv. 11, 4d al Lv. 17.
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.45;">
        <li><b>Fiamma Sacra:</b> 1d8 danni radianti (TS su Destrezza per negare; ignora copertura).</li>
        <li><b>Fiotto d'Acido:</b> 1d6 danni da acido su 1 creatura o su 2 creature entro 1,5 m l'una dall'altra (TS su Destrezza per negare).</li>
        <li><b>Dardo di Fuoco:</b> 1d10 danni da fuoco con tiro per colpire a distanza con incantesimo (può incendiare oggetti non indossati).</li>
        <li><b>Raggio di Gelo:</b> 1d8 danni da freddo con tiro per colpire a distanza con incantesimo + riduce la velocità del bersaglio di 3 m fino al tuo prossimo turno.</li>
        <li><b>Riparare:</b> Nessun danno; ripara una rottura o uno strappo in un oggetto (o ripara un costrutto/cannone alleato senza consumare slot incantesimo).</li>
        <li><b>Prestidigitazione:</b> Nessun danno; piccoli effetti sensoriali, accende/spegne piccole fiamme, pulisce/sporca oggetti fino a 30 cm, crea gingilli o marchi innocui.</li>
        <li><b>Mano Magica:</b> Nessun danno; mano spettrale a distanza per manipolare oggetti o aprire porte/contenitori.</li>
        <li><b>Guida:</b> Nessun danno (Concentrazione); aggiunge 1d4 a una prova di caratteristica di una creatura consenziente entro il turno successivo.</li>
    </ul>
`;

const zonaIncantesimiArteficeHtml = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">1° Livello</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Cura Ferite:</b> Cura 1d8 + Mod. Intelligenza PF; +1d8 PF per ogni livello di slot sopra il 1°.</li>
                <li><b>Dardo Incantato:</b> 3 dardi automatici a vista da 1d4 + 1 danni da forza ciascuno; +1 dardo per ogni livello di slot sopra il 1°.</li>
                <li><b>Unto:</b> Nessun danno diretto; crea area scivolosa (TS su Destrezza per non cadere proni) che, se incendiata, infligge 2d4 danni da fuoco a chi entra o termina il turno nell'area; nessun aumento di danni o area con slot superiori.</li>
                <li><b>Identificare / Allarme / Scudo della Fede / Ritirata Strategica / Cavalcatura:</b> Nessun danno; informazione magica, allarme, +2 CA (Scudo della Fede, Concentrazione), movimento rapido (Ritirata Strategica, Concentrazione) o cavalcatura; nessun aumento con slot superiori.</li>
                <li><b>Extra sottoclassi (1° liv.):</b> <i>Scudo</i> (Reazione se colpito: +5 CA fino all'inizio del tuo turno; non costa slot aggiuntivi oltre quello di lancio); <i>Onde d'Urto</i> (2d8 danni da forza/tuono in cono e spinta, TS Costituzione per dimezzare; +1d8 per livello di slot sopra il 1°); <i>Tuononda</i> (2d8 danni da tuono in mischia, TS Costituzione per dimezzare; +1d8 per livello sopra il 1°); <i>Eroismo</i> (Concentrazione: Mod. INT PF temporanei all'inizio di ogni turno e immunità alla paura); <i>Marchio del Cacciatore</i> (Concentrazione: +1d6 danni extra ai colpi sul bersaglio marchiato).</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">2° Livello</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Riscaldare il Metallo:</b> 2d8 danni da fuoco all'inizio del turno di chi tocca/indossa l'oggetto metallico riscaldato (Concentrazione; TS su Costituzione per reggere senza lasciarlo); +1d8 danni da fuoco per ogni livello di slot sopra il 2°.</li>
                <li><b>Frantumare:</b> 3d8 danni da tuono in area (TS su Costituzione per dimezzare); +1d8 danni da tuono per ogni livello di slot sopra il 2°.</li>
                <li><b>Raggio Rovente:</b> Fino a 3 raggi a distanza (ognuno con tiro per colpire con incantesimo) da 2d6 danni da fuoco ciascuno; +1 raggio per ogni livello di slot sopra il 2°.</li>
                <li><b>Ristorare Inferiore / Vedere Invisibilità / Invisibilità:</b> Nessun danno; rimuove condizioni/malattie minori o percezione/invisibilità; con Invisibilità (Concentrazione) puoi aggiungere +1 bersaglio per livello di slot sopra il 2°, nessun aumento di danni.</li>
                <li><b>Extra sottoclassi (2° liv.):</b> <i>Specchio Oscuro</i> (crea 3 duplicati illusori che assorbono colpi; dura 1 minuto senza concentrazione); <i>Marca del Castigo</i> (Concentrazione: attacco in mischia infligge +2d6 danni radianti extra e illumina/marchia il bersaglio).</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">3° Livello</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Palla di Fuoco:</b> 8d6 danni da fuoco in raggio di 6 m (TS su Destrezza per dimezzare); +1d6 danni da fuoco per ogni livello di slot sopra il 3°.</li>
                <li><b>Fulmine:</b> 8d6 danni da fulmine su linea 30 m x 1,5 m (TS su Destrezza per dimezzare); +1d6 danni da fulmine per ogni livello di slot sopra il 3°.</li>
                <li><b>Dissolvi Magie / Glifo di Interdizione / Respirare sott'Acqua / Volare:</b> Nessun danno diretto (salvo effetti caricati in Glifo di Interdizione); Dissolvi Magie aumenta solo il livello massimo degli incantesimi dissolvibili automaticamente senza prova; Volare richiede Concentrazione.</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">4° e 5° Livello</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>4° Livello — Scudo di Fuoco:</b> Nessun danno immediato; chi colpisce in mischia entro 1,5 m subisce 2d8 danni da fuoco o freddo e ottieni resistenza al tipo opposto; +1d8 danni per ogni livello di slot sopra il 4°.</li>
                <li><b>4° Livello — Fabbricare / Libertà di Movimento / Evoca Costrutto:</b> Nessun danno diretto; creazione oggetti non magici, libertà di movimento o evocazione costrutto (Concentrazione); con Evoca Costrutto scalano i parametri/attacchi del costrutto secondo l'incantesimo.</li>
                <li><b>5° Livello — Animare Oggetti:</b> Nessun danno diretto (Concentrazione); anima fino a 10 oggetti con attacchi propri (danni per taglia: Minuscoli 1d4+4, Piccoli 1d8+2, Medi 2d6+1, Grandi 2d12+0); +2 oggetti animati per livello di slot sopra il 5° (se accessibile tramite pergamene/oggetti o regole estese).</li>
                <li><b>5° Livello — Ristorazione Maggiore / Creazione / Cerchio di Teletrasporto / Conoscenza delle Leggende:</b> Nessun danno; cure/rimozioni avanzate, creazione temporanea, spostamento o informazioni; nessun aumento di danno.</li>
            </ul>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiArteficeHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px;">
        <b style="color: #ffcc00; font-size: 13px;">Lista Infusioni & Vantaggi (Come si creano, cosa richiedono e scaling)</b>
        <p style="margin: 4px 0 6px 0; font-size: 12px; color: #ccc;">
            <b>Cosa richiedono e come si creano:</b> Richiedono un oggetto <b>non magico</b> idoneo e strumenti da artigiano; <b>0 slot incantesimo</b> e nessun costo extra per infondere l'oggetto base. Si applicano a fine Riposo Lungo rispettando il limite di oggetti infusi attivi (2 al Lv. 2, 3 al Lv. 6, 4 al Lv. 10, 5 al Lv. 14, 6 al Lv. 18) e la sintonia dove indicata. Dal <b>Lv. 10</b> i bonus numerici passano da <b>+1 a +2</b> (e con <i>Esperto negli Oggetti Magici</i> tempi dimezzati e costi in oro a 1/4 per oggetti comuni/non comuni).
        </p>
        <ul style="margin: 0; padding-left: 18px; font-size: 12px; line-height: 1.45;">
            <li><b>Arma Potenziata:</b> Arma non magica; +1 a tiri per colpire e danni (+2 al Lv. 10), diventa magica.</li>
            <li><b>Difesa Potenziata:</b> Armatura o scudo non magico; +1 alla CA (+2 al Lv. 10).</li>
            <li><b>Focus Arcano Potenziato:</b> Verga, bastone o bacchetta (o focus dedicato); +1 ai tiri per colpire con incantesimi (+2 al Lv. 10) e ignora la mezza copertura.</li>
            <li><b>Repulsore di Scudo:</b> Scudo non magico (richiede sintonia); +1 alla CA (+2 al Lv. 10) e 4 cariche (recupera 1d4 all'alba): con Reazione quando colpito in mischia puoi spingere l'attaccante fino a 4,5 m (1 carica) o spendere 1 carica per infliggere 2d6 danni da forza.</li>
            <li><b>Stivali del Sentiero (Infusione extra, richiede sintonia):</b> Stivali non magici; aumentano la velocità di camminata di 3 m (o 4,5 m dal Lv. 10) e permettono di teletrasportarti fino a 4,5 m in uno spazio visibile non occupato come Azione Bonus (1 volta per Riposo Lungo; 2 volte dal Lv. 10).</li>
            <li><b>Manto di Protezione (Infusione extra, richiede sintonia):</b> Mantello o cappa non magica; concede +1 alla CA e +1 a tutti i Tiri Salvezza (salgono a +2 CA e +2 ai TS al Lv. 10).</li>
            <li><b>Riproduzione di Oggetto Magico (Infusione extra):</b> Oggetto comune/non comune non consumabile (es. Borsa Conservante o Occhiali da Vista Notturna); crea una replica magica funzionante finché l'infusione è attiva (non richiede slot incantesimo).</li>
        </ul>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #7bed9f;">1. Alchimista</h5>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Strumenti:</b> Strumenti da alchimista (o Strumento Giusto per il Lavoro).</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Incantesimi (Lv. 3):</b> Cura Ferite, Ristorare Inferiore (e tematici a salire come Ristorazione Maggiore).</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Elisir Sperimentali:</b> 1 gratis a fine Riposo Lungo (extra spendendo 1 slot). Durano fino al prossimo Riposo Lungo; uso con 1 Azione (effetto 1 min salvo indicato): 1) Guarigione 2d4 + Mod. INT PF; 2) Rapidità +3 m velocità; 3) Resilienza +1 CA; 4) Audacia +1d4 tiri per colpire/TS; 5) Volo 3 m; 6) Trasformazione 2d6 + Mod. INT PF temp. (1 ora).</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 5 — Alchimia Magistrale:</b> Con strumenti da alchimista come focus, aggiungi il Mod. Intelligenza a un tiro per i danni (fuoco, acido o veleno) o a un tiro di cura di un incantesimo da Artefice.</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 9 — Elisir Rinvigorenti:</b> Quando bevi o somministri un elisir, il bersaglio riceve anche 2d6 + Mod. Intelligenza PF temporanei; ottieni incantesimi sempre preparati di 3° livello tematici (es. Ristorazione Maggiore e Parola di Guarigione di Massa).</p>
            <p style="margin: 0; font-size: 12px;"><b>Lv. 15 — Maestro Chimico:</b> Ottieni resistenza ai danni da acido e veleno, immunità alla condizione Avvelenato, e puoi lanciare Guarigione e Ristorazione Maggiore 1 volta al giorno ciascuno senza spendere slot incantesimo.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff9900;">2. Artigliere</h5>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Strumenti:</b> Strumenti da falegname o da fabbro.</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Incantesimi (Lv. 3):</b> Onde d'Urto / Scudo e Raggio Rovente / Frantumare.</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Cannone Arcano:</b> 1 Azione per schierare (1 attivo al Lv. 3, 1 gratis a Riposo Lungo, poi 1 slot; dura 1 ora; CA 18, PF = 5 x liv. Artefice). Azione Bonus per attivare: Lanciafiamme (cono/linea 4,5 m, TS Destrezza, 2d8 fuoco), Balista (attacco incantesimo entro 36 m, 2d8 forza + spinta 1,5 m), Protettore (1d8 + Mod. INT PF temp. entro 3 m).</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 5 — Focus d'Attacco Arcano:</b> Usando strumenti da falegname o fabbro come focus, aggiungi +1d8 ai danni di un incantesimo da Artefice lanciato.</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 9 — Cannone Esplosivo:</b> Gli attacchi del Cannone Arcano infliggono +1d8 danni aggiuntivi; con 1 Azione puoi far detonare il cannone per infliggere 3d8 danni da forza in un raggio di 6 m (TS Destrezza per dimezzare).</p>
            <p style="margin: 0; font-size: 12px;"><b>Lv. 15 — Fortezza / Fuoco di Copertura Perfezionato:</b> Puoi avere fino a 2 Cannoni Arcani attivi contemporaneamente, e le creature entro 3 m dai tuoi cannoni ottengono Mezza Copertura (+2 CA e TS Destrezza).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #66ccff;">3. Mastro di Ferri</h5>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Strumenti:</b> Strumenti da fabbro.</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Incantesimi (Lv. 3):</b> Scudo, Marchio del Cacciatore / Eroismo e Marca del Castigo / Riscaldare il Metallo.</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Difensore d'Acciaio:</b> Costrutto Taglia Media (CA 15, PF = 2 + Mod. INT + 5 x liv. Artefice, vel. 12 m). Azione Bonus per muovere e attaccare (1d8 + Mod. INT forza); Reazione Deviare Attacco entro 1,5 m. Usa Mod. INT per colpire e danni con armi magiche.</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 5 — Attacco Extra:</b> Puoi attaccare due volte, anziché una, quando effettui l'azione di Attacco nel tuo turno.</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 9 — Colpo Arcano:</b> Quando colpisci con un'arma o con il Difensore d'Acciaio, puoi aggiungere +2d6 danni da forza extra oppure curare una creatura entro 9 m di 2d6 + Mod. Intelligenza PF (usi pari a Mod. INT per Riposo Lungo).</p>
            <p style="margin: 0; font-size: 12px;"><b>Lv. 15 — Difensore Perfezionato:</b> Quando il Difensore usa Deviare Attacco, infligge anche 1d4 + Mod. Intelligenza danni da forza all'attaccante, e ottiene potenziamenti costrutto a CA, PF e danni.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ffcc00;">4. Armaiolo</h5>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Strumenti:</b> Strumenti da fabbro.</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Incantesimi (Lv. 3):</b> Dardo Incantato / Tuononda e Specchio Oscuro / Frantumare.</p>
            <p style="margin: 0 0 5px 0; font-size: 12px;"><b>Armatura Arcana:</b> Focus Arcano, niente requisiti di Forza e vestizione/svestizione rapida. <i>Guardiano:</i> Guanto Fulminante (1d8 + Mod. INT fulmine + svantaggio vs altri) e Campo Protettivo (PF temp. = liv. Artefice). <i>Infiltratore:</i> Lanciatore di Fulmini (27/90 m, 1d6 + Mod. INT fulmine, +1d6 con vantaggio) e +1,5 m vel. + vantaggio Furtività.</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 5 — Attacco Extra:</b> Puoi attaccare due volte, anziché una, quando effettui l'azione di Attacco nel tuo turno.</p>
            <p style="margin: 0 0 4px 0; font-size: 12px;"><b>Lv. 9 — Modifiche dell'Armatura:</b> L'Armatura Arcana può ospitare infusioni aggiuntive su parti separate (stivali, guanti, corazza, elmo) e migliora le capacità del modello attivo.</p>
            <p style="margin: 0; font-size: 12px;"><b>Lv. 15 — Armatura Perfezionata:</b> Il Guanto Fulminante può attirare a sé una creatura Grande o inferiore entro 9 m con effetto magnetico; il Lanciatore di Fulmini espone/marca il bersaglio dando vantaggio agli attacchi successivi contro di lui.</p>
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

    const progressioneArteficeHtml = progressioneArteficeCompleta.map(step => `
        <div class="blocco-livello-artefice" style="background: #252525; border: 1px solid #444; border-left: 4px solid #ffcc00; border-radius: 6px; padding: 10px 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                <strong style="color: #ffcc00; font-size: 14px;">Livello ${step.livello}</strong>
                <span style="font-size: 11px; background: #383838; color: #7bed9f; padding: 2px 7px; border-radius: 4px;">Slot: ${step.slot}</span>
            </div>
            ${step.privilegi.map(p => `
                <div style="font-size: 12px; line-height: 1.4; margin-top: 4px;">
                    <b style="color: #66ccff;">${p.titolo}:</b> <span>${p.testo}</span>
                </div>
            `).join('')}
        </div>
    `).join('');

    const progressioneBarbaroHtml = progressioneBarbaroEsempio.map(step => `
        <div style="background: #252525; border: 1px solid #3d3d3d; border-radius: 5px; padding: 8px 10px; font-size: 12px;">
            <strong style="color: #ff7675;">Lv. ${step.livello}:</strong> <span>${step.nota}</span>
        </div>
    `).join('');

    const contenutoHTML = `
        <div style="border: 2px solid #555; border-radius: 8px; padding: 14px; margin-bottom: 18px; background: #1d1d1d;">
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-bottom: 12px;">
                <div style="flex: 1; min-width: 190px;">
                    <label style="display: block; margin-bottom: 4px; color: #4da6ff; font-weight: bold; font-size: 13px;">Barra di ricerca (Classe):</label>
                    <input type="text" id="ricerca-classe" placeholder="Es. Artefice, Barbaro..." style="width: 100%; padding: 8px; font-size: 13.5px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
                </div>
                <div style="text-align: center; padding: 0 8px;">
                    <span style="font-size: 16px; font-weight: bold; color: #ffcc00; letter-spacing: 0.5px;">ABILITÀ</span>
                </div>
                <div style="flex: 1; min-width: 190px;">
                    <label style="display: block; margin-bottom: 4px; color: #4da6ff; font-weight: bold; font-size: 13px;">Barra di ricerca (Razza):</label>
                    <input type="text" id="ricerca-razza" placeholder="Es. Dragonide Bianco, Elfo..." style="width: 100%; padding: 8px; font-size: 13.5px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
                </div>
            </div>

            <div id="barra-tag-abilita" style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
                <span style="font-size: 12px; color: #bbb; margin-right: 4px;"><b>Tag:</b></span>
                <button type="button" class="btn-tag-filtro" data-tag="" style="background: #4da6ff; color: #111; border: none; border-radius: 12px; padding: 3px 10px; font-size: 12px; font-weight: bold; cursor: pointer;">Tutti</button>
                ${tuttiITag.map(tag => `
                    <button type="button" class="btn-tag-filtro" data-tag="${tag.toLowerCase()}" style="background: #333; color: #eee; border: 1px solid #555; border-radius: 12px; padding: 3px 10px; font-size: 12px; cursor: pointer;">#${tag}</button>
                `).join('')}
            </div>
        </div>

        <!-- RIQUADRO CLASSE: ARTEFICE -->
        <section id="sezione-artefice-principale" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #ffcc00; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ffcc00; background: #292412; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ffcc00; font-size: 15px;">classe: Artefice</span>
            </div>

            <!-- 1. TRUcchetti -->
            <div style="border: 2px solid #7bed9f; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #7bed9f; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #7bed9f; font-size: 13px;">
                    trucchetti
                </div>
                <div id="zona-trucchetti-artefice">
                    ${zonaTrucchettiArteficeHtml}
                </div>
            </div>

            <!-- 2. INCANTESIMI -->
            <div style="border: 2px solid #66ccff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #66ccff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #66ccff; font-size: 13px;">
                    incantesimi
                </div>
                <div id="zona-incantesimi-artefice">
                    ${zonaIncantesimiArteficeHtml}
                </div>
            </div>

            <!-- 3. PROGRESSIONE LIVELLI -->
            <div style="border: 2px solid #ffcc00; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ffcc00; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ffcc00; font-size: 13px;">
                    progressione livelli
                </div>
                <div id="zona-livelli-artefice" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${progressioneArteficeHtml}
                </div>
            </div>

            <!-- 4. SOTTOCLASSI E VANTAGGI -->
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">
                    sottoclassi e vanatggi
                </div>
                <div id="zona-sottoclassi-artefice">
                    ${zonaSottoclassiEVantaggiArteficeHtml}
                </div>
            </div>
        </section>

        <!-- RIQUADRO CLASSE DI ESEMPIO: BARBARO -->
        <section id="sezione-barbaro-esempio" style="margin-bottom: 22px; background: #1e1e1e; border: 2px solid #666; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ff7675; background: #2a1919; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ff7675; font-size: 15px;">classe: (esempio) Barbaro</span>
            </div>

            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">
                    trucchetti
                </div>
                <div id="zona-trucchetti-barbaro" style="font-size: 12px; color: #aaa;">Nessun trucchetto (classe non incantatrice base).</div>
            </div>

            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">
                    incantesimi
                </div>
                <div id="zona-incantesimi-barbaro" style="font-size: 12px; color: #aaa;">Nessun incantesimo (classe non incantatrice base).</div>
            </div>

            <div style="border: 1.5px solid #ff7675; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #ff7675; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ff7675; font-size: 12.5px;">
                    progressione livelli
                </div>
                <div id="zona-livelli-barbaro" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px;">
                    ${progressioneBarbaroHtml}
                </div>
            </div>

            <div style="border: 1.5px solid #ff9900; border-radius: 6px; padding: 10px 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #ff9900; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ff9900; font-size: 12.5px;">
                    sottoclassi e vanatggi
                </div>
                <div id="zona-sottoclassi-barbaro" style="font-size: 12px; line-height: 1.4;">
                    <b>Cammino Primitivo (Lv. 3):</b> Scegli una sottoclasse (es. Berserker o Totem Guerriero) che plasma la natura della tua furia; privilegi di sottoclasse a salire e vantaggi legati a Furia, Difesa Senza Armatura, Pericolo Scampato, Istinto Ferale e Campione Primordiale.
                </div>
            </div>
        </section>

        <h3 style="margin: 0 0 10px 0; color: #4da6ff; font-size: 16px;">Elenco Abilità Filtrabili (Classe, Razza e Tag)</h3>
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
    const sezioneArtefice = document.getElementById('sezione-artefice-principale');
    const sezioneBarbaro = document.getElementById('sezione-barbaro-esempio');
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

        if (sezioneArtefice) {
            const mostraArtefice = (testoClasse === "" && testoRazza === "") || testoClasse.includes("artefice");
            sezioneArtefice.style.display = mostraArtefice ? "block" : "none";
        }

        if (sezioneBarbaro) {
            const mostraBarbaro = (testoClasse === "" && testoRazza === "") || testoClasse.includes("barbaro");
            sezioneBarbaro.style.display = mostraBarbaro ? "block" : "none";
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
