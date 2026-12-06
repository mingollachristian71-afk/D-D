// abilities.js - Gestisce la schermata delle abilità con struttura a zone per classe, tag e filtri Classe/Razza

const databaseAbilita = [
    // --- ABILITÀ DEL BARDO (LIVELLI 1–20 + COLLEGI) ---
    { nome: "Ispirazione Bardica", tipo: "Bardo", categoria: "classe", livello: 1, tag: ["Carisma", "Azione Bonus", "Supporto", "Lv. 1"], descrizione: "Con 1 Azione Bonus scegli 1 creatura entro 18 m che possa sentirti (non te stesso). Entro 10 minuti può aggiungere il dado d'ispirazione (1d6 al Lv. 1, 1d8 al Lv. 5, 1d10 al Lv. 10, 1d12 al Lv. 15) a 1 prova di caratteristica, tiro per colpire o TS dopo aver visto il d20 (prima dell'esito). Usi = Mod. Carisma (min. 1) per Riposo Lungo (anche Riposo Breve dal Lv. 5 con Ispirazione Fontana; 1 recupero all'iniziativa se a 0 usi al Lv. 20)." },
    { nome: "Incantesimi da Bardo", tipo: "Bardo", categoria: "classe", livello: 1, tag: ["Incantesimi", "Carisma", "Rituale", "Lv. 1"], descrizione: "Usa il Carisma per lanciare incantesimi (CD = 8 + Comp. + Mod. CAR; attacco = Comp. + Mod. CAR). Conosce 2 trucchetti (3 al Lv. 4, 4 al Lv. 10; scaling danni 1d al Lv. 1, 2d al Lv. 5, 3d al Lv. 11, 4d al Lv. 17) e 4 incantesimi di 1° liv. (fino a 22 al Lv. 20); può lanciare come Rituale (+10 min, 0 slot) incantesimi conosciuti con tag Rituale. Richiede componenti V/S/M e strumento musicale o focus arcano." },
    { nome: "Tuttofare", tipo: "Bardo", categoria: "classe", livello: 2, tag: ["Prove", "Competenza", "Lv. 2"], descrizione: "Aggiungi metà del Bonus di Competenza (arrotondata per difetto) a qualsiasi prova di caratteristica che non includa già il tuo Bonus di Competenza (inclusa Iniziativa e prove senza competenza)." },
    { nome: "Canto di Riposo", tipo: "Bardo", categoria: "classe", livello: 2, tag: ["Riposo Breve", "Cura", "Lv. 2"], descrizione: "Durante un Riposo Breve, tu e gli alleati che possono sentirti recuperate +1d6 PF extra quando spendete Dadi Vita (1 volta/creatura per Riposo Breve, 0 slot). Scala a +1d8 al Lv. 9, +1d10 al Lv. 13, +1d12 al Lv. 17." },
    { nome: "Collegio Bardico (Sottoclasse)", tipo: "Bardo", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Lv. 3"], descrizione: "Scegli uno dei 5 Collegi Bardici al Lv. 3 e sblocchi privilegi di sottoclasse ai Lv. 3, 6 e 14." },
    { nome: "Competenza (Expertise)", tipo: "Bardo", categoria: "classe", livello: 3, tag: ["Competenza", "Abilità", "Lv. 3-10"], descrizione: "Raddoppi il Bonus di Competenza su 2 abilità già competenti (o 1 abilità + strumenti da ladro se competente) al Lv. 3, e su altre 2 abilità/strumenti al Lv. 10." },
    { nome: "Incremento dei Punteggi di Caratteristica / Talento (Bardo)", tipo: "Bardo", categoria: "classe", livello: 4, tag: ["ASI", "Talento", "Lv. 4-19"], descrizione: "Ai Lv. 4, 8, 12, 16 e 19 scegli: +2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (limite naturale 20)." },
    { nome: "Ispirazione Fontana", tipo: "Bardo", categoria: "classe", livello: 5, tag: ["Ispirazione", "Riposo Breve", "Lv. 5"], descrizione: "Recuperi tutti gli usi spesi di Ispirazione Bardica al termine sia di un Riposo Breve sia di un Riposo Lungo (dado d'ispirazione a 1d8)." },
    { nome: "Controastuzia", tipo: "Bardo", categoria: "classe", livello: 6, tag: ["Azione", "Tiri Salvezza", "Lv. 6"], descrizione: "Con 1 Azione avvii una prestazione fino alla fine del tuo prossimo turno (termina se Incapacitato o Muto): tu e alleati entro 9 m che possono sentirti avete Vantaggio ai TS contro Spaventato e Affascinato." },
    { nome: "Segreti Magici", tipo: "Bardo", categoria: "classe", livello: 10, tag: ["Incantesimi", "Segreti Magici", "Lv. 10-17"], descrizione: "Impara 2 incantesimi da qualsiasi lista di classe (lancabili con i tuoi slot e Carisma) al Lv. 10, altri 2 al Lv. 14 e altri 2 al Lv. 17 (fino al 9° livello)." },
    { nome: "Ispirazione Inesauribile", tipo: "Bardo", categoria: "classe", livello: 20, tag: ["Ispirazione", "Iniziativa", "Lv. 20"], descrizione: "Se tiri per l'Iniziativa senza usi di Ispirazione Bardica rimasti, recuperi subito 1 uso (0 slot/riposi)." },

    // --- ABILITÀ DEL BARBARO (LIVELLI 1–20 + SOTTOCLASSI) ---
    { nome: "Ira (Rage)", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["Ira", "Forza", "Difesa", "Lv. 1"], descrizione: "Azione Bonus: vantaggio prove/TS su Forza, +2 danni in mischia con Forza (+3 al Lv. 9, +4 al Lv. 16), resistenza a contundenti/perforanti/taglienti. Dura 1 min (10 round); termina se non attacchi o subisci danni dal turno precedente (salvo Ira Persistente al Lv. 15). Usi: 2 al Lv. 1, 3 al Lv. 3, 4 al Lv. 6, 5 al Lv. 12, 6 al Lv. 17, infiniti al Lv. 20." },
    { nome: "Difesa Senza Armatura", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["CA", "Difesa", "Lv. 1"], descrizione: "CA = 10 + Mod. Destrezza + Mod. Costituzione (scudo consentito). Non funziona se indossi armature (leggera, media o pesante)." },
    { nome: "Competenza nelle Abilità", tipo: "Barbaro", categoria: "classe", livello: 1, tag: ["Competenza", "Abilità", "Lv. 1"], descrizione: "Scegli 2 abilità dalla lista di classe e aggiungi il Bonus di Competenza (+2 al Lv. 1, fino a +6 al Lv. 17)." },
    { nome: "Attacco Irruento", tipo: "Barbaro", categoria: "classe", livello: 2, tag: ["Attacco", "Forza", "Lv. 2"], descrizione: "Dichiari prima del primo attacco del turno (nessun costo): vantaggio su attacchi in mischia con Forza nel turno, ma chi ti attacca ha vantaggio fino all'inizio del tuo prossimo turno." },
    { nome: "Percezione del Pericolo", tipo: "Barbaro", categoria: "classe", livello: 2, tag: ["Tiri Salvezza", "Destrezza", "Lv. 2"], descrizione: "Vantaggio nei TS su Destrezza contro effetti/minacce visibili (trappole, soffii, incantesimi). Non funziona se Accecato, Assordato o Incapacitato." },
    { nome: "Scelta del Cammino Primordiale", tipo: "Barbaro", categoria: "classe", livello: 3, tag: ["Sottoclasse", "Lv. 3"], descrizione: "Scegli 1 dei 9 Cammini Primordiali e ottieni il privilegio di 3° livello (scala ai Lv. 6, 10 e 14)." },
    { nome: "Conoscenza Primordiale (Opzione Tasha)", tipo: "Barbaro", categoria: "classe", livello: 3, tag: ["Abilità", "Forza", "Lv. 3"], descrizione: "1 abilità extra dalla lista di classe; in Ira puoi usare il Mod. Forza per Atletica, Intimidire, Percezione, Sopravvivenza o Addestrare Animali (Natura resta legata all'Intelligenza)." },
    { nome: "Incremento dei Punteggi di Caratteristica / Talento (Barbaro)", tipo: "Barbaro", categoria: "classe", livello: 4, tag: ["ASI", "Talento", "Lv. 4-19"], descrizione: "Ai Lv. 4, 8, 12, 16 e 19 scegli: +2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (limite naturale 20 salvo Campione Primordiale)." },
    { nome: "Attacco Extra", tipo: "Barbaro", categoria: "classe", livello: 5, tag: ["Attacco", "Azione", "Lv. 5"], descrizione: "Con l'azione di Attacco effettui 2 attacchi anziché 1 (non vale per Azione Bonus o Reazione)." },
    { nome: "Movimento Veloce", tipo: "Barbaro", categoria: "classe", livello: 5, tag: ["Velocità", "Mobilità", "Lv. 5"], descrizione: "Velocità di movimento +3 m (non funziona in armatura pesante)." },
    { nome: "Incremento Usi di Ira (Lv. 6)", tipo: "Barbaro", categoria: "classe", livello: 6, tag: ["Ira", "Usi", "Lv. 6"], descrizione: "Usi dell'Ira per Riposo Lungo da 3 a 4 (più eventuale privilegio di 6° livello del Cammino)." },
    { nome: "Istinto Ferino", tipo: "Barbaro", categoria: "classe", livello: 7, tag: ["Iniziativa", "Ira", "Lv. 7"], descrizione: "Vantaggio all'Iniziativa; se Sorpreso puoi agire normalmente nel 1° turno entrando in Ira come prima azione (se non Incapacitato)." },
    { nome: "Balzo Istintivo (Opzione Tasha)", tipo: "Barbaro", categoria: "classe", livello: 7, tag: ["Mobilità", "Ira", "Lv. 7"], descrizione: "Quando entri in Ira con Azione Bonus, puoi muoverti fino a metà della tua velocità come parte della stessa Azione Bonus." },
    { nome: "Critico Brutale", tipo: "Barbaro", categoria: "classe", livello: 9, tag: ["Critico", "Danni", "Lv. 9-17"], descrizione: "Su Colpo Critico in mischia aggiungi +1 dado base dell'arma al Lv. 9, +2 dadi al Lv. 13, +3 dadi al Lv. 17 (1 singolo dado base per volta, es. 1d12 o 1d6)." },
    { nome: "Incremento Usi di Ira (Lv. 12)", tipo: "Barbaro", categoria: "classe", livello: 12, tag: ["Ira", "Usi", "Lv. 12"], descrizione: "Usi dell'Ira per Riposo Lungo da 4 a 5 (più ASI/Talento di 12° livello)." },
    { nome: "Privilegio di Sottoclasse (14° Livello)", tipo: "Barbaro", categoria: "classe", livello: 14, tag: ["Sottoclasse", "Lv. 14"], descrizione: "Sblocchi il privilegio avanzato di 14° livello del tuo Cammino Primordiale." },
    { nome: "Ira Persistente", tipo: "Barbaro", categoria: "classe", livello: 15, tag: ["Ira", "Durata", "Lv. 15"], descrizione: "L'Ira dura per tutti i 10 round (1 min) senza bisogno di attaccare o subire danni; termina solo se svieni/scendi a 0 PF o la interrompi volontariamente." },
    { nome: "Potenza Indomabile", tipo: "Barbaro", categoria: "classe", livello: 18, tag: ["Forza", "Prove", "Lv. 18"], descrizione: "Se il totale di una prova di Forza (dado + modificatori) è inferiore al tuo punteggio di Forza, lo sostituisci con il valore del punteggio di Forza." },
    { nome: "Campione Primordiale", tipo: "Barbaro", categoria: "classe", livello: 20, tag: ["Forza", "Costituzione", "Lv. 20"], descrizione: "FOR e COS +4 e limite massimo portato da 20 a 24 (+2 mod., +2 colpire/danni mischia FOR, +2 CA senza armatura, +40 PF massimi immediati) e usi dell'Ira illimitati." },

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

const progressioneBarbaroCompleta = [
    { livello: 1, ira: "2 usi (+2 danni)", privilegi: [
        { titolo: "Ira (Rage)", testo: "Azione Bonus: vantaggio prove/TS su Forza, +2 danni in mischia con Forza (1 volta per colpo), resistenza a contundenti/perforanti/taglienti. Dura 1 min (10 round); termina se non attacchi o subisci danni dal turno precedente, o con Azione Bonus. Niente incantesimi/concentrazione o armatura pesante. 2 usi (Riposo Lungo)." },
        { titolo: "Difesa Senza Armatura", testo: "CA = 10 + Mod. Destrezza + Mod. Costituzione (scudo consentito). Non funziona con alcuna armatura." },
        { titolo: "Competenza nelle Abilità", testo: "Scegli 2 abilità dalla lista di classe e aggiungi il Bonus di Competenza (+2 al Lv. 1, fino a +6 al Lv. 17)." }
    ]},
    { livello: 2, ira: "2 usi (+2 danni)", privilegi: [
        { titolo: "Attacco Irruento", testo: "Prima del primo attacco del turno (nessun costo): vantaggio su attacchi in mischia con Forza nel turno; chi ti attacca ha vantaggio fino all'inizio del tuo prossimo turno." },
        { titolo: "Percezione del Pericolo", testo: "Vantaggio nei TS su Destrezza contro effetti visibili (trappole, soffii, incantesimi). Non funziona se Accecato, Assordato o Incapacitato." }
    ]},
    { livello: 3, ira: "3 usi (+2 danni)", privilegi: [
        { titolo: "Scelta del Cammino Primordiale (Sottoclasse)", testo: "Scegli 1 dei 9 cammini e ottieni il privilegio base di 3° livello (scala ai Lv. 6, 10 e 14)." },
        { titolo: "Conoscenza Primordiale (Opzione Tasha)", testo: "1 abilità extra dalla lista di classe; in Ira puoi usare il Mod. Forza per Atletica, Intimidire, Percezione, Sopravvivenza o Addestrare Animali (Natura resta legata all'Intelligenza)." }
    ]},
    { livello: 4, ira: "3 usi (+2 danni)", privilegi: [
        { titolo: "Incremento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (limite naturale 20)." }
    ]},
    { livello: 5, ira: "3 usi (+2 danni)", privilegi: [
        { titolo: "Attacco Extra", testo: "Con l'azione di Attacco effettui 2 attacchi anziché 1 (non vale per Azione Bonus o Reazione)." },
        { titolo: "Movimento Veloce", testo: "Velocità di movimento +3 m (non funziona in armatura pesante)." }
    ]},
    { livello: 6, ira: "4 usi (+2 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira", testo: "Usi dell'Ira per Riposo Lungo da 3 a 4 (più eventuale privilegio di 6° livello del Cammino)." }
    ]},
    { livello: 7, ira: "4 usi (+2 danni)", privilegi: [
        { titolo: "Istinto Ferino", testo: "Vantaggio all'Iniziativa; se Sorpreso puoi agire normalmente nel 1° turno entrando in Ira come prima azione (se non Incapacitato)." },
        { titolo: "Balzo Istintivo (Opzione Tasha)", testo: "Quando entri in Ira con Azione Bonus, puoi muoverti fino a metà della tua velocità come parte della stessa Azione Bonus." }
    ]},
    { livello: 8, ira: "4 usi (+2 danni)", privilegi: [
        { titolo: "Incremento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento." }
    ]},
    { livello: 9, ira: "4 usi (+3 danni)", privilegi: [
        { titolo: "Critico Brutale (1 dado extra)", testo: "Su Colpo Critico in mischia aggiungi 1 singolo dado extra del dado base dell'arma usata (es. +1d12 su 1d12, +1d6 su 2d6)." }
    ]},
    { livello: 10, ira: "4 usi (+3 danni)", privilegi: [
        { titolo: "Privilegio di Sottoclasse (10° Livello)", testo: "Avanzamento/privilegio del Cammino Primordiale scelto (dove previsto)." }
    ]},
    { livello: 11, ira: "4 usi (+3 danni)", privilegi: [
        { titolo: "Avanzamento di Classe", testo: "Bonus di competenza e progressione verso il 12° livello." }
    ]},
    { livello: 12, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira", testo: "Usi dell'Ira per Riposo Lungo da 4 a 5." },
        { titolo: "Incremento dei Punteggi di Caratteristica / Talento", testo: "Stessa scelta dei livelli 4/8/16/19." }
    ]},
    { livello: 13, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Critico Brutale (2 dadi extra)", testo: "Su Colpo Critico in mischia aggiungi 2 dadi extra del dado base dell'arma usata." }
    ]},
    { livello: 14, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Privilegio di Sottoclasse (14° Livello)", testo: "Sblocchi il privilegio avanzato di 14° livello del tuo Cammino Primordiale." }
    ]},
    { livello: 15, ira: "5 usi (+3 danni)", privilegi: [
        { titolo: "Ira Persistente", testo: "L'Ira dura per tutti i 10 round (1 min) senza bisogno di attaccare o subire danni; termina solo se svieni/scendi a 0 PF o la interrompi volontariamente." }
    ]},
    { livello: 16, ira: "5 usi (+4 danni)", privilegi: [
        { titolo: "Incremento dei Punteggi di Caratteristica / Talento", testo: "Stessa scelta dei livelli 4/8/12/19 (e bonus danni Ira a +4)." }
    ]},
    { livello: 17, ira: "6 usi (+4 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira", testo: "Usi dell'Ira per Riposo Lungo da 5 a 6." },
        { titolo: "Critico Brutale (3 dadi extra)", testo: "Su Colpo Critico in mischia aggiungi 3 dadi extra del dado base dell'arma usata." }
    ]},
    { livello: 18, ira: "6 usi (+4 danni)", privilegi: [
        { titolo: "Potenza Indomabile", testo: "Se il totale di una prova di Forza (dado + modificatori) è inferiore al tuo punteggio di Forza, lo sostituisci con il valore del tuo punteggio di Forza." }
    ]},
    { livello: 19, ira: "6 usi (+4 danni)", privilegi: [
        { titolo: "Incremento dei Punteggi di Caratteristica / Talento", testo: "Stessa scelta dei livelli 4/8/12/16." }
    ]},
    { livello: 20, ira: "Infiniti (+4 danni)", privilegi: [
        { titolo: "Campione Primordiale", testo: "FOR e COS +4 e limite massimo portato da 20 a 24 (+2 mod., +2 colpire/danni mischia FOR, +2 CA senza armatura, +40 PF massimi immediati). Usi dell'Ira illimitati." }
    ]}
];

const zonaTrucchettiBardoHtml = `
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Come e quando si lanciano:</b> Salvo diversa indicazione richiedono <b>1 Azione</b> e si lanciano a volontà (<b>0 slot incantesimo</b>) in qualsiasi momento in cui puoi agire e non sei Incapacitato o Muto (se serve componente Verbale).<br>
        <b>Cosa è necessario:</b> Caratteristica da incantatore <b>Carisma</b> (CD TS = 8 + Comp. + Mod. CAR; tiro per colpire con incantesimo = Comp. + Mod. CAR), componenti indicate (<b>V</b> = Verbale, <b>S</b> = Somatica, <b>M</b> = Materiale senza costo indicato copribile da uno <b>strumento musicale o focus arcano</b> se impugnato/usato per lanciare, o mano libera per Somatica salvo regole del tavolo) e <b>Concentrazione</b> solo dove segnato.<br>
        <b>Scaling danni al livello totale del personaggio:</b> 1d al Lv. 1, 2d al Lv. 5, 3d al Lv. 11, 4d al Lv. 17.
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.45;">
        <li><b>Beffa Crudele:</b> 1 Azione | Richiede: V, creatura udibile entro 18 m | Durata: istantaneo (malus fino a fine prossimo turno del bersaglio) | Danni/Effetto: <b>1d4 danni psichici</b> (TS su Saggezza per negare tutto) e il bersaglio ha <b>Svantaggio</b> al prossimo tiro per colpire che effettua prima della fine del suo prossimo turno.</li>
        <li><b>Fiamma Sacra:</b> 1 Azione | Richiede: V, S, creatura visibile entro 18 m | Durata: istantaneo | Danni/Effetto: <b>1d8 danni radianti</b> (TS su Destrezza per negare; ignora copertura).</li>
        <li><b>Fiotto d'Acido:</b> 1 Azione | Richiede: V, S, 1 creatura o 2 creature entro 1,5 m l'una dall'altra entro 18 m | Durata: istantaneo | Danni/Effetto: <b>1d6 danni da acido</b> (TS su Destrezza per negare).</li>
        <li><b>Raggio di Gelo:</b> 1 Azione | Richiede: V, S, tiro per colpire a distanza con incantesimo entro 18 m | Durata: istantaneo (rallentamento fino all'inizio del tuo prossimo turno) | Danni/Effetto: <b>1d8 danni da freddo</b> e riduce la velocità del bersaglio di <b>3 m</b> fino all'inizio del tuo prossimo turno.</li>
        <li><b>Prestidigitazione:</b> 1 Azione | Richiede: V, S, entro 3 m | Durata: fino a 1 ora (effetti istantanei o a tempo) | Danni/Effetto: nessun danno; effetti sensoriali minori, accende/spegne piccole fiamme, pulisce/sporca oggetti fino a 30 cm, crea gingilli o marchi innocui (fino a 3 effetti attivi).</li>
        <li><b>Mano Magica:</b> 1 Azione | Richiede: V, S, entro 9 m | Durata: 1 minuto | Danni/Effetto: nessun danno; mano spettrale per manipolare oggetti o aprire porte/contenitori non chiusi a chiave (non può attaccare).</li>
        <li><b>Guida:</b> 1 Azione | Richiede: V, S, <b>Concentrazione</b>, 1 creatura consenziente a contatto | Durata: fino a 1 minuto | Danni/Effetto: nessun danno; il bersaglio può aggiungere <b>1d4</b> a una prova di caratteristica prima che l'incantesimo termini (consuma l'effetto).</li>
        <li><b>Luci Danzanti / Messaggio / Riparare:</b> 1 Azione | Richiede: V, S, M (o V, S) | Durata: fino a 1 min con Concentrazione (<i>Luci Danzanti</i>), 1 round (<i>Messaggio</i>) o istantaneo (<i>Riparare</i>) | Danni/Effetto: nessun danno; luci/illusione (<i>Luci Danzanti</i>), sussurro a 1 creatura entro 36 m con Reazione di risposta (<i>Messaggio</i>), oppure ripara una rottura/strappo in un oggetto entro 30 cm (<i>Riparare</i>).</li>
    </ul>
`;

const zonaIncantesimiBardoHtml = `
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Come e quando si lanciano:</b> Richiedono <b>1 Azione</b> (o <b>1 Azione Bonus</b> dove indicato), la spesa di uno <b>slot incantesimo</b> di livello pari o superiore all'incantesimo (oppure <b>Rituale</b>: +10 minuti e <b>0 slot</b> per incantesimi da Bardo conosciuti con tag Rituale).<br>
        <b>Cosa è necessario:</b> Caratteristica <b>Carisma</b> (CD TS = 8 + Comp. + Mod. CAR; tiro per colpire con incantesimo = Comp. + Mod. CAR), componenti <b>V / S / M</b> (uno <b>strumento musicale o focus arcano</b> può sostituire componenti materiali prive di costo o consumi specifici) e <b>Concentrazione</b> solo dove indicato (puoi concentrarti su un solo incantesimo alla volta).
    </p>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">1° Livello (Slot 1°+)</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Parola Guaritrice:</b> Azione Bonus | V, creatura visibile entro 18 m | Durata: istantaneo | Cura <b>1d4 + Mod. CAR PF</b>; <b>+1d4 PF</b> per ogni livello di slot sopra il 1°.</li>
                <li><b>Cura Ferite:</b> 1 Azione | V, S, a contatto | Durata: istantaneo | Cura <b>1d8 + Mod. CAR PF</b>; <b>+1d8 PF</b> per ogni livello di slot sopra il 1°.</li>
                <li><b>Risata Incontenibile di Tasha:</b> 1 Azione | V, S, M, <b>Concentrazione</b>, entro 9 m | Durata: fino a 1 minuto | Nessun danno; TS su Saggezza o bersaglio cade <b>Prono</b> e <b>Incapacitato</b> da risate (ripete il TS a fine turno o quando subisce danni).</li>
                <li><b>Dardo Sussurrante:</b> 1 Azione | V, 1 creatura entro 18 m | Durata: istantaneo | <b>3d6 danni psichici</b> (TS Costituzione per dimezzare) e se fallisce non può fare Reazioni fino al suo prossimo turno; <b>+1d6 danni</b> per slot sopra il 1°.</li>
                <li><b>Onda Tonante:</b> 1 Azione | V, S, cubo di 4,5 m originato da te | Durata: istantaneo | <b>2d8 danni da tuono</b> e spinta di 3 m (TS Costituzione per dimezzare danni e negare spinta); <b>+1d8 danni</b> per slot sopra il 1°.</li>
                <li><b>Identificare / Linguaggi / Camuffare Sé / Ritirata Strategica:</b> 1 Azione (o Rituale dove applicabile) | V, S, M | Durata: istantaneo (<i>Identificare</i>), 1 ora (<i>Linguaggi</i> / <i>Camuffare Sé</i>) o fino a 10 min con <b>Concentrazione</b> (<i>Ritirata Strategica</i>: Azione Bonus per Scatto) | Nessun danno; nessun aumento di danno con slot superiori.</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">2° Livello (Slot 2°+)</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Frantumare:</b> 1 Azione | V, S, M, raggio di 3 m entro 18 m | Durata: istantaneo | <b>3d8 danni da tuono</b> (TS Costituzione per dimezzare); <b>+1d8 danni</b> per slot sopra il 2°.</li>
                <li><b>Immobilizza Persona:</b> 1 Azione | V, S, M, <b>Concentrazione</b>, 1 Umanoide entro 18 m | Durata: fino a 1 minuto | Nessun danno; TS Saggezza o bersaglio resta <b>Paralizzato</b> (ripete il TS a fine turno); <b>+1 Umanoide</b> per slot sopra il 2°.</li>
                <li><b>Invisibilità:</b> 1 Azione | V, S, M, <b>Concentrazione</b>, a contatto | Durata: fino a 1 ora | Nessun danno; bersaglio <b>Invisibile</b> finché non attacca o lancia incantesimi; <b>+1 bersaglio</b> per slot sopra il 2°.</li>
                <li><b>Ristorare Inferiore:</b> 1 Azione | V, S, a contatto | Durata: istantaneo | Nessun danno; rimuove Accecato, Assordato, Paralizzato, Avvelenato o malattia minore.</li>
                <li><b>Suggestione / Scassinare / Calmare Emozioni / Vedere Invisibilità:</b> 1 Azione | V, S, M | Durata: fino a 8 ore con <b>Concentrazione</b> (<i>Suggestione</i>), istantaneo (<i>Scassinare</i>), fino a 1 min con <b>Concentrazione</b> (<i>Calmare Emozioni</i>) o 1 ora (<i>Vedere Invisibilità</i>) | Nessun danno; nessun aumento di danno.</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">3° Livello (Slot 3°+)</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>Ipnosi:</b> 1 Azione | V, S, cubo di 9 m entro 36 m | Durata: fino a 1 minuto | Nessun danno; TS Saggezza o creature restano <b>Affascinate</b> e <b>Incapacitate</b> con velocità 0 finché non subiscono danni o vengono scosse con 1 Azione.</li>
                <li><b>Dissolvi Magie:</b> 1 Azione | V, S, creatura/oggetto/effetto magico entro 36 m | Durata: istantaneo | Nessun danno; termina incantesimi attivi (prova di caratteristica con Carisma se livello incantesimo &gt; slot usato).</li>
                <li><b>Parola Guaritrice di Massa:</b> Azione Bonus | V, fino a 6 creature visibili entro 18 m | Durata: istantaneo | Cura <b>1d4 + Mod. CAR PF</b> ciascuna; <b>+1d4 PF</b> per slot sopra il 3°.</li>
                <li><b>Scena Maggiore / Volare / Glifo di Interdizione / Capacità di Comprensione:</b> 1 Azione (10 min per <i>Glifo di Interdizione</i>) | V, S, M | Durata: fino a 10 min con <b>Concentrazione</b> (<i>Volare</i>: velocità volo 18 m; <b>+1 creatura</b> per slot sopra il 3°), fino a dissoluzione (<i>Scena Maggiore</i> / <i>Glifo</i>) o 1 ora (<i>Capacità di Comprensione</i>).</li>
            </ul>
        </div>
        <div style="background: #1a1a1a; padding: 8px; border-radius: 5px; border: 1px solid #333;">
            <b style="color: #66ccff;">4° Livello e Oltre (Slot 4°–9°)</b>
            <ul style="margin: 5px 0 0 16px; padding: 0;">
                <li><b>4° Livello — Polimorfismo / Libertà di Movimento / Porta Dimensionale / Compulsion / Svanire:</b> 1 Azione | V, S, M | Durata: fino a 1 ora con <b>Concentrazione</b> (<i>Polimorfismo</i> / <i>Compulsion</i>), 1 ora (<i>Libertà di Movimento</i>), fino a 1 min con <b>Concentrazione</b> (<i>Svanire</i>) o istantaneo (<i>Porta Dimensionale</i> fino a 150 m; <b>+1 creatura</b> taglia Media o inferiore per slot sopra il 4°).</li>
                <li><b>5° Livello — Animare Oggetti / Sinapsi Statica / Cura Ferite di Massa / Ristorazione Maggiore / Scry:</b> 1 Azione (10 min per <i>Scry</i>) | V, S, M | Durata: fino a 1 min con <b>Concentrazione</b> (<i>Animare Oggetti</i>), istantaneo (<i>Sinapsi Statica</i>: <b>8d6 danni psichici</b>, TS Intelligenza per dimezzare, e -1d6 ai tiri per 10 min; <i>Cura Ferite di Massa</i>: <b>3d8 + Mod. CAR PF</b> a fino a 6 creature entro 18 m, <b>+1d8 PF</b> per slot sopra il 5°; <i>Ristorazione Maggiore</i>).</li>
                <li><b>6°–9° Livello — Segreti Magici & Incantesimi Alti:</b> Richiedono slot del livello corrispondente (6°–9°), componenti V/S/M e rispettano la propria durata/Concentrazione (es. <i>Danza Irresistibile di Otto</i> [6°], <i>Teletrasporto</i> [7°], <i>Dominare Mostri</i> [8°], <i>Parola del Potere Uccidere</i> / <i>Metamorfosi Vera</i> [9°]).</li>
            </ul>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBardoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.45;">
        <b style="color: #d68fff; font-size: 13px;">Vantaggi & Regole Chiave del Bardo</b>
        <ul style="margin: 5px 0 0 18px; padding: 0;">
            <li><b>Ispirazione Bardica (Lv. 1+):</b> Azione Bonus, 1 creatura entro 18 m che può sentirti (non te stesso). Dura 10 min; aggiunge il dado d'ispirazione (1d6 al Lv. 1, 1d8 al Lv. 5, 1d10 al Lv. 10, 1d12 al Lv. 15) a 1 prova di caratteristica, tiro per colpire o TS dopo il tiro del d20 (prima dell'esito). Usi = Mod. CAR (min. 1) per Riposo Lungo; dal Lv. 5 (<i>Ispirazione Fontana</i>) ricarica anche a Riposo Breve; dal Lv. 20 (<i>Ispirazione Inesauribile</i>) recupera 1 uso tirando Iniziativa se è a 0.</li>
            <li><b>Tuttofare (Lv. 2):</b> +metà Bonus di Competenza (arrotondata per difetto) alle prove di caratteristica senza già Bonus di Competenza (inclusa Iniziativa).</li>
            <li><b>Canto di Riposo (Lv. 2+):</b> A Riposo Breve, +1d6 PF extra (scala a +1d8 al Lv. 9, +1d10 al Lv. 13, +1d12 al Lv. 17) quando tu o alleati che sentono spendete Dadi Vita (1 volta/creatura per Riposo Breve, 0 slot).</li>
            <li><b>Competenza / Expertise (Lv. 3 & Lv. 10):</b> Raddoppia il Bonus di Competenza su 2 abilità già competenti (o 1 abilità + strumenti da ladro se competente) al Lv. 3, e su altre 2 abilità/strumenti al Lv. 10.</li>
            <li><b>Controastuzia (Lv. 6):</b> Con 1 Azione fino alla fine del tuo prossimo turno (termina se Incapacitato o Muto): tu e alleati entro 9 m che possono sentirti avete Vantaggio ai TS contro Spaventato e Affascinato.</li>
            <li><b>Segreti Magici (Lv. 10, 14, 17):</b> Impara 2 incantesimi da qualsiasi lista di classe al Lv. 10, altri 2 al Lv. 14 e altri 2 al Lv. 17 (lancabili con i tuoi slot e Carisma).</li>
        </ul>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #66ccff;">1. Collegio della Sapienza (Lore)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3 — Bonus Competenze & Parole Taglienti:</b> Competenza in 3 abilità a scelta. Con Reazione (quando una creatura visibile entro 18 m fa un tiro per colpire, una prova di caratteristica o un tiro per i danni), spendi 1 uso di Ispirazione Bardica e sottrai il dado d'ispirazione dal tiro della creatura (per i danni vale solo se l'attacco ha già colpito).</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6 — Segreti Magici Aggiuntivi:</b> Impara 2 incantesimi a scelta da qualsiasi lista di classe (fino al 3° livello o di livello lancabile); contano come incantesimi da Bardo.</p>
            <p style="margin: 0;"><b>Lv. 14 — Abilità Impareggiabile:</b> Quando fai una prova di caratteristica (attacco, prova o TS) senza ottenere il risultato desiderato, puoi spendere 1 uso di Ispirazione Bardica e aggiungere il dado al tiro (anche dopo il tiro, prima di sapere se è successo o fallimento).</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff9900;">2. Collegio del Valore (Valor)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3 — Competenze Marziali & Ispirazione in Combattimento:</b> Competenza in armature medie, scudi e armi da guerra. Chi ha la tua Ispirazione Bardica può aggiungere il dado anche a un tiro per i danni con arma oppure usare la Reazione (quando subisce danni) per aggiungere il dado alla propria CA contro quell'attacco.</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6 — Attacco Extra:</b> Quando usi l'azione di Attacco nel tuo turno, puoi fare 2 attacchi anziché 1.</p>
            <p style="margin: 0;"><b>Lv. 14 — Magia da Battaglia:</b> Quando usi l'Azione per lanciare un incantesimo da Bardo, puoi fare 1 attacco con arma come Azione Bonus nello stesso turno.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #7bed9f;">3. Collegio della Spada (Swords)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3 — Competenze, Stile di Combattimento & Fioriture:</b> Competenza in armature medie e scimitarra; scegli <i>Duellare</i> (+2 danni con arma a una mano e nessuna arma nell'altra) o <i>Combattimento con Due Armi</i> (+Mod. CAR ai danni dell'attacco bonus con arma leggera). Usando l'azione di Attacco, velocità +3 m fino a fine turno e, colpendo con un'arma, puoi spendere 1 uso di Ispirazione Bardica per attivare una Fioritura (senza costo extra di azione): <i>Difensiva</i> (+dado CA fino all'inizio del prossimo turno e +dado danni); <i>Mobile</i> (+dado danni, spingi creatura Grande o inferiore fino a 1,5 m + dado in metri e Reazione per muoverti verso di lei); <i>Fendente</i> (+dado danni e danni pari al dado a 1 creatura scelta entro 1,5 m dal bersaglio).</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6 — Attacco Extra:</b> 2 attacchi quando usi l'azione di Attacco.</p>
            <p style="margin: 0;"><b>Lv. 14 — Fioritura Maestosa:</b> Puoi usare le Fioriture senza consumare usi di Ispirazione Bardica tirando 1d6 al posto del dado d'ispirazione normale (oppure usare il dado normale).</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ffcc00;">4. Collegio dell'Eloquenza (Eloquence)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3 — Argento sulla Lingua & Parole Inquietanti:</b> <i>Argento sulla Lingua:</i> su Persuasione e Inganno, d20 &le; 9 vale 10 prima dei modificatori. <i>Parole Inquietanti:</i> Azione Bonus + 1 uso di Ispirazione Bardica su 1 creatura visibile entro 18 m; sottrae il dado al suo prossimo TS effettuato prima dell'inizio del tuo prossimo turno.</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6 — Linguaggio Universale & Carisma Inarrestabile:</b> <i>Linguaggio Universale:</i> ti fai capire da qualsiasi creatura che comprenda almeno una lingua (durata 1 ora, usi pari a Mod. CAR per Riposo Lungo). <i>Carisma Inarrestabile:</i> quando una creatura usa il tuo dado d'ispirazione su un tiro/TS senza cambiare l'esito, recuperi l'uso del dado (fino a Mod. CAR volte per Riposo Lungo).</p>
            <p style="margin: 0;"><b>Lv. 14 — Forza Contagiosa:</b> Quando una creatura usa il tuo dado d'ispirazione su tiro per colpire, prova o TS e riesce, puoi dare 1 dado d'ispirazione (1d6) gratuitamente a un'altra creatura entro 18 m (0 usi spesi, fino a Mod. CAR volte per Riposo Lungo).</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #d68fff;">5. Collegio del Crepuscolo (Whispers / Ombra)</h5>
            <p style="margin: 0 0 5px 0;"><b>Lv. 3 — Lame Psichiche & Parole di Terrore:</b> <i>Lame Psichiche:</i> colpendo con un'arma (1 volta/turno), spendi 1 uso di Ispirazione Bardica per <b>2d6 danni psichici extra</b> (scala a 3d6 al Lv. 5, 5d6 al Lv. 10, 8d6 al Lv. 15). <i>Parole di Terrore:</i> parlando da solo con una creatura per almeno 1 minuto, TS Saggezza contro la tua CD o resta <b>Spaventata</b> da te per 1 ora (termina se attaccata o se subisce danni).</p>
            <p style="margin: 0 0 5px 0;"><b>Lv. 6 — Mantello di Ombre:</b> Con 1 Azione (o Reazione vicino a una creatura che muore entro 1,5 m) catturi l'ombra/essenza per assumere un aspetto simile/camuffarti o muoverti nell'ombra con Vantaggio a Furtività e Inganno (durata 1 ora o fino a fine riposo; 1 uso per Riposo Breve o Lungo).</p>
            <p style="margin: 0;"><b>Lv. 14 — Proiezione di Ombra:</b> 1 volta per Riposo Lungo (dura 1 minuto, 1 Azione): forma d'ombra parzialmente incorporea con resistenza ai danni contundenti, perforanti e taglienti non magici e capacità di passare attraverso spazi stretti o creature.</p>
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

const zonaSottoclassiEVantaggiBarbaroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.45;">
        <b style="color: #ff7675; font-size: 13px;">Vantaggi & Regole Chiave del Barbaro</b>
        <ul style="margin: 5px 0 0 18px; padding: 0;">
            <li><b>Ira (Lv. 1+):</b> Azione Bonus; vantaggio prove/TS su Forza, +2 danni in mischia con Forza (+3 al Lv. 9, +4 al Lv. 16, 1 volta per colpo), resistenza a contundenti/perforanti/taglienti. Dura 1 min (10 round); termina se non attacchi o subisci danni dal turno precedente (salvo <i>Ira Persistente</i> al Lv. 15). Niente incantesimi/concentrazione o armatura pesante.</li>
            <li><b>Difesa Senza Armatura (Lv. 1):</b> CA = 10 + Mod. Destrezza + Mod. Costituzione (scudo ammesso; nessuna armatura).</li>
            <li><b>Attacco Irruento (Lv. 2):</b> Vantaggio su attacchi in mischia con Forza nel turno; i nemici hanno vantaggio contro di te fino all'inizio del tuo prossimo turno.</li>
            <li><b>Percezione del Pericolo (Lv. 2):</b> Vantaggio nei TS su Destrezza contro minacce visibili (non attivo se Accecato, Assordato o Incapacitato).</li>
            <li><b>Conoscenza Primordiale (Lv. 3, Tasha) & Balzo Istintivo (Lv. 7, Tasha):</b> 1 abilità extra e Mod. Forza su Atletica, Intimidire, Percezione, Sopravvivenza o Addestrare Animali in Ira; ingresso in Ira con Azione Bonus consente movimento fino a metà velocità.</li>
            <li><b>Istinto Ferino (Lv. 7), Critico Brutale (Lv. 9/13/17), Ira Persistente (Lv. 15), Potenza Indomabile (Lv. 18) & Campione Primordiale (Lv. 20):</b> Vantaggio Iniziativa e azione in sorpresa entrando in Ira; +1/+2/+3 dadi base arma sui critici in mischia; durata piena 10 round; sostituzione prove Forza col punteggio Forza; al Lv. 20 FOR/COS +4 (max 24, +2 mod., +2 colpire/danni mischia FOR, +2 CA base, +40 PF max) e Ire infinite.</li>
        </ul>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.4;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff7675;">1. Cammino del Berserker</h5>
            <p style="margin: 0 0 5px 0;"><b>Frenesia (Lv. 3):</b> In Ira puoi fare 1 attacco in mischia con arma come Azione Bonus in ogni turno successivo a quello di attivazione. A fine Ira subisci 1 livello di affaticamento (rimosso con Riposo Lungo).</p>
            <p style="margin: 0 0 5px 0;"><b>Ira Sconsiderata / Senza Paura (Lv. 6):</b> Durante l'Ira sei immune ad Affascinato e Spaventato (gli stati preesistenti vengono sospesi per la durata dell'Ira e riprendono se l'Ira finisce prima della loro scadenza).</p>
            <p style="margin: 0;"><b>Ritorsione (Lv. 14):</b> Quando subisci danni da una creatura entro 1,5 m, puoi usare la Reazione (1 volta/round) per fare 1 attacco in mischia con arma contro di lei.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ff9900;">2. Cammino del Guerriero Totemico</h5>
            <p style="margin: 0 0 5px 0;"><b>Totem Spirituale (Lv. 3):</b> Animale totemico con bonus in Ira (es. <i>Orso</i>: resistenza a tutti i danni tranne psichici; inoltre <i>Aquila</i>, <i>Lupo</i>, <i>Alce</i> o <i>Tigre</i>).</p>
            <p style="margin: 0 0 5px 0;"><b>Aspetto della Bestia (Lv. 6 — 1 opzione permanente):</b> <i>Orso:</i> x2 capacità di carico + vantaggio prove Forza per spingere/sollevare/tirare/spezzare; <i>Aquila:</i> vista nitida fino a 1 km, niente svantaggio Percezione visiva in penombra; <i>Lupo:</i> tracciamento a passo veloce e Furtività a velocità normale; <i>Alce:</i> x2 velocità di viaggio a piedi del gruppo (se cosciente/non incapacitato); <i>Tigre:</i> competenza in 2 tra Atletica, Acrobazia, Furtività e Sopravvivenza.</p>
            <p style="margin: 0;"><b>Sintonia Totemica (Lv. 14 — in Ira, 1 opzione):</b> <i>Orso:</i> svantaggio ai nemici entro 1,5 m verso bersagli diversi da te (o altro barbaro con il privilegio); <i>Aquila:</i> velocità di volo pari a quella a piedi (cadi se termini il turno in aria senza appoggio); <i>Lupo:</i> con colpo in mischia su Grande o inferiore, Azione Bonus per farla cadere A Terra; <i>Alce:</i> almeno 6 m in linea retta prima di colpire + Azione Bonus per travolgere (TS Forza, 1d12 + Mod. FOR contundenti e A Terra se fallisce); <i>Tigre:</i> almeno 6 m in linea retta prima di un attacco in mischia per 1 attacco in mischia extra come Azione Bonus.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #66ccff;">3. Cammino del Guardiano Ancestrale</h5>
            <p style="margin: 0 0 5px 0;"><b>Protettori Ancestrali (Lv. 3):</b> In Ira, il primo bersaglio colpito nel turno ha svantaggio contro bersagli diversi da te fino all'inizio del tuo prossimo turno, e i bersagli diversi da te hanno resistenza ai danni di quel nemico.</p>
            <p style="margin: 0 0 5px 0;"><b>Scudo Spirituale (Lv. 6):</b> In Ira, quando un alleato visibile entro 9 m subisce danni, con Reazione riduci quei danni di 2d6 (non su te stesso).</p>
            <p style="margin: 0;"><b>Antenati Vendicativi (Lv. 14):</b> Quando usi <i>Scudo Spirituale</i> con Reazione, l'attaccante subisce danni da forza pari ai danni prevenuti.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #7bed9f;">4. Cammino dell'Araldo delle Tempeste</h5>
            <p style="margin: 0 0 5px 0;"><b>Aura della Tempesta (Lv. 3):</b> In Ira emani un'aura di 3 m legata all'ambiente (es. <i>Tundra</i>: all'attivazione o come Azione Bonus nei turni successivi, 2 danni da freddo a creatura scelta nell'aura al Lv. 3, scalando ai livelli superiori).</p>
            <p style="margin: 0 0 5px 0;"><b>Anima della Tempesta (Lv. 6 — 1 ambiente permanente, anche fuori dall'Ira):</b> <i>Deserto:</i> resistenza fuoco + 1 Azione per incendiare un oggetto non indossato/trasportato toccato; <i>Mare:</i> resistenza fulmine + respirare sott'acqua e velocità nuoto 9 m; <i>Tundra:</i> resistenza freddo + 1 Azione per congelare un cubo d'acqua non occupato di 1,5 m per 1 ora.</p>
            <p style="margin: 0;"><b>Rabbia della Tempesta (Lv. 14 — in Ira):</b> <i>Deserto:</i> colpito in mischia entro 1,5 m, con Reazione TS Destrezza (CD 8 + Comp. + Mod. COS) o danni da fuoco pari a metà livello Barbaro (es. 7 al Lv. 14); <i>Mare:</i> colpo in mischia nel turno, con Reazione TS Forza o bersaglio A Terra; <i>Tundra:</i> attivando/usando l'Aura (Azione Bonus), 1 creatura entro 3 m con TS Forza fallito ha velocità 0 fino all'inizio del tuo prossimo turno.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #ffcc00;">5. Cammino dello Zelota</h5>
            <p style="margin: 0 0 5px 0;"><b>Furia Divina (Lv. 3):</b> In Ira, il primo bersaglio colpito nel turno con un'arma subisce 1d6 + metà livello Barbaro danni extra (radianti o necrotici, scelti alla creazione).</p>
            <p style="margin: 0 0 5px 0;"><b>Focalizzazione Fanatica (Lv. 6):</b> Se fallisci un TS in Ira, puoi ritirare il d20 e usare il secondo risultato (1 volta per Ira; si ricarica uscendo e rientrando in Ira).</p>
            <p style="margin: 0;"><b>Rabbia Oltre la Morte (Lv. 14):</b> Scendere a 0 PF in Ira non ti fa svenire né ti rende Incapacitato (fallimenti ai TS morte restano se subisci danni a 0 PF). Muori solo se sei ancora a 0 PF quando termina l'Ira (se ricevi almeno 1 PF di cura prima, sopravvivi).</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #c586c0;">6. Cammino della Magia Selvaggia</h5>
            <p style="margin: 0 0 5px 0;"><b>Aumento Selvaggio / Ira Instabile (Lv. 3):</b> Entrando in Ira tiri 1d8 (e con <i>Ira Instabile</i> — 1 Azione, usi = Bonus Competenza per Riposo Lungo — puoi attivare/cambiare effetto): 1) esplosione luminosa (danni radianti in 1,5 m, TS Costituzione); 2) teletrasporto fino a 9 m con Azione Bonus; 3) aura che infligge danni/cura a fine turno; 4) arma luminosa (danni forza, proprietà Leggera/Lancio 6/18 m); 5) proiezione protettiva (danni forza a chi ti colpisce); 6) ostacolo/tentacoli arcani in 3 m (terreno difficile); 7) impulso/dardo magico a distanza; 8) resistenza casuale o scintilla arcana. Dura per l'Ira (o per quanto indicato dall'effetto).</p>
            <p style="margin: 0 0 5px 0;"><b>Infusione Magica (Lv. 6):</b> Con 1 Azione tocchi te o una creatura (usi = Bonus Competenza per Riposo Lungo): <i>Opzione A:</i> +1d3 a prove di caratteristica e tiri per colpire per 10 min; <i>Opzione B:</i> recupera 1 slot incantesimo speso di livello pari a 1d3.</p>
            <p style="margin: 0;"><b>Aumento Controllato (Lv. 14):</b> Sulla tabella tiri 2d8 e scegli quale risultato applicare; se i due dadi mostrano lo stesso numero, scegli qualsiasi effetto da 1 a 8.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #569cd6;">7. Cammino della Bestia</h5>
            <p style="margin: 0 0 5px 0;"><b>Forma Bestiale (Lv. 3):</b> Entrando in Ira manifesti un'arma naturale (mischia con Forza, dura per l'Ira): <i>Morso</i> (1d8 perforanti + recuperi PF = Mod. COS se sotto metà PF, 1/turno), <i>Artigli</i> (1d6 taglienti + 1 attacco extra con Artiglio nella stessa azione, 1/turno) o <i>Coda</i> (1d8 perforanti, portata 3 m + Reazione +1d8 CA contro un colpo che ti colpisce).</p>
            <p style="margin: 0 0 5px 0;"><b>Anima Bestiale (Lv. 6):</b> Armi naturali magiche; a Riposo Breve o Lungo scegli 1 adattamento: nuoto pari a velocità + respirazione sott'acqua, scalata pari a velocità + pareti/soffitti senza prove, oppure salto con prova Atletica sommata in metri alla distanza.</p>
            <p style="margin: 0;"><b>Richiamo della Caccia (Lv. 14):</b> Entrando in Ira scegli fino a Mod. COS alleati (min. 1) entro 9 m (usi = Bonus Competenza per Riposo Lungo): +10 PF temp. e +1d6 danni extra 1/turno finché hanno quei PF temp.; ottieni +5 PF temp. immediati per ogni alleato che accetta.</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #dcdcaa;">8. Cammino del Gigante</h5>
            <p style="margin: 0 0 5px 0;"><b>Miglioramento della Stazza (Lv. 3):</b> Entrando in Ira (se c'è spazio) taglia Grande, portata attacchi in mischia +1,5 m e puoi lanciare creature Piccole o Medie: tiro per colpire a distanza con Forza (o TS su Forza contro CD 8 + Comp. + Mod. FOR), gittata fino a 9 m, infligge 1d6 + Mod. FOR danni contundenti e lascia il bersaglio Prono se colpito/fallisce.</p>
            <p style="margin: 0 0 5px 0;"><b>Elemento Elementale (Lv. 6):</b> Entrando in Ira o con Azione Bonus in Ira, infondi l'arma con Acido, Freddo, Fuoco, Fulmine o Tuono: +1d6 danni extra del tipo scelto e Lancio (6/18 m) con ritorno immediato in mano dopo un attacco a distanza.</p>
            <p style="margin: 0;"><b>Colosso Infuriato (Lv. 14):</b> In Ira (se c'è spazio): taglia Enorme, portata attacchi +3 m totali, danno extra di <i>Elemento Elementale</i> a 2d6 e lancio di creature fino alla taglia Grande (fino a 18 m, 2d6 + Mod. FOR danni contundenti e Prono).</p>
        </div>

        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 5px 0; color: #f44747;">9. Cammino del Nano da Mischia / Maglio (Battlerager)</h5>
            <p style="margin: 0 0 5px 0;"><b>Armatura Chiodata (Lv. 3):</b> Ottieni/indossi un'armatura media chiodata speciale; in Ira con l'azione di Attacco puoi fare 1 attacco in mischia con le punte dell'armatura come Azione Bonus (1d4 + Mod. FOR perforanti, con Forza per colpire e danni).</p>
            <p style="margin: 0 0 5px 0;"><b>Abbandono Sconsiderato (Lv. 6):</b> Usando <i>Attacco Irruento</i> in Ira ottieni PF temporanei pari a Mod. Costituzione (min. 1), che svaniscono al termine dell'Ira.</p>
            <p style="margin: 0;"><b>Ritorsione Chiodata (Lv. 14):</b> Indossando l'armatura chiodata in Ira, se una creatura entro 1,5 m ti colpisce in mischia subisce 3 danni perforanti fissi.</p>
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

    const progressioneBardoHtml = progressioneBardoCompleta.map(step => `
        <div class="blocco-livello-bardo" style="background: #252525; border: 1px solid #444; border-left: 4px solid #d68fff; border-radius: 6px; padding: 10px 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                <strong style="color: #d68fff; font-size: 14px;">Livello ${step.livello}</strong>
                <span style="font-size: 11px; background: #383838; color: #66ccff; padding: 2px 7px; border-radius: 4px;">${step.slot}</span>
            </div>
            ${step.privilegi.map(p => `
                <div style="font-size: 12px; line-height: 1.4; margin-top: 4px;">
                    <b style="color: #e4b5ff;">${p.titolo}:</b> <span>${p.testo}</span>
                </div>
            `).join('')}
        </div>
    `).join('');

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

    const progressioneBarbaroHtml = progressioneBarbaroCompleta.map(step => `
        <div class="blocco-livello-barbaro" style="background: #252525; border: 1px solid #444; border-left: 4px solid #ff7675; border-radius: 6px; padding: 10px 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                <strong style="color: #ff7675; font-size: 14px;">Livello ${step.livello}</strong>
                <span style="font-size: 11px; background: #383838; color: #ffcc00; padding: 2px 7px; border-radius: 4px;">Ira: ${step.ira}</span>
            </div>
            ${step.privilegi.map(p => `
                <div style="font-size: 12px; line-height: 1.4; margin-top: 4px;">
                    <b style="color: #ff9999;">${p.titolo}:</b> <span>${p.testo}</span>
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

        <!-- RIQUADRO CLASSE: BARDO -->
        <section id="sezione-bardo-principale" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #d68fff; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #d68fff; background: #261a2e; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #d68fff; font-size: 15px;">classe: Bardo</span>
            </div>

            <div style="border: 2px solid #7bed9f; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #7bed9f; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #7bed9f; font-size: 13px;">
                    trucchetti
                </div>
                <div id="zona-trucchetti-bardo">
                    ${zonaTrucchettiBardoHtml}
                </div>
            </div>

            <div style="border: 2px solid #66ccff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #66ccff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #66ccff; font-size: 13px;">
                    incantesimi
                </div>
                <div id="zona-incantesimi-bardo">
                    ${zonaIncantesimiBardoHtml}
                </div>
            </div>

            <div style="border: 2px solid #d68fff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #d68fff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #d68fff; font-size: 13px;">
                    progressione livelli
                </div>
                <div id="zona-livelli-bardo" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${progressioneBardoHtml}
                </div>
            </div>

            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">
                    sottoclassi e vanatggi
                </div>
                <div id="zona-sottoclassi-bardo">
                    ${zonaSottoclassiEVantaggiBardoHtml}
                </div>
            </div>
        </section>

        <!-- RIQUADRO CLASSE: ARTEFICE -->
        <section id="sezione-artefice-principale" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #ffcc00; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ffcc00; background: #292412; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ffcc00; font-size: 15px;">classe: Artefice</span>
            </div>

            <div style="border: 2px solid #7bed9f; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #7bed9f; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #7bed9f; font-size: 13px;">
                    trucchetti
                </div>
                <div id="zona-trucchetti-artefice">
                    ${zonaTrucchettiArteficeHtml}
                </div>
            </div>

            <div style="border: 2px solid #66ccff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #66ccff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #66ccff; font-size: 13px;">
                    incantesimi
                </div>
                <div id="zona-incantesimi-artefice">
                    ${zonaIncantesimiArteficeHtml}
                </div>
            </div>

            <div style="border: 2px solid #ffcc00; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ffcc00; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ffcc00; font-size: 13px;">
                    progressione livelli
                </div>
                <div id="zona-livelli-artefice" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${progressioneArteficeHtml}
                </div>
            </div>

            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">
                    sottoclassi e vanatggi
                </div>
                <div id="zona-sottoclassi-artefice">
                    ${zonaSottoclassiEVantaggiArteficeHtml}
                </div>
            </div>
        </section>

        <!-- RIQUADRO CLASSE: BARBARO -->
        <section id="sezione-barbaro-esempio" style="margin-bottom: 22px; background: #1e1e1e; border: 2px solid #ff7675; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ff7675; background: #2a1919; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ff7675; font-size: 15px;">classe: Barbaro</span>
            </div>

            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">
                    trucchetti
                </div>
                <div id="zona-trucchetti-barbaro" style="font-size: 12px; color: #aaa;">Nessun trucchetto base per la classe Barbaro (salvo talenti, oggetti o regole del tavolo).</div>
            </div>

            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">
                    incantesimi
                </div>
                <div id="zona-incantesimi-barbaro" style="font-size: 12px; color: #aaa;">Nessun incantesimo base per la classe Barbaro (non puoi lanciare incantesimi né mantenere la concentrazione mentre sei in Ira).</div>
            </div>

            <div style="border: 2px solid #ff7675; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff7675; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff7675; font-size: 13px;">
                    progressione livelli
                </div>
                <div id="zona-livelli-barbaro" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${progressioneBarbaroHtml}
                </div>
            </div>

            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">
                    sottoclassi e vanatggi
                </div>
                <div id="zona-sottoclassi-barbaro">
                    ${zonaSottoclassiEVantaggiBarbaroHtml}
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
    const sezioneBardo = document.getElementById('sezione-bardo-principale');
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

        if (sezioneBardo) {
            const mostraBardo = (testoClasse === "" && testoRazza === "") || testoClasse.includes("bardo");
            sezioneBardo.style.display = mostraBardo ? "block" : "none";
        }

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
