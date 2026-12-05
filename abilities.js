// abilities.js - Gestisce la schermata delle abilità con struttura a zone per classe, tag e filtri Classe/Razza

const databaseAbilita = [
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
