// abilities.js - Gestisce la schermata delle abilità con struttura a zone per classe, tag e filtri Classe/Razza

const databaseAbilita = [
    // --- BARDO ---
    { nome: "Ispirazione Bardica", tipo: "Bardo", categoria: "classe", livello: 1, tag: ["Carisma", "Azione Bonus", "Supporto", "Lv. 1"], descrizione: "Azione Bonus: 1 creatura entro 18 m che può sentirti (non te stesso) ottiene 1 dado d'ispirazione (1d6 Lv.1, 1d8 Lv.5, 1d10 Lv.10, 1d12 Lv.15) per 10 min da aggiungere a 1 prova, tiro per colpire o TS dopo il d20. Usi = Mod. CAR (min. 1) per Riposo Lungo (anche Breve dal Lv.5; +1 all'iniziativa se a 0 al Lv.20)." },
    { nome: "Incantesimi da Bardo", tipo: "Bardo", categoria: "classe", livello: 1, tag: ["Incantesimi", "Carisma", "Rituale", "Lv. 1"], descrizione: "Carisma (CD = 8 + Comp. + Mod. CAR; attacco = Comp. + Mod. CAR). 2 trucchetti (3 al Lv.4, 4 al Lv.10; danni 1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17) e 4 incantesimi di 1° liv. (fino a 22 al Lv.20); lancia come Rituale (+10 min, 0 slot) incantesimi conosciuti con tag Rituale. Richiede componenti V/S/M e strumento musicale o focus arcano." },
    { nome: "Tuttofare", tipo: "Bardo", categoria: "classe", livello: 2, tag: ["Prove", "Competenza", "Lv. 2"], descrizione: "Aggiungi metà del Bonus di Competenza (arrotondata per difetto) a prove di caratteristica senza già Bonus di Competenza (inclusa Iniziativa)." },
    { nome: "Canto di Riposo", tipo: "Bardo", categoria: "classe", livello: 2, tag: ["Riposo Breve", "Cura", "Lv. 2"], descrizione: "A Riposo Breve, tu e alleati che sentono recuperate +1d6 PF extra spendendo Dadi Vita (1 volta/creatura per Riposo Breve, 0 slot). Scala: +1d8 Lv.9, +1d10 Lv.13, +1d12 Lv.17." },
    { nome: "Collegio Bardico (Sottoclasse)", tipo: "Bardo", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Lv. 3"], descrizione: "Scegli 1 dei 5 Collegi Bardici al Lv.3 (privilegi ai Lv.3, 6 e 14)." },
    { nome: "Competenza (Expertise)", tipo: "Bardo", categoria: "classe", livello: 3, tag: ["Competenza", "Abilità", "Lv. 3-10"], descrizione: "Raddoppi il Bonus di Competenza su 2 abilità competenti (o 1 abilità + strumenti da ladro) al Lv.3, e su altre 2 al Lv.10." },
    { nome: "Incremento Caratteristica / Talento (Bardo)", tipo: "Bardo", categoria: "classe", livello: 4, tag: ["ASI", "Talento", "Lv. 4-19"], descrizione: "Ai Lv. 4, 8, 12, 16 e 19: +2 a una caratteristica, +1 a due caratteristiche, oppure 1 Talento (max 20)." },
    { nome: "Ispirazione Fontana", tipo: "Bardo", categoria: "classe", livello: 5, tag: ["Ispirazione", "Riposo Breve", "Lv. 5"], descrizione: "Recuperi tutti gli usi spesi di Ispirazione Bardica sia con Riposo Breve che con Riposo Lungo (dado a 1d8)." },
    { nome: "Controastuzia", tipo: "Bardo", categoria: "classe", livello: 6, tag: ["Azione", "Tiri Salvezza", "Lv. 6"], descrizione: "1 Azione fino a fine prossimo turno (termina se Incapacitato/Muto): tu e alleati entro 9 m che sentono avete Vantaggio ai TS contro Spaventato e Affascinato." },
    { nome: "Segreti Magici", tipo: "Bardo", categoria: "classe", livello: 10, tag: ["Incantesimi", "Segreti Magici", "Lv. 10-17"], descrizione: "Impara 2 incantesimi da qualsiasi classe al Lv.10, 2 al Lv.14 e 2 al Lv.17 (lancabili con i tuoi slot e Carisma)." },
    { nome: "Ispirazione Inesauribile", tipo: "Bardo", categoria: "classe", livello: 20, tag: ["Ispirazione", "Iniziativa", "Lv. 20"], descrizione: "Se tiri Iniziativa senza usi di Ispirazione Bardica rimasti, recuperi subito 1 uso." },

    // --- BARBARO ---
    { nome: "Ira (Rage)", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["Ira", "Forza", "Difesa", "Lv. 1"], descrizione: "Azione Bonus: vantaggio prove/TS Forza, +2 danni mischia Forza (+3 Lv.9, +4 Lv.16), resistenza contundenti/perforanti/taglienti. Dura 1 min (10 round); termina se non attacchi o subisci danni dal turno prima (salvo Lv.15). Usi: 2 Lv.1, 3 Lv.3, 4 Lv.6, 5 Lv.12, 6 Lv.17, infiniti Lv.20." },
    { nome: "Difesa Senza Armatura", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["CA", "Difesa", "Lv. 1"], descrizione: "CA = 10 + Mod. Destrezza + Mod. Costituzione (scudo consentito; nessuna armatura)." },
    { nome: "Competenza nelle Abilità", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["Competenza", "Abilità", "Lv. 1"], descrizione: "Scegli 2 abilità di classe e aggiungi Bonus di Competenza (+2 al Lv.1 fino a +6 al Lv.17)." },
    { nome: "Attacco Irruento", tipo: "Barbaro", categoria: "classe", livello: 2, tag: ["Attacco", "Forza", "Lv. 2"], descrizione: "Prima del 1° attacco (0 costo): vantaggio attacchi mischia Forza nel turno; nemici hanno vantaggio contro di te fino al tuo prossimo turno." },
    { nome: "Percezione del Pericolo", tipo: "Barbaro", categoria: "classe", livello: 2, tag: ["Tiri Salvezza", "Destrezza", "Lv. 2"], descrizione: "Vantaggio TS Destrezza contro effetti visibili (trappole, soffii, incantesimi). Non attivo se Accecato, Assordato o Incapacitato." },
    { nome: "Scelta del Cammino Primordiale", tipo: "Barbaro", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Lv. 3"], descrizione: "Scegli 1 dei 9 Cammini Primordiali al Lv.3 (privilegi ai Lv.3, 6, 10 e 14)." },
    { nome: "Conoscenza Primordiale (Opzione Tasha)", tipo: "Barbaro", categoria: "classe", livello: 3, tag: ["Abilità", "Forza", "Lv. 3"], descrizione: "1 abilità extra; in Ira puoi usare Mod. Forza su Atletica, Intimidire, Percezione, Sopravvivenza o Addestrare Animali." },
    { nome: "Incremento Caratteristica / Talento (Barbaro)", tipo: "Barbaro", categoria: "classe", livello: 4, tag: ["ASI", "Talento", "Lv. 4-19"], descrizione: "Ai Lv. 4, 8, 12, 16 e 19: +2 a una caratteristica, +1 a due caratteristiche, oppure 1 Talento." },
    { nome: "Attacco Extra", tipo: "Barbaro", categoria: "classe", livello: 5, tag: ["Attacco", "Azione", "Lv. 5"], descrizione: "Con l'azione di Attacco effettui 2 attacchi anziché 1." },
    { nome: "Movimento Veloce", tipo: "Barbaro", categoria: "classe", livello: 5, tag: ["Velocità", "Mobilità", "Lv. 5"], descrizione: "Velocità +3 m (non funziona in armatura pesante)." },
    { nome: "Istinto Ferino & Balzo Istintivo", tipo: "Barbaro", categoria: "classe", livello: 7, tag: ["Iniziativa", "Mobilità", "Lv. 7"], descrizione: "Vantaggio Iniziativa; agisci se Sorpreso entrando in Ira come 1a azione. Balzo Istintivo (Tasha): entrando in Ira ti muovi fino a metà velocità." },
    { nome: "Critico Brutale", tipo: "Barbaro", categoria: "classe", livello: 9, tag: ["Critico", "Danni", "Lv. 9-17"], descrizione: "Su Colpo Critico in mischia aggiungi +1 dado base arma al Lv.9, +2 al Lv.13, +3 al Lv.17." },
    { nome: "Ira Persistente", tipo: "Barbaro", categoria: "classe", livello: 15, tag: ["Ira", "Durata", "Lv. 15"], descrizione: "L'Ira dura tutti i 10 round senza bisogno di attaccare o subire danni (termina solo a 0 PF/svenuto o volontariamente)." },
    { nome: "Potenza Indomabile", tipo: "Barbaro", categoria: "classe", livello: 18, tag: ["Forza", "Prove", "Lv. 18"], descrizione: "Se il totale di una prova di Forza è inferiore al tuo punteggio di Forza, usi il punteggio di Forza." },
    { nome: "Campione Primordiale", tipo: "Barbaro", categoria: "classe", livello: 20, tag: ["Forza", "Costituzione", "Lv. 20"], descrizione: "FOR e COS +4 (max 24, +2 mod., +2 colpire/danni mischia FOR, +2 CA senza armatura, +40 PF max) e Ire infinite." },

    // --- ARTEFICE ---
    { nome: "Magia degli Strumenti", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Intelligenza", "Strumenti", "Lv. 1"], descrizione: "1 Azione e strumenti competenti (0 costi): incanta oggetti minuscoli non magici (max Mod. INT, min. 1; durata 8 ore) per luce, suoni, odori o messaggi." },
    { nome: "Incantesimi da Artefice", tipo: "Artefice", categoria: "classe", livello: 1, tag: ["Incantesimi", "Rituale", "Lv. 1"], descrizione: "Intelligenza (CD = 8 + Comp. + Mod. INT). 2 trucchetti (3 Lv.10), prepara incantesimi giornalieri e lancia Rituali. Slot Lv.1: 2 slot di 1°." },
    { nome: "Infusioni Oggetti", tipo: "Artefice", categoria: "classe", livello: 2, tag: ["Infusioni", "Oggetti", "Lv. 2-18"], descrizione: "Oggetto non magico + strumenti (0 slot, a fine Riposo Lungo). Conosciute/Attive: 4/2 Lv.2 (+1), 6/3 Lv.6, 8/4 Lv.10 (+2), 10/5 Lv.14, 12/6 Lv.18." },
    { nome: "Specializzazione da Artefice", tipo: "Artefice", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Lv. 3"], descrizione: "Scegli Alchimista, Artigliere, Mastro di Ferri o Armaiolo (privilegi ai Lv.3, 5, 9 e 15)." },
    { nome: "Maestria negli Strumenti", tipo: "Artefice", categoria: "classe", livello: 6, tag: ["Competenza", "Strumenti", "Lv. 6"], descrizione: "Raddoppi il bonus di competenza con strumenti in cui sei competente." },
    { nome: "Genio del Flash", tipo: "Artefice", categoria: "classe", livello: 7, tag: ["Reazione", "Intelligenza", "Lv. 7"], descrizione: "Reazione: +Mod. INT a una prova o TS tuo o di una creatura entro 9 m (usi = Mod. INT per Riposo Lungo)." },
    { nome: "Esperto / Maestro / Padrone Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 10, tag: ["Sintonia", "Oggetti", "Lv. 10-18"], descrizione: "Sintonia max: 4 al Lv.10 (tempi/2 e costi/4 comuni/non comuni), 5 al Lv.14 (ignora requisiti), 6 al Lv.18." },
    { nome: "Oggetto Infonde-Incantesimi", tipo: "Artefice", categoria: "classe", livello: 11, tag: ["Incantesimi", "Oggetti", "Lv. 11"], descrizione: "A fine Riposo Lungo immette 1 incantesimo Artefice di 1° o 2° liv. (1 Azione) in un'arma/focus (2 x Mod. INT usi)." },
    { nome: "Anima dell'Artificio", tipo: "Artefice", categoria: "classe", livello: 20, tag: ["Tiri Salvezza", "Reazione", "Lv. 20"], descrizione: "+1 a tutti i TS per ogni oggetto sintonizzato (fino a +6) e Reazione per terminare 1 infusione scendendo a 1 PF anziché 0." },

    // --- ALTRE CLASSI E RAZZE ---
    { nome: "Imposizione delle Mani", tipo: "Paladino", categoria: "classe", livello: 1, tag: ["Cura", "Riserva", "Lv. 1"], descrizione: "Riserva di potere curativo che guarisce ferite o rimuove malattie." },
    { nome: "Attacco Furtivo", tipo: "Ladro", categoria: "classe", livello: 1, tag: ["Danni", "Furtività", "Lv. 1"], descrizione: "Infliggi danni extra quando colpisci un nemico distratto o hai vantaggio." },
    { nome: "Palla di Fuoco", tipo: "Mago", categoria: "classe", livello: 5, tag: ["Fuoco", "Area", "Lv. 5"], descrizione: "Lancia una sfera infuocata che esplode nell'area bersaglio." },
    { nome: "Scurovisione", tipo: "Elfo", categoria: "razza", livello: 1, tag: ["Vista", "Oscurità", "Razza"], descrizione: "Puoi vedere nell'oscurità fioca come se fosse luce viva." },
    { nome: "Resistenza Nanica", tipo: "Nano", categoria: "razza", livello: 1, tag: ["Veleno", "Resistenza", "Razza"], descrizione: "Vantaggio ai tiri salvezza contro il veleno e resistenza ai danni da veleno." },
    { nome: "Soffio di Ghiaccio", tipo: "Dragonide Bianco", categoria: "razza", livello: 1, tag: ["Freddo", "Cono", "Razza"], descrizione: "Emetti un soffio congelante in un cono che infligge danni da freddo." }
];

const progressioneBardoCompleta = [
    { livello: 1, slot: "1°: 2 | Trucchetti: 2 | Inc.: 4", privilegi: [
        { titolo: "Ispirazione Bardica (1d6)", testo: "Azione Bonus, 1 creatura entro 18 m che può sentirti (non te stesso). Dura 10 min: aggiunge 1d6 a 1 prova di caratteristica, tiro per colpire o TS dopo aver visto il d20 (prima dell'esito). Usi = Mod. Carisma (min. 1), ricarica a Riposo Lungo." },
        { titolo: "Incantesimi da Bardo", testo: "Usa Carisma. Conosci 2 trucchetti e 4 incantesimi di 1° liv. Puoi lanciare come Rituale (+10 min, 0 slot) incantesimi conosciuti con tag Rituale." }
    ]},
    { livello: 2, slot: "1°: 3 | Trucchetti: 2 | Inc.: 5", privilegi: [
        { titolo: "Tuttofare", testo: "Aggiungi metà del Bonus di Competenza (arrotondata per difetto) a prove di caratteristica senza già Bonus di Competenza (include Iniziativa e abilità/strumenti non competenti)." },
        { titolo: "Canto di Riposo (+1d6)", testo: "Durante un Riposo Breve, tu e gli alleati che possono sentirti recuperate +1d6 PF extra spendendo Dadi Vita (1 volta/creatura per Riposo Breve, 0 slot)." }
    ]},
    { livello: 3, slot: "1°: 4, 2°: 2 | Trucchetti: 2 | Inc.: 6", privilegi: [
        { titolo: "Collegio Bardico (Sottoclasse)", testo: "Scegli 1 dei 5 Collegi e ottieni i privilegi di 3° livello (poi migliora ai Lv. 6 e 14)." },
        { titolo: "Competenza (Expertise)", testo: "Raddoppi il Bonus di Competenza su 2 abilità già competenti (o 1 abilità + strumenti da ladro se competente)." }
    ]},
    { livello: 4, slot: "1°: 4, 2°: 3 | Trucchetti: 3 | Inc.: 7", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (limite naturale 20)." },
        { titolo: "Trucchetti e Incantesimi Conosciuti", testo: "Sale a 3 trucchetti e 7 incantesimi conosciuti." }
    ]},
    { livello: 5, slot: "1°: 4, 2°: 3, 3°: 2 | Trucchetti: 3 | Inc.: 8", privilegi: [
        { titolo: "Miglioramento Ispirazione Bardica (1d8)", testo: "Il dado d'ispirazione sale a 1d8." },
        { titolo: "Ispirazione Fontana", testo: "Recuperi tutti gli usi spesi di Ispirazione Bardica al termine sia di un Riposo Breve sia di un Riposo Lungo." }
    ]},
    { livello: 6, slot: "1°: 4, 2°: 3, 3°: 3 | Trucchetti: 3 | Inc.: 9", privilegi: [
        { titolo: "Controastuzia", testo: "Con 1 Azione avvii una prestazione fino alla fine del tuo prossimo turno (termina se Incapacitato o Muto): tu e alleati entro 9 m che possono sentirti avete Vantaggio ai TS contro Spaventato e Affascinato." },
        { titolo: "Privilegio di Collegio Bardico (6° Livello)", testo: "Sblocchi la capacità di 6° livello della tua sottoclasse." }
    ]},
    { livello: 7, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 1 | Trucchetti: 3 | Inc.: 10", privilegi: [
        { titolo: "Incantesimi e Slot di 4° Livello", testo: "Sale a 10 incantesimi conosciuti e sblocca 1 slot di 4° livello." }
    ]},
    { livello: 8, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 2 | Trucchetti: 3 | Inc.: 11", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento." },
        { titolo: "Incantesimi e Slot di 4° Livello", testo: "Sale a 11 incantesimi conosciuti e porta a 2 gli slot di 4° livello." }
    ]},
    { livello: 9, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 1 | Trucchetti: 3 | Inc.: 12", privilegi: [
        { titolo: "Canto di Riposo Migliorato (+1d8)", testo: "Il dado extra del Canto di Riposo sale a +1d8." },
        { titolo: "Incantesimi e Slot di 5° Livello", testo: "Sale a 12 incantesimi conosciuti e sblocca 1 slot di 5° livello." }
    ]},
    { livello: 10, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2 | Trucchetti: 4 | Inc.: 14", privilegi: [
        { titolo: "Segreti Magici (Lv. 10)", testo: "Scegli 2 incantesimi da qualsiasi lista di classe (livello lancabile con i tuoi slot); contano come incantesimi da Bardo." },
        { titolo: "Miglioramento Ispirazione Bardica (1d10) & Competenza Avanzata", testo: "Dado d'ispirazione a 1d10; raddoppi il Bonus di Competenza su altre 2 abilità o strumenti competenti. Sale a 4 trucchetti e 14 incantesimi." }
    ]},
    { livello: 11, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2, 6°: 1 | Trucchetti: 4 | Inc.: 15", privilegi: [
        { titolo: "Incantesimi e Slot di 6° Livello", testo: "Sale a 15 incantesimi conosciuti e sblocca 1 slot di 6° livello." }
    ]},
    { livello: 12, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2, 6°: 1 | Trucchetti: 4 | Inc.: 15", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento." }
    ]},
    { livello: 13, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2, 6°: 1, 7°: 1 | Trucchetti: 4 | Inc.: 16", privilegi: [
        { titolo: "Canto di Riposo Migliorato (+1d10)", testo: "Il dado extra del Canto di Riposo sale a +1d10." },
        { titolo: "Incantesimi e Slot di 7° Livello", testo: "Sale a 16 incantesimi conosciuti e sblocca 1 slot di 7° livello." }
    ]},
    { livello: 14, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2, 6°: 1, 7°: 1 | Trucchetti: 4 | Inc.: 18", privilegi: [
        { titolo: "Segreti Magici (Lv. 14)", testo: "Scegli altri 2 incantesimi da qualsiasi classe (livello lancabile con i tuoi slot); contano come incantesimi da Bardo." },
        { titolo: "Privilegio di Collegio Bardico (14° Livello)", testo: "Ottieni la capacità suprema di 14° livello del tuo Collegio. Sale a 18 incantesimi conosciuti." }
    ]},
    { livello: 15, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2, 6°: 1, 7°: 1, 8°: 1 | Trucchetti: 4 | Inc.: 19", privilegi: [
        { titolo: "Miglioramento Ispirazione Bardica (1d12)", testo: "Il dado d'ispirazione sale a 1d12." },
        { titolo: "Incantesimi e Slot di 8° Livello", testo: "Sale a 19 incantesimi conosciuti e sblocca 1 slot di 8° livello." }
    ]},
    { livello: 16, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2, 6°: 1, 7°: 1, 8°: 1 | Trucchetti: 4 | Inc.: 19", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento." }
    ]},
    { livello: 17, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 2, 6°: 1, 7°: 1, 8°: 1, 9°: 1 | Trucchetti: 4 | Inc.: 22", privilegi: [
        { titolo: "Canto di Riposo Supremo (+1d12) & Segreti Magici (Lv. 17)", testo: "Dado Canto di Riposo a +1d12; scegli altri 2 incantesimi da qualsiasi classe (inclusi incantesimi di 9° livello). Sblocca 1 slot di 9° livello e porta a 22 gli incantesimi conosciuti." }
    ]},
    { livello: 18, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 3, 6°: 1, 7°: 1, 8°: 1, 9°: 1 | Trucchetti: 4 | Inc.: 22", privilegi: [
        { titolo: "Slot di 5° Livello Aumentati", testo: "Gli slot di 5° livello salgono da 2 a 3 (nessun nuovo privilegio di classe base al Lv. 18)." }
    ]},
    { livello: 19, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 3, 6°: 2, 7°: 1, 8°: 1, 9°: 1 | Trucchetti: 4 | Inc.: 22", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento." },
        { titolo: "Slot di 6° Livello Aumentati", testo: "Gli slot di 6° livello salgono da 1 a 2." }
    ]},
    { livello: 20, slot: "1°: 4, 2°: 3, 3°: 3, 4°: 3, 5°: 3, 6°: 2, 7°: 2, 8°: 1, 9°: 1 | Trucchetti: 4 | Inc.: 22", privilegi: [
        { titolo: "Ispirazione Inesauribile", testo: "Quando tiri per l'Iniziativa e non ti restano usi di Ispirazione Bardica, recuperi subito 1 uso (0 slot/riposi). Slot di 7° livello portati a 2." }
    ]}
];

const progressioneArteficeCompleta = [
    { livello: 1, slot: "2 slot di 1°", privilegi: [
        { titolo: "Magia degli Strumenti", testo: "1 Azione e strumenti competenti (0 costi): incanta oggetti minuscoli non magici (max Mod. INT, min. 1; durata 8 ore) per emettere luce, suoni registrati, odori/rumori o messaggi." },
        { titolo: "Incantesimi da Artefice & Focus Arcano", testo: "Usa Intelligenza (CD = 8 + Comp. + Mod. INT), conosce 2 trucchetti, prepara incantesimi giornalieri di 1° livello e lancia Rituali." }
    ]},
    { livello: 2, slot: "2 slot di 1°", privilegi: [
        { titolo: "Infusioni Oggetti", testo: "Impara 4 infusioni arcane su oggetti non magici e mantiene attivi fino a 2 oggetti infusi contemporaneamente (bonus base +1)." }
    ]},
    { livello: 3, slot: "3 slot di 1°", privilegi: [
        { titolo: "Specializzazione da Artefice & Strumento Giusto", testo: "Sceglie Alchimista, Artigliere, Mastro di Ferri o Armaiolo; con 1 ora crea magicamente un set di strumenti da artigiano." }
    ]},
    { livello: 4, slot: "3 slot di 1°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 5, slot: "4 slot di 1°, 2 slot di 2°", privilegi: [
        { titolo: "Privilegio di Sottoclasse (5° Livello)", testo: "Alchimista: Alchimia Magistrale (+Mod. INT danni fuoco/acido/veleno o cure). Artigliere: Focus d'Attacco Arcano (+1d8 danni incantesimi). Mastro di Ferri e Armaiolo: Attacco Extra." }
    ]},
    { livello: 6, slot: "4 slot di 1°, 2 slot di 2°", privilegi: [
        { titolo: "Maestria negli Strumenti & Infusioni (6/3)", testo: "Raddoppia competenza con strumenti competenti; 6 infusioni conosciute e 3 oggetti infusi attivi." }
    ]},
    { livello: 7, slot: "4 slot di 1°, 2 slot di 2°", privilegi: [
        { titolo: "Genio del Flash", testo: "Reazione: +Mod. INT a una prova o TS tuo o di una creatura entro 9 m (usi = Mod. INT per Riposo Lungo)." }
    ]},
    { livello: 8, slot: "4 slot di 1°, 3 slot di 2°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 9, slot: "4 slot di 1°, 3 slot di 2°, 2 slot di 3°", privilegi: [
        { titolo: "Privilegio di Sottoclasse (9° Livello)", testo: "Alchimista: Elisir Rinvigorenti. Artigliere: Cannone Esplosivo. Mastro di Ferri: Colpo Arcano. Armaiolo: Modifiche dell'Armatura." }
    ]},
    { livello: 10, slot: "4 slot di 1°, 3 slot di 2°, 2 slot di 3°", privilegi: [
        { titolo: "Esperto Oggetti Magici & Infusioni (8/4, +2)", testo: "Sintonia max 4, tempi dimezzati e costi in oro a 1/4 per oggetti comuni/non comuni; 3 trucchetti; 8 infusioni conosciute, 4 attive, bonus +2." }
    ]},
    { livello: 11, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°", privilegi: [
        { titolo: "Oggetto Infonde-Incantesimi", testo: "A fine Riposo Lungo immette 1 incantesimo Artefice di 1° o 2° liv. (1 Azione) in un'arma o focus arcano (2 x Mod. INT usi)." }
    ]},
    { livello: 12, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 13, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 1 slot di 4°", privilegi: [
        { titolo: "Slot Incantesimo (4° Livello)", testo: "Sblocca 1 slot incantesimo di 4° livello." }
    ]},
    { livello: 14, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°", privilegi: [
        { titolo: "Maestro Oggetti Magici & Infusioni (10/5)", testo: "Sintonia max 5, ignora requisiti di classe, razza, incantesimo e livello; 10 infusioni conosciute e 5 attive." }
    ]},
    { livello: 15, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°", privilegi: [
        { titolo: "Privilegio di Sottoclasse (15° Livello)", testo: "Alchimista: Maestro Chimico. Artigliere: 2 Cannoni Arcani e Mezza Copertura. Mastro di Ferri: Difensore Perfezionato. Armaiolo: Armatura Perfezionata." }
    ]},
    { livello: 16, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 2 slot di 4°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 17, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 1 slot di 5°", privilegi: [
        { titolo: "Slot Incantesimo (5° Livello)", testo: "Sblocca 1 slot incantesimo di 5° livello e porta a 3 quelli di 4°." }
    ]},
    { livello: 18, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 1 slot di 5°", privilegi: [
        { titolo: "Padrone Oggetti Magici & Infusioni (12/6)", testo: "Sintonia max 6; 12 infusioni conosciute e 6 oggetti infusi attivi." }
    ]},
    { livello: 19, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 2 slot di 5°", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento (e 2° slot di 5°)." }
    ]},
    { livello: 20, slot: "4 slot di 1°, 3 slot di 2°, 3 slot di 3°, 3 slot di 4°, 2 slot di 5°", privilegi: [
        { titolo: "Anima dell'Artificio", testo: "+1 a tutti i TS per ogni oggetto sintonizzato (max +6) e Reazione per terminare 1 infusione scendendo a 1 PF anziché 0." }
    ]}
];

const progressioneBarbaroCompleta = [
    { livello: 1, ira: "2 usi (+2 danni)", privilegi: [
        { titolo: "Ira (Rage) & Difesa Senza Armatura", testo: "Azione Bonus: vantaggio prove/TS Forza, +2 danni mischia Forza, resistenza contundenti/perforanti/taglienti (1 min). CA senza armatura = 10 + Mod. DES + Mod. COS (scudo ok)." },
        { titolo: "Competenza nelle Abilità", testo: "2 abilità dalla lista di classe." }
    ]},
    { livello: 2, ira: "2 usi (+2 danni)", privilegi: [
        { titolo: "Attacco Irruento & Percezione del Pericolo", testo: "Vantaggio attacchi mischia Forza nel turno (nemici hanno vantaggio contro di te); vantaggio TS Destrezza contro minacce visibili." }
    ]},
    { livello: 3, ira: "3 usi (+2 danni)", privilegi: [
        { titolo: "Cammino Primordiale & Conoscenza Primordiale", testo: "Scegli 1 dei 9 cammini; +1 abilità extra e Mod. Forza in Ira su Atletica, Intimidire, Percezione, Sopravvivenza o Addestrare Animali." }
    ]},
    { livello: 4, ira: "3 usi (+2 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 5, ira: "3 usi (+2 danni)", privilegi: [
        { titolo: "Attacco Extra & Movimento Veloce", testo: "2 attacchi con l'azione di Attacco; velocità +3 m senza armatura pesante." }
    ]},
    { livello: 6, ira: "4 usi (+2 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira & Privilegio Sottoclasse", testo: "4 usi di Ira per Riposo Lungo + privilegio di 6° livello del Cammino." }
    ]},
    { livello: 7, ira: "4 usi (+2 danni)", privilegi: [
        { titolo: "Istinto Ferino & Balzo Istintivo", testo: "Vantaggio Iniziativa; agisci se Sorpreso entrando in Ira come 1a azione; entrando in Ira ti muovi fino a metà velocità." }
    ]},
    { livello: 8, ira: "4 usi (+2 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 9, ira: "4 usi (+3 danni)", privilegi: [
        { titolo: "Critico Brutale (1 dado extra)", testo: "+1 dado base arma sui Colpi Critici in mischia; bonus danni Ira sale a +3." }
    ]},
    { livello: 10, ira: "4 usi (+3 danni)", privilegi: [
        { titolo: "Privilegio di Sottoclasse (10° Livello)", testo: "Privilegio/avanzamento del Cammino Primordiale scelto." }
    ]},
    { livello: 11, ira: "4 usi (+3 danni)", privilegi: [
        { titolo: "Avanzamento di Classe", testo: "Progressione verso il 12° livello." }
    ]},
    { livello: 12, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira & ASI/Talento", testo: "5 usi di Ira per Riposo Lungo + incremento caratteristica o talento." }
    ]},
    { livello: 13, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Critico Brutale (2 dadi extra)", testo: "+2 dadi base arma sui Colpi Critici in mischia." }
    ]},
    { livello: 14, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Privilegio di Sottoclasse (14° Livello)", testo: "Sblocchi il privilegio avanzato di 14° livello del Cammino Primordiale." }
    ]},
    { livello: 15, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Ira Persistente", testo: "L'Ira dura tutti i 10 round senza bisogno di attaccare o subire danni." }
    ]},
    { livello: 16, ira: "5 usi (+4 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "ASI o Talento; bonus danni Ira sale a +4." }
    ]},
    { livello: 17, ira: "6 usi (+4 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira & Critico Brutale (3 dadi)", testo: "6 usi di Ira per Riposo Lungo; +3 dadi base arma sui Colpi Critici in mischia." }
    ]},
    { livello: 18, ira: "6 usi (+4 danni)", privilegi: [
        { titolo: "Potenza Indomabile", testo: "Se il totale di una prova di Forza è inferiore al tuo punteggio di Forza, usi il tuo punteggio di Forza." }
    ]},
    { livello: 19, ira: "6 usi (+4 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento." }
    ]},
    { livello: 20, ira: "Infiniti (+4 danni)", privilegi: [
        { titolo: "Campione Primordiale", testo: "FOR e COS +4 (max 24, +2 mod., +2 colpire/danni mischia FOR, +2 CA base, +40 PF max) e Ire infinite." }
    ]}
];

const zonaTrucchettiBardoHtml = `
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Come e quando si lanciano:</b> 1 Azione a volontà (<b>0 slot incantesimo</b>) quando puoi agire e non sei Incapacitato o Muto (se serve componente Verbale).<br>
        <b>Cosa è necessario:</b> Carisma (CD TS = 8 + Comp. + Mod. CAR; tiro per colpire = Comp. + Mod. CAR), componenti <b>V / S / M</b> (strumento musicale o focus arcano per M senza costo) e <b>Concentrazione</b> solo dove indicato.<br>
        <b>Scaling danni al livello totale:</b> 1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17.
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.45;">
        <li><b>Beffa Crudele:</b> 1 Azione | V, entro 18 m | Durata: istantaneo (malus fino a fine prossimo turno del bersaglio) | <b>1d4 danni psichici</b> (TS Saggezza nega) + <b>Svantaggio</b> al prossimo tiro per colpire.</li>
        <li><b>Fiamma Sacra:</b> 1 Azione | V, S, entro 18 m | Durata: istantaneo | <b>1d8 danni radianti</b> (TS Destrezza nega; ignora copertura).</li>
        <li><b>Fiotto d'Acido:</b> 1 Azione | V, S, 1 creatura o 2 adiacenti entro 18 m | Durata: istantaneo | <b>1d6 danni da acido</b> (TS Destrezza nega).</li>
        <li><b>Raggio di Gelo:</b> 1 Azione | V, S, attacco incantesimo entro 18 m | Durata: istantaneo | <b>1d8 danni da freddo</b> + velocità -3 m fino al tuo prossimo turno.</li>
        <li><b>Prestidigitazione:</b> 1 Azione | V, S, entro 3 m | Durata: fino a 1 ora | Nessun danno; effetti sensoriali, accende/spegne piccole fiamme, pulisce/sporca oggetti, gingilli/marchi.</li>
        <li><b>Mano Magica:</b> 1 Azione | V, S, entro 9 m | Durata: 1 minuto | Nessun danno; mano spettrale per manipolare oggetti (non attacca).</li>
        <li><b>Guida:</b> 1 Azione | V, S, <b>Concentrazione</b>, a contatto | Durata: fino a 1 minuto | Nessun danno; +1d4 a una prova di caratteristica del bersaglio.</li>
        <li><b>Luci Danzanti / Messaggio / Riparare:</b> 1 Azione | V, S, M | Durata: 1 min <b>Concentrazione</b> (<i>Luci</i>), 1 round (<i>Messaggio</i>), istantaneo (<i>Riparare</i>) | Nessun danno; luci, sussurro a 36 m o riparazione oggetto entro 30 cm.</li>
    </ul>
`;

const zonaIncantesimiBardoHtml = `
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Come e quando si lanciano:</b> 1 Azione (o Azione Bonus se indicato) spendendo 1 <b>slot incantesimo</b> di livello pari o superiore, oppure come <b>Rituale</b> (+10 min, 0 slot) per incantesimi da Bardo conosciuti con tag Rituale.<br>
        <b>Cosa è necessario:</b> Carisma (CD TS = 8 + Comp. + Mod. CAR; attacco = Comp. + Mod. CAR), componenti <b>V / S / M</b> (strumento musicale o focus arcano per M senza costo) e <b>Concentrazione</b> dove indicato (max 1 attivo).
    </p>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">1° Livello (Slot 1°+)</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Parola Guaritrice:</b> Azione Bonus | V, entro 18 m | Istantaneo | Cura <b>1d4 + Mod. CAR PF</b>; +1d4 per slot sopra il 1°.</li>
                <li><b>Cura Ferite:</b> 1 Azione | V, S, contatto | Istantaneo | Cura <b>1d8 + Mod. CAR PF</b>; +1d8 per slot sopra il 1°.</li>
                <li><b>Risata Incontenibile di Tasha:</b> 1 Azione | V, S, M, <b>Concentrazione</b>, 9 m | 1 min | TS Saggezza o Prono e Incapacitato (ripete TS a fine turno o se danneggiato).</li>
                <li><b>Dardo Sussurrante:</b> 1 Azione | V, 18 m | Istantaneo | <b>3d6 psichici</b> (TS Costituzione dimezza) + niente Reazioni; +1d6 per slot sopra il 1°.</li>
                <li><b>Onda Tonante:</b> 1 Azione | V, S, cubo 4,5 m | Istantaneo | <b>2d8 tuono</b> + spinta 3 m (TS Costituzione dimezza/nega); +1d8 per slot sopra il 1°.</li>
                <li><b>Identificare / Linguaggi / Camuffare Sé / Ritirata Strategica:</b> 1 Azione o Rituale | V, S, M | Informazione magica, lingue (1h), illusione (1h) o Scatto bonus (10 min <b>Concentrazione</b>).</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">2° Livello (Slot 2°+)</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Frantumare:</b> 1 Azione | V, S, M, raggio 3 m entro 18 m | Istantaneo | <b>3d8 tuono</b> (TS Costituzione dimezza); +1d8 per slot sopra il 2°.</li>
                <li><b>Immobilizza Persona:</b> 1 Azione | V, S, M, <b>Concentrazione</b>, 18 m | 1 min | TS Saggezza o Umanoide Paralizzato; +1 bersaglio per slot sopra il 2°.</li>
                <li><b>Invisibilità:</b> 1 Azione | V, S, M, <b>Concentrazione</b>, contatto | 1 ora | Invisibile finché non attacca/lancia; +1 bersaglio per slot sopra il 2°.</li>
                <li><b>Ristorare Inferiore:</b> 1 Azione | V, S, contatto | Istantaneo | Rimuove Accecato, Assordato, Paralizzato, Avvelenato o malattia minore.</li>
                <li><b>Suggestione / Scassinare / Calmare Emozioni / Vedere Invisibilità:</b> 1 Azione | V, S, M | Suggestione (8h <b>Concentrazione</b>), apre serrature, calma emozioni (1m <b>Concentrazione</b>) o vede invisibile (1h).</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">3° Livello (Slot 3°+)</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Ipnosi:</b> 1 Azione | V, S, cubo 9 m entro 36 m | 1 min | TS Saggezza o Affascinato/Incapacitato con velocità 0 finché non subisce danni o viene scosso.</li>
                <li><b>Dissolvi Magie:</b> 1 Azione | V, S, entro 36 m | Istantaneo | Termina incantesimi attivi (prova Carisma se livello incantesimo superiore allo slot).</li>
                <li><b>Parola Guaritrice di Massa:</b> Azione Bonus | V, fino a 6 creature entro 18 m | Istantaneo | Cura <b>1d4 + Mod. CAR PF</b> ciascuna; +1d4 per slot sopra il 3°.</li>
                <li><b>Scena Maggiore / Volare / Glifo di Interdizione / Capacità di Comprensione:</b> 1 Azione (10 min Glifo) | V, S, M | Illusione, volo 18 m (10m <b>Concentrazione</b>, +1 bersaglio per slot sopra 3°), glifo o lingue.</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">4°–9° Livello & Segreti Magici</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>4° Livello:</b> <i>Polimorfismo</i> (1h <b>Concentrazione</b>), <i>Libertà di Movimento</i> (1h), <i>Porta Dimensionale</i> (150 m), <i>Compulsion</i> (1m <b>Concentrazione</b>), <i>Svanire</i> (1m <b>Concentrazione</b>).</li>
                <li><b>5° Livello:</b> <i>Animare Oggetti</i> (1m <b>Concentrazione</b>), <i>Sinapsi Statica</i> (8d6 psichici, TS INT dimezza, -1d6 ai tiri), <i>Cura Ferite di Massa</i> (3d8 + Mod. CAR PF), <i>Ristorazione Maggiore</i>.</li>
                <li><b>6°–9° Livello & Segreti Magici:</b> Accesso ai Lv. 10, 14 e 17 a 2 incantesimi da qualsiasi lista (es. <i>Danza Irresistibile di Otto</i> [6°], <i>Teletrasporto</i> [7°], <i>Dominare Mostri</i> [8°], <i>Parola del Potere Uccidere</i> / <i>Metamorfosi Vera</i> [9°]).</li>
            </ul>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBardoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.45;">
        <b style="color: #d68fff; font-size: 13px;">Vantaggi & Regole Chiave del Bardo</b>
        <ul style="margin: 5px 0 0 18px; padding: 0;">
            <li><b>Ispirazione Bardica (Lv. 1+):</b> Azione Bonus, 1 creatura entro 18 m (non te stesso), 10 min: aggiunge 1d6 (Lv.1), 1d8 (Lv.5), 1d10 (Lv.10), 1d12 (Lv.15) a 1 prova, attacco o TS dopo il d20. Usi = Mod. CAR (min. 1) per Riposo Lungo (anche Breve dal Lv.5; +1 all'iniziativa se a 0 al Lv.20).</li>
            <li><b>Tuttofare (Lv. 2) & Competenza/Expertise (Lv. 3, 10):</b> +metà Comp. alle prove senza competenza (inclusa Iniziativa); raddoppia Comp. su 2 abilità al Lv.3 e 2 al Lv.10.</li>
            <li><b>Canto di Riposo (Lv. 2, 9, 13, 17):</b> +1d6 / +1d8 / +1d10 / +1d12 PF extra spendendo Dadi Vita a Riposo Breve.</li>
            <li><b>Controastuzia (Lv. 6) & Segreti Magici (Lv. 10, 14, 17):</b> Vantaggio TS contro Spaventato/Affascinato entro 9 m; 2 incantesimi da qualsiasi lista ai Lv. 10, 14 e 17.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #66ccff;">1. Collegio della Sapienza (Lore)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3:</b> +3 abilità competenti; Reazione (entro 18 m) spendendo 1 Ispirazione Bardica per sottrarre il dado a tiro per colpire, prova o danni.</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6:</b> Impara 2 incantesimi da qualsiasi lista di classe (fino al 3° livello o lancabili).</p>
            <p style="margin: 0;"><b>Lv. 14:</b> Spendi 1 Ispirazione Bardica per aggiungere il dado a una tua prova, tiro per colpire o TS (anche dopo il tiro, prima dell'esito).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff9900;">2. Collegio del Valore (Valor)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3:</b> Competenza armature medie, scudi e armi da guerra; alleato ispirato può aggiungere il dado ai danni arma o con Reazione alla CA contro 1 attacco.</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6:</b> Attacco Extra (2 attacchi con l'azione di Attacco).</p>
            <p style="margin: 0;"><b>Lv. 14:</b> Quando lanci un incantesimo da Bardo con Azione, puoi fare 1 attacco con arma come Azione Bonus.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #7bed9f;">3. Collegio della Spada (Swords)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3:</b> Armature medie e scimitarra; Duellare (+2 danni) o Due Armi (+Mod. CAR). Con azione di Attacco: vel. +3 m e spendi 1 Ispirazione su colpo per Fioritura Difensiva (+dado CA e danni), Mobile (+dado danni, spinta 1,5 m + dado e Reazione movimento) o Fendente (+dado danni e danni adiacenti entro 1,5 m).</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6:</b> Attacco Extra (2 attacchi).</p>
            <p style="margin: 0;"><b>Lv. 14:</b> Puoi usare le Fioriture tirando 1d6 senza consumare usi di Ispirazione Bardica.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ffcc00;">4. Collegio dell'Eloquenza (Eloquence)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3:</b> Su Persuasione e Inganno d20 pari o inferiore a 9 vale 10; Azione Bonus + 1 Ispirazione entro 18 m per sottrarre il dado al prossimo TS del bersaglio.</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6:</b> Farti capire da qualsiasi creatura con almeno una lingua (1h, Mod. CAR volte/Riposo Lungo); recuperi l'uso del dado d'ispirazione se il tiro/TS fallisce comunque (fino a Mod. CAR volte).</p>
            <p style="margin: 0;"><b>Lv. 14:</b> Quando un alleato riesce usando il tuo dado d'ispirazione, dai 1 dado d'ispirazione (1d6) gratis a un'altra creatura entro 18 m (fino a Mod. CAR volte).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #d68fff;">5. Collegio del Crepuscolo (Whispers / Ombra)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3:</b> Su colpo con arma (1/turno) spendi 1 Ispirazione per +2d6 danni psichici extra (3d6 Lv.5, 5d6 Lv.10, 8d6 Lv.15); parlando 1 min da solo con una creatura, TS Saggezza o Spaventata per 1 ora.</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6:</b> Con 1 Azione (o Reazione vicino a chi muore entro 1,5 m) catturi l'ombra per camuffarti e avere Vantaggio a Furtività e Inganno (1 ora, 1 uso/Riposo Breve o Lungo).</p>
            <p style="margin: 0;"><b>Lv. 14:</b> 1/Riposo Lungo (1 min, 1 Azione): forma d'ombra incorporea con resistenza ai danni fisici non magici e passaggio attraverso spazi stretti.</p>
        </div>
    </div>
`;

const zonaTrucchettiArteficeHtml = `
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc;"><b>Scaling al livello totale:</b> 1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17.</p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.45;">
        <li><b>Fiamma Sacra:</b> 1d8 radianti (TS Destrezza nega; ignora copertura).</li>
        <li><b>Fiotto d'Acido:</b> 1d6 acido su 1 creatura o 2 adiacenti (TS Destrezza nega).</li>
        <li><b>Dardo di Fuoco:</b> 1d10 fuoco (attacco incantesimo a distanza).</li>
        <li><b>Raggio di Gelo:</b> 1d8 freddo (attacco incantesimo) + velocità -3 m fino al prossimo turno.</li>
        <li><b>Riparare / Prestidigitazione / Mano Magica / Guida:</b> Riparazione oggetti/costrutti, piccoli effetti sensoriali, mano spettrale o +1d4 a una prova (Concentrazione).</li>
    </ul>
`;

const zonaIncantesimiArteficeHtml = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">1° Livello</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Cura Ferite:</b> 1d8 + Mod. INT PF (+1d8 per slot sopra 1°).</li>
                <li><b>Dardo Incantato:</b> 3 dardi da 1d4+1 forza (+1 dardo per slot sopra 1°).</li>
                <li><b>Unto / Identificare / Allarme / Scudo della Fede / Ritirata Strategica:</b> Area scivolosa (2d4 fuoco se incendiata), identificazione, allarme, +2 CA o Scatto bonus.</li>
                <li><b>Extra sottoclassi:</b> <i>Scudo</i> (+5 CA Reazione), <i>Onde d'Urto</i> (2d8), <i>Tuononda</i> (2d8 tuono), <i>Eroismo</i>, <i>Marchio del Cacciatore</i> (+1d6).</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">2° Livello</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Riscaldare il Metallo:</b> 2d8 fuoco/turno (Concentrazione; +1d8 per slot sopra 2°).</li>
                <li><b>Frantumare:</b> 3d8 tuono in area (+1d8 per slot sopra 2°).</li>
                <li><b>Raggio Rovente:</b> 3 raggi da 2d6 fuoco (+1 raggio per slot sopra 2°).</li>
                <li><b>Ristorare Inferiore / Vedere Invisibilità / Invisibilità / Specchio Oscuro / Marca del Castigo:</b> Rimozione condizioni, invisibilità (+1 bersaglio per slot sopra 2°), 3 duplicati o +2d6 radianti.</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">3°–5° Livello</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>3° Livello:</b> <i>Palla di Fuoco</i> (8d6 fuoco), <i>Fulmine</i> (8d6 fulmine), <i>Dissolvi Magie</i>, <i>Glifo di Interdizione</i>, <i>Volare</i>.</li>
                <li><b>4° Livello:</b> <i>Scudo di Fuoco</i> (2d8 fuoco/freddo), <i>Fabbricare</i>, <i>Libertà di Movimento</i>, <i>Evoca Costrutto</i>.</li>
                <li><b>5° Livello:</b> <i>Animare Oggetti</i> (fino a 10 oggetti), <i>Ristorazione Maggiore</i>, <i>Creazione</i>, <i>Cerchio di Teletrasporto</i>.</li>
            </ul>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiArteficeHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.45;">
        <b style="color: #ffcc00; font-size: 13px;">Lista Infusioni & Vantaggi</b>
        <p style="margin: 4px 0 6px 0; color: #ccc;">Richiedono oggetto <b>non magico</b> e strumenti (<b>0 slot</b>, fine Riposo Lungo). Bonus base <b>+1</b> (sale a <b>+2</b> al Lv.10). Attive max: 2 Lv.2, 3 Lv.6, 4 Lv.10, 5 Lv.14, 6 Lv.18.</p>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Arma Potenziata:</b> +1 colpire/danni (+2 Lv.10), arma magica.</li>
            <li><b>Difesa Potenziata:</b> +1 CA su armatura/scudo (+2 Lv.10).</li>
            <li><b>Focus Arcano Potenziato:</b> +1 attacchi incantesimo (+2 Lv.10), ignora mezza copertura.</li>
            <li><b>Repulsore di Scudo (sintonia):</b> +1 CA (+2 Lv.10) e 4 cariche: Reazione spinta 4,5 m o 2d6 forza.</li>
            <li><b>Stivali del Sentiero / Manto di Protezione / Riproduzione Oggetto Magico:</b> +3 m vel. e teletrasporto 4,5 m; +1 CA e +1 TS (+2 Lv.10); replica oggetto comune/non comune.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #7bed9f;">1. Alchimista</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> Strumenti alchimista, Cura Ferite/Ristorare Inferiore, Elisir Sperimentali (1 gratis a Riposo Lungo, extra con 1 slot). <b>Lv. 5:</b> +Mod. INT a danni fuoco/acido/veleno o cure. <b>Lv. 9:</b> +2d6 + Mod. INT PF temp. con elisir. <b>Lv. 15:</b> Resistenza acido/veleno, immunità Avvelenato, Guarigione e Ristorazione Maggiore 1/giorno senza slot.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff9900;">2. Artigliere</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> Strumenti falegname/fabbro, Cannone Arcano (CA 18, PF 5x liv., 1h; Azione Bonus Lanciafiamme 2d8, Balista 2d8 + spinta, Protettore 1d8+Mod.INT PF temp.). <b>Lv. 5:</b> +1d8 danni incantesimi. <b>Lv. 9:</b> +1d8 danni cannone o detonazione 3d8 forza in 6 m. <b>Lv. 15:</b> Fino a 2 cannoni attivi e Mezza Copertura entro 3 m.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #66ccff;">3. Mastro di Ferri</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> Strumenti fabbro, Difensore d'Acciaio (CA 15, PF 2+Mod.INT+5x liv., Azione Bonus 1d8+Mod.INT, Reazione Deviare Attacco) e attacchi con Mod. INT su armi magiche. <b>Lv. 5:</b> Attacco Extra. <b>Lv. 9:</b> Colpo Arcano (+2d6 forza o cura 2d6+Mod.INT, Mod. INT usi). <b>Lv. 15:</b> Deviare Attacco infligge 1d4+Mod.INT forza.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ffcc00;">4. Armaiolo</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> Armatura Arcana senza requisiti Forza: Guardiano (Guanto 1d8+Mod.INT fulmine + svantaggio vs altri, Campo Protettivo PF temp. = liv.) o Infiltratore (Fulmini 1d6+Mod.INT, +1,5 m vel., vantaggio Furtività). <b>Lv. 5:</b> Attacco Extra. <b>Lv. 9:</b> Infusioni extra su parti separate dell'armatura. <b>Lv. 15:</b> Attrazione magnetica (Guardiano) o vantaggio attacchi sul bersaglio colpito (Infiltratore).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBarbaroHtml = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff7675;">1. Cammino del Berserker</h5>
            <p style="margin: 0;"><b>Lv. 3 Frenesia:</b> Attacco mischia Azione Bonus in Ira nei turni successivi (+1 affaticamento a fine Ira). <b>Lv. 6 Ira Sconsiderata:</b> Immune ad Affascinato e Spaventato in Ira. <b>Lv. 14 Ritorsione:</b> Reazione attacco mischia se subisci danni entro 1,5 m.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff9900;">2. Cammino del Guerriero Totemico</h5>
            <p style="margin: 0;"><b>Lv. 3 Totem Spirituale:</b> Bonus animale in Ira (es. Orso: resistenza a tutti i danni tranne psichici; Aquila, Lupo, Alce, Tigre). <b>Lv. 6 Aspetto della Bestia:</b> Bonus permanente di esplorazione/forza (Orso, Aquila, Lupo, Alce o Tigre). <b>Lv. 14 Sintonia Totemica:</b> Bonus avanzato in Ira dell'animale scelto.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #66ccff;">3. Cammino del Guardiano Ancestrale</h5>
            <p style="margin: 0;"><b>Lv. 3 Protettori Ancestrali:</b> In Ira il 1° nemico colpito ha svantaggio vs altri e gli altri hanno resistenza ai suoi danni. <b>Lv. 6 Scudo Spirituale:</b> Reazione in Ira riduce di 2d6 i danni a un alleato entro 9 m. <b>Lv. 14 Antenati Vendicativi:</b> L'attaccante subisce danni da forza pari ai danni prevenuti.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #7bed9f;">4. Cammino dell'Araldo delle Tempeste</h5>
            <p style="margin: 0;"><b>Lv. 3 Aura della Tempesta:</b> Aura di 3 m in Ira (Deserto, Mare o Tundra; es. Tundra 2 danni freddo con Azione Bonus). <b>Lv. 6 Anima della Tempesta:</b> Resistenza e potere ambientale permanente. <b>Lv. 14 Rabbia della Tempesta:</b> Reazione danni fuoco (Deserto), atterramento (Mare) o velocità 0 (Tundra).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ffcc00;">5. Cammino dello Zelota</h5>
            <p style="margin: 0;"><b>Lv. 3 Furia Divina:</b> +1d6 + metà liv. Barbaro danni radianti o necrotici al 1° colpo in Ira. <b>Lv. 6 Focalizzazione Fanatica:</b> Ritira 1 TS fallito per Ira. <b>Lv. 14 Rabbia Oltre la Morte:</b> A 0 PF in Ira non svieni finché l'Ira non termina.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #c586c0;">6. Cammino della Magia Selvaggia</h5>
            <p style="margin: 0;"><b>Lv. 3 Aumento Selvaggio:</b> Tira 1d8 su 8 effetti magici entrando in Ira (Ira Instabile: usi = Comp. per attivare/cambiare). <b>Lv. 6 Infusione Magica:</b> +1d3 prove/attacchi per 10 min oppure recupera 1 slot di livello 1d3 (usi = Comp.). <b>Lv. 14 Aumento Controllato:</b> Tiri 2d8 e scegli (doppio = scegli qualsiasi da 1 a 8).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #569cd6;">7. Cammino della Bestia</h5>
            <p style="margin: 0;"><b>Lv. 3 Forma Bestiale:</b> Arma naturale in Ira: Morso (1d8 + cura Mod. COS), Artigli (1d6 + 1 attacco extra) o Coda (1d8, portata 3 m, Reazione +1d8 CA). <b>Lv. 6 Anima Bestiale:</b> Armi naturali magiche + adattamento nuoto, scalata o salto. <b>Lv. 14 Richiamo della Caccia:</b> +10 PF temp. e +1d6 danni agli alleati entro 9 m (+5 PF temp. a te per alleato).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #dcdcaa;">8. Cammino del Gigante</h5>
            <p style="margin: 0;"><b>Lv. 3 Miglioramento della Stazza:</b> Taglia Grande in Ira, portata +1,5 m, lancio creature Piccole/Medie (fino a 9 m, 1d6+Mod.FOR contundenti e Prono). <b>Lv. 6 Elemento Elementale:</b> +1d6 acido/freddo/fuoco/fulmine/tuono e Lancio (6/18 m) con ritorno. <b>Lv. 14 Colosso Infuriato:</b> Taglia Enorme, portata +3 m, danno elementale 2d6 e lancio fino a taglia Grande.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #f44747;">9. Cammino del Nano da Mischia (Battlerager)</h5>
            <p style="margin: 0;"><b>Lv. 3 Armatura Chiodata:</b> Attacco Azione Bonus in Ira (1d4 + Mod. FOR perforanti). <b>Lv. 6 Abbandono Sconsiderato:</b> Attacco Irruento in Ira dà PF temp. = Mod. COS (min. 1). <b>Lv. 14 Ritorsione Chiodata:</b> Chi ti colpisce in mischia entro 1,5 m in Ira subisce 3 danni perforanti fissi.</p>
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

    const renderProgressione = (lista, coloreBordo, coloreTitolo, tipoBadge) => lista.map(step => `
        <div style="background: #252525; border: 1px solid #444; border-left: 4px solid ${coloreBordo}; border-radius: 6px; padding: 10px 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                <strong style="color: ${coloreBordo}; font-size: 14px;">Livello ${step.livello}</strong>
                <span style="font-size: 11px; background: #383838; color: #7bed9f; padding: 2px 7px; border-radius: 4px;">${tipoBadge === 'ira' ? 'Ira: ' + step.ira : step.slot}</span>
            </div>
            ${step.privilegi.map(p => `
                <div style="font-size: 12px; line-height: 1.4; margin-top: 4px;">
                    <b style="color: ${coloreTitolo};">${p.titolo}:</b> <span>${p.testo}</span>
                </div>
            `).join('')}
        </div>
    `).join('');

    const contenutoHTML = `
        <div style="border: 2px solid #555; border-radius: 8px; padding: 14px; margin-bottom: 18px; background: #1d1d1d;">
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-bottom: 12px;">
                <div style="flex: 1; min-width: 190px;">
                    <label style="display: block; margin-bottom: 4px; color: #4da6ff; font-weight: bold; font-size: 13px;">Barra di ricerca (Classe):</label>
                    <input type="text" id="ricerca-classe" placeholder="Es. Bardo, Artefice, Barbaro..." style="width: 100%; padding: 8px; font-size: 13.5px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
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

        <section id="sezione-bardo-principale" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #d68fff; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #d68fff; background: #261a2e; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #d68fff; font-size: 15px;">classe: Bardo</span>
            </div>
            <div style="border: 2px solid #7bed9f; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #7bed9f; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #7bed9f; font-size: 13px;">trucchetti</div>
                <div>${zonaTrucchettiBardoHtml}</div>
            </div>
            <div style="border: 2px solid #66ccff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #66ccff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #66ccff; font-size: 13px;">incantesimi</div>
                <div>${zonaIncantesimiBardoHtml}</div>
            </div>
            <div style="border: 2px solid #d68fff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #d68fff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #d68fff; font-size: 13px;">progressione livelli</div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${renderProgressione(progressioneBardoCompleta, '#d68fff', '#e4b5ff', 'slot')}
                </div>
            </div>
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">sottoclassi e vanatggi</div>
                <div>${zonaSottoclassiEVantaggiBardoHtml}</div>
            </div>
        </section>

        <section id="sezione-artefice-principale" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #ffcc00; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ffcc00; background: #292412; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ffcc00; font-size: 15px;">classe: Artefice</span>
            </div>
            <div style="border: 2px solid #7bed9f; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #7bed9f; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #7bed9f; font-size: 13px;">trucchetti</div>
                <div>${zonaTrucchettiArteficeHtml}</div>
            </div>
            <div style="border: 2px solid #66ccff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #66ccff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #66ccff; font-size: 13px;">incantesimi</div>
                <div>${zonaIncantesimiArteficeHtml}</div>
            </div>
            <div style="border: 2px solid #ffcc00; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ffcc00; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ffcc00; font-size: 13px;">progressione livelli</div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${renderProgressione(progressioneArteficeCompleta, '#ffcc00', '#66ccff', 'slot')}
                </div>
            </div>
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">sottoclassi e vanatggi</div>
                <div>${zonaSottoclassiEVantaggiArteficeHtml}</div>
            </div>
        </section>

        <section id="sezione-barbaro-esempio" style="margin-bottom: 22px; background: #1e1e1e; border: 2px solid #ff7675; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ff7675; background: #2a1919; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ff7675; font-size: 15px;">classe: Barbaro</span>
            </div>
            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">trucchetti</div>
                <div style="font-size: 12px; color: #aaa;">Nessun trucchetto base per la classe Barbaro.</div>
            </div>
            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">incantesimi</div>
                <div style="font-size: 12px; color: #aaa;">Nessun incantesimo base per la classe Barbaro (non puoi lanciare incantesimi né concentrarti in Ira).</div>
            </div>
            <div style="border: 2px solid #ff7675; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff7675; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff7675; font-size: 13px;">progressione livelli</div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${renderProgressione(progressioneBarbaroCompleta, '#ff7675', '#ff9999', 'ira')}
                </div>
            </div>
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">sottoclassi e vanatggi</div>
                <div>${zonaSottoclassiEVantaggiBarbaroHtml}</div>
            </div>
        </section>

        <h3 style="margin: 0 0 10px 0; color: #4da6ff; font-size: 16px;">Elenco Abilità Filtrabili (Classe, Razza e Tag)</h3>
        <div id="risultati-ricerca-libera">
            ${databaseAbilita.map(item => {
                const tags = Array.isArray(item.tag) ? item.tag : [];
                return `
                <div class="abilita-filtro-item" data-tipo="${item.tipo.toLowerCase()}" data-tags="${tags.join(',').toLowerCase()}" style="margin-bottom: 15px; background: #2a2a2a; padding: 12px; border-radius: 5px; border-left: 4px solid #4da6ff;">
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
    const sezioneBardo = document.getElementById('sezione-bardo-principale');
    const sezioneArtefice = document.getElementById('sezione-artefice-principale');
    const sezioneBarbaro = document.getElementById('sezione-barbaro-esempio');
    const bottoniTag = modalAbilita.querySelectorAll('.btn-tag-filtro');
    let tagAttivo = "";

    function aggiornaStileBottoniTag() {
        bottoniTag.forEach(btn => {
            const attivo = (btn.getAttribute('data-tag') || "") === tagAttivo;
            btn.style.background = attivo ? "#4da6ff" : "#333";
            btn.style.color = attivo ? "#111" : "#eee";
            btn.style.fontWeight = attivo ? "bold" : "normal";
        });
    }

    function aggiornaFiltriAbilita() {
        const testoClasse = inputClasse.value.toLowerCase().trim();
        const testoRazza = inputRazza.value.toLowerCase().trim();
        const elementi = document.querySelectorAll('.abilita-filtro-item');

        if (sezioneBardo) {
            sezioneBardo.style.display = ((testoClasse === "" && testoRazza === "") || testoClasse.includes("bardo")) ? "block" : "none";
        }
        if (sezioneArtefice) {
            sezioneArtefice.style.display = ((testoClasse === "" && testoRazza === "") || testoClasse.includes("artefice")) ? "block" : "none";
        }
        if (sezioneBarbaro) {
            sezioneBarbaro.style.display = ((testoClasse === "" && testoRazza === "") || testoClasse.includes("barbaro")) ? "block" : "none";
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
