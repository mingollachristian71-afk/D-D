// abilities.js - Gestisce la schermata delle abilità con struttura a zone per classe e filtri Classe/Razza

const ORDINE_CLASSI = [
    "Artefice",
    "Barbaro",
    "Bardo",
    "Chierico",
    "Druido",
    "Evocatore",
    "Guerriero",
    "Ladro",
    "Mago",
    "Monaco",
    "Oracolo",
    "Paladino",
    "Ranger",
    "Stregone",
    "Warlock"
];

const databaseAbilita = [
    // --- ARTEFICE ---
    { nome: "Magia degli Strumenti", tipo: "Artefice", categoria: "classe", livello: 1, descrizione: "1 Azione e strumenti competenti (0 slot, 0 costi): incanta 1 oggetto non magico Minuscolo (max Mod. INT, min. 1; durata 8 ore) per luce (1,5 m), suono/messaggio (6 s, udibile fino a 3 m), odore/suono a 3 m o immagine/testo statico." },
    { nome: "Incantesimi da Artefice", tipo: "Artefice", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Intelligenza (CD TS = 8 + Bonus di Competenza + Mod. INT; tiro per colpire con incantesimi = Bonus di Competenza + Mod. INT). Conosci 2 trucchetti (3 al Lv.10), prepari un numero di incantesimi giornalieri pari a Mod. INT + metà livello Artefice (arrotondato per difetto, min. 1) e puoi lanciare come Rituale (+10 min, 0 slot) gli incantesimi preparati con tag Rituale. Puoi usare uno specifico set di strumenti da artigiano o da ladro come focus arcano." },
    { nome: "Infusioni Oggetti", tipo: "Artefice", categoria: "classe", livello: 2, descrizione: "Al termine di un Riposo Lungo, con strumenti in cui sei competente, infondi energia magica in oggetti non magici (0 slot). Infusioni conosciute / oggetti infusi attivi max: 4 / 2 al Lv.2 (bonus +1), 6 / 3 al Lv.6, 8 / 4 al Lv.10 (bonus +2), 10 / 5 al Lv.14, 12 / 6 al Lv.18. Ogni oggetto può avere una sola infusione e non puoi infondere lo stesso schema più di una volta nello stesso Riposo Lungo." },
    { nome: "Specializzazione da Artefice", tipo: "Artefice", categoria: "classe", livello: 3, descrizione: "Scegli una specializzazione al Lv.3 (Alchimista, Artigliere, Mastro di Ferri o Armaiolo) ottenendo privilegi ai livelli 3, 5, 9 e 15." },
    { nome: "Maestria negli Strumenti", tipo: "Artefice", categoria: "classe", livello: 6, descrizione: "Quando effettui una prova di caratteristica con un set di strumenti in cui possiedi competenza, il tuo bonus di competenza è raddoppiato." },
    { nome: "Genio del Flash", tipo: "Artefice", categoria: "classe", livello: 7, descrizione: "Quando tu o una creatura visibile entro 9 m effettuate una prova di caratteristica o un tiro salvezza, puoi usare la tua Reazione per aggiungere +Mod. INT (min. +1) al tiro (dopo aver visto il d20, prima che il DM dichiari successo o fallimento). Usi = Mod. INT (min. 1) per Riposo Lungo." },
    { nome: "Esperto / Maestro / Padrone Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 10, descrizione: "Liv.10 (Esperto): sintonia simultanea max 4 oggetti; tempo e costo in monete d'oro per creare oggetti magici Comuni e Non Comuni dimezzati. Liv.14 (Maestro): sintonia max 5 e ignori i requisiti di classe, razza, incantesimo e livello per usare/sintonizzarti con oggetti magici. Liv.18 (Padrone): sintonia max 6." },
    { nome: "Oggetto Infonde-Incantesimi", tipo: "Artefice", categoria: "classe", livello: 11, descrizione: "Al termine di un Riposo Lungo tocchi 1 arma semplice/da guerra o 1 oggetto che puoi usare come focus arcano e vi immagazzini 1 incantesimo della lista da Artefice di 1° o 2° livello con tempo di lancio di 1 Azione (0 slot per lanciarlo dopo). Una creatura che impugna/indossa l'oggetto può usare 1 Azione per produrre l'effetto dell'incantesimo usando la tua CD/tiro per colpire da Artefice; cariche = 2 x Mod. INT (min. 2)." },
    { nome: "Anima dell'Artificio", tipo: "Artefice", categoria: "classe", livello: 20, descrizione: "Ottieni +1 a tutti i tiri salvezza per ogni oggetto magico a cui sei attualmente sintonizzato (fino a +6). Inoltre, se scendi a 0 PF ma non muori sul colpo, puoi usare la tua Reazione per porre fine a una delle tue infusioni attive e scendere invece a 1 PF." },

    // --- BARBARO ---
    { nome: "Ira (Rage)", tipo: "Barbaro", categoria: "classe", livello: 1, descrizione: "Azione Bonus (0 slot): ottieni Vantaggio alle prove di Forza e ai tiri salvezza su Forza, +2 ai danni con armi da mischia che usano Forza (+3 al Lv.9, +4 al Lv.16) e Resistenza ai danni contundenti, perforanti e taglienti. Dura fino a 1 minuto (10 round); termina anticipatamente se svieni/scendi a 0 PF, se termini il tuo turno senza aver attaccato una creatura ostile o senza aver subito danni dall'ultimo turno (dal Lv.15 dura tutti i 10 round). Usi per Riposo Lungo: 2 (Lv.1), 3 (Lv.3), 4 (Lv.6), 5 (Lv.12), 6 (Lv.17), infiniti (Lv.20). In Ira non puoi lanciare incantesimi né mantenere la Concentrazione." },
    { nome: "Difesa Senza Armatura", tipo: "Barbaro", categoria: "classe", livello: 1, descrizione: "Quando non indossi alcuna armatura, la tua Classe Armatura (CA) base è 10 + Mod. Destrezza + Mod. Costituzione. Puoi comunque usare uno scudo e mantenere questo beneficio." },
    { nome: "Competenza nelle Abilità", tipo: "Barbaro", categoria: "classe", livello: 1, descrizione: "Scegli 2 abilità dalla lista del Barbaro e aggiungi il tuo Bonus di Competenza (+2 al Lv.1 fino a +6 al Lv.17)." },
    { nome: "Attacco Irruento", tipo: "Barbaro", categoria: "classe", livello: 2, descrizione: "Quando effettui il tuo primo attacco nel tuo turno (0 azioni/slot aggiuntivi), puoi decidere di avere Vantaggio ai tiri per colpire con armi da mischia basate su Forza in quel turno; in cambio, i tiri per colpire contro di te hanno Vantaggio fino all'inizio del tuo prossimo turno." },
    { nome: "Percezione del Pericolo", tipo: "Barbaro", categoria: "classe", livello: 2, descrizione: "Ottieni Vantaggio ai tiri salvezza su Destrezza contro effetti che puoi vedere, come trappole e incantesimi. Non funziona se sei Accecato, Assordato o Incapacitato." },
    { nome: "Scelta del Cammino Primordiale", tipo: "Barbaro", categoria: "classe", livello: 3, descrizione: "Scegli un Cammino Primordiale (sottoclasse) al Lv.3, ottenendo privilegi ai livelli 3, 6, 10 e 14." },
    { nome: "Conoscenza Primordiale (Opzione Tasha)", tipo: "Barbaro", categoria: "classe", livello: 3, descrizione: "Ottieni competenza in 1 abilità aggiuntiva della lista del Barbaro. Inoltre, mentre sei in Ira, puoi usare il modificatore di Forza al posto della caratteristica normale per prove di Atletica, Intimidire, Percezione, Sopravvivenza o Addestrare Animali." },
    { nome: "Incremento Caratteristica / Talento (Barbaro)", tipo: "Barbaro", categoria: "classe", livello: 4, descrizione: "Ai livelli 4, 8, 12, 16 e 19: aumenti di +2 un punteggio di caratteristica, di +1 due punteggi diversi (max 20), oppure scegli 1 Talento." },
    { nome: "Attacco Extra", tipo: "Barbaro", categoria: "classe", livello: 5, descrizione: "Quando esegui l'azione di Attacco nel tuo turno, puoi effettuare 2 attacchi invece di 1." },
    { nome: "Movimento Veloce", tipo: "Barbaro", categoria: "classe", livello: 5, descrizione: "Finché non indossi un'armatura pesante, la tua velocità di movimento aumenta di +3 m." },
    { nome: "Istinto Ferino & Balzo Istintivo", tipo: "Barbaro", categoria: "classe", livello: 7, descrizione: "Hai Vantaggio ai tiri per l'Iniziativa; se sei Sorpreso all'inizio del combattimento, puoi agire normalmente nel primo turno se la tua prima azione nel turno è entrare in Ira. Opzione Balzo Istintivo (Tasha): quando entri in Ira, puoi muoverti fino alla metà della tua velocità come parte della stessa Azione Bonus." },
    { nome: "Critico Brutale", tipo: "Barbaro", categoria: "classe", livello: 9, descrizione: "Quando metti a segno un Colpo Critico con un attacco con arma da mischia, tira 1 dado di danno base dell'arma aggiuntivo da sommare ai danni extra del critico (2 dadi al Lv.13, 3 dadi al Lv.17)." },
    { nome: "Ira Persistente", tipo: "Barbaro", categoria: "classe", livello: 15, descrizione: "La tua Ira dura per tutti i 10 round (1 minuto) senza terminare anche se non attacchi o non subisci danni prima del tuo prossimo turno; termina solo se svieni/scendi a 0 PF o la chiudi volontariamente." },
    { nome: "Potenza Indomabile", tipo: "Barbaro", categoria: "classe", livello: 18, descrizione: "Se il risultato totale di una prova di Forza è inferiore al tuo punteggio di Forza, puoi usare il valore del tuo punteggio di Forza al posto del risultato del tiro." },
    { nome: "Campione Primordiale", tipo: "Barbaro", categoria: "classe", livello: 20, descrizione: "I tuoi punteggi di Forza e Costituzione aumentano di +4 ciascuno (il limite massimo sale a 24, dando +2 ai rispettivi modificatori, +2 a colpire/danni in mischia con Forza, +2 alla Difesa Senza Armatura e +40 PF massimi). Inoltre hai usi d'Ira infiniti." },

    // --- BARDO ---
    { nome: "Ispirazione Bardica", tipo: "Bardo", categoria: "classe", livello: 1, descrizione: "Azione Bonus (0 slot): scegli 1 creatura diversa da te entro 18 m che possa sentirti. Riceve 1 dado d'ispirazione (1d6 al Lv.1, 1d8 al Lv.5, 1d10 al Lv.10, 1d12 al Lv.15) per 10 minuti, da aggiungere a 1 prova di caratteristica, tiro per colpire o tiro salvezza dopo aver visto il d20 ma prima che il DM ne stabilisca l'esito. Usi = Mod. Carisma (min. 1) per Riposo Lungo (anche Riposo Breve dal Lv.5; +1 all'iniziativa se a 0 usi al Lv.20)." },
    { nome: "Incantesimi da Bardo", tipo: "Bardo", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Carisma (CD TS = 8 + Bonus di Competenza + Mod. CAR; tiro per colpire con incantesimi = Bonus di Competenza + Mod. CAR). Conosci 2 trucchetti (3 al Lv.4, 4 al Lv.10) e 4 incantesimi di 1° livello (fino a 22 conosciuti al Lv.20); puoi lanciare come Rituale (+10 min, 0 slot) incantesimi conosciuti con tag Rituale. Richiede componenti V/S/M e puoi usare uno strumento musicale come focus arcano per le componenti materiali prive di costo." },
    { nome: "Tuttofare", tipo: "Bardo", categoria: "classe", livello: 2, descrizione: "Aggiungi metà del tuo Bonus di Competenza (arrotondata per difetto) a qualsiasi prova di caratteristica a cui non applichi già il tuo Bonus di Competenza (inclusa l'Iniziativa)." },
    { nome: "Canto di Riposo", tipo: "Bardo", categoria: "classe", livello: 2, descrizione: "Durante un Riposo Breve, tu e gli alleati che possono sentirti recuperate +1d6 PF extra quando spendete uno o più Dadi Vita (1 volta per creatura per Riposo Breve, 0 slot). Scala a +1d8 al Lv.9, +1d10 al Lv.13 e +1d12 al Lv.17." },
    { nome: "Collegio Bardico (Sottoclasse)", tipo: "Bardo", categoria: "classe", livello: 3, descrizione: "Scegli un Collegio Bardico al Lv.3, ottenendo privilegi ai livelli 3, 6 e 14." },
    { nome: "Competenza (Expertise)", tipo: "Bardo", categoria: "classe", livello: 3, descrizione: "Raddoppi il Bonus di Competenza su 2 abilità in cui sei competente (oppure 1 abilità competente + strumenti da ladro se competente) al Lv.3, e su altre 2 al Lv.10." },
    { nome: "Incremento Caratteristica / Talento (Bardo)", tipo: "Bardo", categoria: "classe", livello: 4, descrizione: "Ai livelli 4, 8, 12, 16 e 19: aumenti di +2 un punteggio di caratteristica, di +1 due punteggi diversi (max 20), oppure scegli 1 Talento." },
    { nome: "Ispirazione Fontana", tipo: "Bardo", categoria: "classe", livello: 5, descrizione: "Recuperi tutti gli usi spesi di Ispirazione Bardica al termine sia di un Riposo Breve sia di un Riposo Lungo (dado d'ispirazione a 1d8)." },
    { nome: "Controastuzia", tipo: "Bardo", categoria: "classe", livello: 6, descrizione: "Con 1 Azione (0 slot) avvii una prestazione fino alla fine del tuo prossimo turno (termina se sei Incapacitato o Muto): tu e gli alleati entro 9 m che possono sentirti avete Vantaggio ai tiri salvezza contro le condizioni Spaventato e Affascinato." },
    { nome: "Segreti Magici", tipo: "Bardo", categoria: "classe", livello: 10, descrizione: "Impari 2 incantesimi da qualsiasi lista di classe al Lv.10, altri 2 al Lv.14 e altri 2 al Lv.17 (lancabili usando i tuoi slot incantesimo e Carisma come caratteristica da incantatore)." },
    { nome: "Ispirazione Inesauribile", tipo: "Bardo", categoria: "classe", livello: 20, descrizione: "Quando tiri per l'Iniziativa e non hai più usi di Ispirazione Bardica rimasti, recuperi immediatamente 1 uso." },

    // --- CHIERICO ---
    { nome: "Incantesimi da Chierico & Dominio Divino", tipo: "Chierico", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Saggezza (CD TS = 8 + Bonus di Competenza + Mod. SAG; tiro per colpire con incantesimi = Bonus di Competenza + Mod. SAG). Conosci 3 trucchetti (4 al Lv.4, 5 al Lv.10; scalano a 1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17), prepari incantesimi giornalieri e puoi lanciare come Rituale (+10 min, 0 slot) incantesimi preparati con tag Rituale. Scegli un Dominio Divino (sottoclasse) al Lv.1 con Incantesimi di Dominio sempre preparati e privilegi ai livelli 1, 2, 6, 8 e 17. Puoi usare un Simbolo Sacro come focus per le componenti M prive di costo." },
    { nome: "Incanalare Divinità & Scacciare Non Morti", tipo: "Chierico", categoria: "classe", livello: 2, descrizione: "Risorsa condivisa (0 slot incantesimo; ricarica a Riposo Breve o Riposo Lungo): 1 uso al Lv.2, 2 usi al Lv.6, 3 usi al Lv.18. Include Scacciare Non Morti (1 Azione, Simbolo Sacro, non morti entro 9 m che vedono/sentono fanno TS Saggezza o restano Scacciati per 1 min, finché non subiscono danni), l'opzione del Dominio e Recuperare Potere Divino (opzione Tasha: Azione Bonus, 1 uso, recupera 1 slot speso di livello ≤ metà Bonus di Competenza arrotondato per eccesso, max 5° liv.)." },
    { nome: "Distruggere Non Morti", tipo: "Chierico", categoria: "classe", livello: 5, descrizione: "Quando un Non Morto fallisce il TS su Saggezza contro Scacciare Non Morti ed ha Grado di Sfida (GS) pari o inferiore alla soglia del livello, viene distrutto all'istante (0 slot/azioni extra): GS ≤ 1/2 al Lv.5, GS ≤ 1 al Lv.8, GS ≤ 2 al Lv.11, GS ≤ 3 al Lv.14, GS ≤ 4 al Lv.17." },
    { nome: "Colpo Divino / Incantesimi Potenti", tipo: "Chierico", categoria: "classe", livello: 8, descrizione: "Al Lv.8 ottieni dal Dominio: Colpo Divino (+1d8 danni extra del tipo del Dominio 1 volta/turno con attacco con arma; sale a +2d8 al Lv.14) oppure Incantesimi Potenti (+Mod. SAG ai danni dei trucchetti da Chierico, 1 volta per bersaglio per lancio/turno)." },
    { nome: "Intervento Divino", tipo: "Chierico", categoria: "classe", livello: 10, descrizione: "Con 1 Azione (0 slot) implori la tua divinità e tiri 1d100: se il risultato è ≤ al tuo livello da Chierico, la divinità interviene con l'effetto concordato col DM (se riesce, non puoi riutilizzarlo per 7 giorni; se fallisce, riprovi dopo un Riposo Lungo). Al Lv.20 ha successo automatico senza tirare 1d100 (resta il limite di 1 successo ogni 7 giorni)." },

    // --- ALTRE CLASSI E RAZZE ---
    { nome: "Imposizione delle Mani", tipo: "Paladino", categoria: "classe", livello: 1, descrizione: "Riserva di potere curativo che guarisce ferite o rimuove malattie." },
    { nome: "Attacco Furtivo", tipo: "Ladro", categoria: "classe", livello: 1, descrizione: "Infliggi danni extra quando colpisci un nemico distratto o hai vantaggio." },
    { nome: "Palla di Fuoco", tipo: "Mago", categoria: "classe", livello: 5, descrizione: "Lancia una sfera infuocata che esplode nell'area bersaglio." },
    { nome: "Scurovisione", tipo: "Elfo", categoria: "razza", livello: 1, descrizione: "Puoi vedere nell'oscurità fioca come se fosse luce viva." },
    { nome: "Resistenza Nanica", tipo: "Nano", categoria: "razza", livello: 1, descrizione: "Vantaggio ai tiri salvezza contro il veleno e resistenza ai danni da veleno." },
    { nome: "Soffio di Ghiaccio", tipo: "Dragonide Bianco", categoria: "razza", livello: 1, descrizione: "Emetti un soffio congelante in un cono che infligge danni da freddo." }
];

const progressioneArteficeCompleta = [
    { livello: 1, slot: "Slot incantesimi: 2 di 1° liv.", privilegi: [
        { titolo: "Magia degli Strumenti", testo: "1 Azione e strumenti competenti (0 slot, 0 costi): incanta 1 oggetto non magico Minuscolo (max Mod. INT, min. 1; durata 8 ore) per luce (1,5 m), suono/messaggio (6 s, udibile fino a 3 m), odore/suono a 3 m o immagine/testo statico." },
        { titolo: "Incantesimi da Artefice", testo: "Caratteristica: Intelligenza (CD TS = 8 + Comp. + Mod. INT; attacco = Comp. + Mod. INT). 2 trucchetti, prepara incantesimi giornalieri e può lanciare come Rituale (+10 min, 0 slot) incantesimi preparati con tag Rituale. Strumenti competenti usabili come focus arcano." }
    ]},
    { livello: 2, slot: "Slot incantesimi: 2 di 1° liv.", privilegi: [
        { titolo: "Infusioni Oggetti", testo: "Conosci 4 infusioni e puoi mantenere attivi fino a 2 oggetti infusi contemporaneamente (bonus base +1, 0 slot, a fine Riposo Lungo)." }
    ]},
    { livello: 3, slot: "Slot incantesimi: 3 di 1° liv.", privilegi: [
        { titolo: "Specializzazione da Artefice & Strumento Giusto", testo: "Scegli 1 specializzazione (Alchimista, Artigliere, Mastro di Ferri o Armaiolo); in 1 ora con strumenti competenti crei 1 set di strumenti da artigiano non magici." }
    ]},
    { livello: 4, slot: "Slot incantesimi: 3 di 1° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 5, slot: "Slot incantesimi: 4 di 1°, 2 di 2° liv.", privilegi: [
        { titolo: "Privilegio di Specializzazione (5° Livello)", testo: "Alchimista: Alchimia Magistrale (+Mod. INT danni fuoco/acido/veleno o cure). Artigliere: Focus d'Attacco Arcano (+1d8 danni con incantesimi da Artefice). Mastro di Ferri e Armaiolo: Attacco Extra (2 attacchi con Azione di Attacco)." }
    ]},
    { livello: 6, slot: "Slot incantesimi: 4 di 1°, 2 di 2° liv.", privilegi: [
        { titolo: "Maestria negli Strumenti & Infusioni (6 / 3)", testo: "Raddoppi il Bonus di Competenza con strumenti competenti; conosci 6 infusioni e mantieni fino a 3 oggetti infusi attivi." }
    ]},
    { livello: 7, slot: "Slot incantesimi: 4 di 1°, 2 di 2° liv.", privilegi: [
        { titolo: "Genio del Flash", testo: "Reazione: +Mod. INT (min. +1) a una prova di caratteristica o TS tuo o di una creatura visibile entro 9 m (usi = Mod. INT, min. 1, per Riposo Lungo)." }
    ]},
    { livello: 8, slot: "Slot incantesimi: 4 di 1°, 3 di 2° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 9, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 2 di 3° liv.", privilegi: [
        { titolo: "Privilegio di Specializzazione (9° Livello)", testo: "Alchimista: Elisir Rinvigorenti. Artigliere: Cannone Esplosivo. Mastro di Ferri: Colpo Arcano. Armaiolo: Modifiche dell'Armatura." }
    ]},
    { livello: 10, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 2 di 3° liv.", privilegi: [
        { titolo: "Esperto Oggetti Magici & Infusioni (8 / 4, bonus +2)", testo: "Sintonia max 4 oggetti; tempo e costo in oro dimezzati per creare oggetti Comuni e Non Comuni. Sale a 3 trucchetti; 8 infusioni conosciute, 4 attive, bonus +2." }
    ]},
    { livello: 11, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3° liv.", privilegi: [
        { titolo: "Oggetto Infonde-Incantesimi", testo: "A fine Riposo Lungo immagazzini 1 incantesimo da Artefice di 1° o 2° livello (tempo di lancio 1 Azione) in 1 arma o focus (2 x Mod. INT cariche, min. 2; 1 Azione per attivarlo, 0 slot)." }
    ]},
    { livello: 12, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 13, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 1 di 4° liv.", privilegi: [
        { titolo: "Nuovo Slot Incantesimo (4° Livello)", testo: "Ottieni 1 slot incantesimo di 4° livello." }
    ]},
    { livello: 14, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4° liv.", privilegi: [
        { titolo: "Maestro Oggetti Magici & Infusioni (10 / 5)", testo: "Sintonia max 5 oggetti; ignori i requisiti di classe, razza, incantesimo e livello per usare/sintonizzarti con oggetti magici. 10 infusioni conosciute e 5 attive." }
    ]},
    { livello: 15, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4° liv.", privilegi: [
        { titolo: "Privilegio di Specializzazione (15° Livello)", testo: "Alchimista: Maestro Chimico. Artigliere: fino a 2 Cannoni Arcani e Mezza Copertura entro 3 m. Mastro di Ferri: Difensore Perfezionato. Armaiolo: Armatura Perfezionata." }
    ]},
    { livello: 16, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 17, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5° liv.", privilegi: [
        { titolo: "Nuovo Slot Incantesimo (5° Livello)", testo: "Ottieni 1 slot incantesimo di 5° livello e porti a 3 gli slot di 4° livello." }
    ]},
    { livello: 18, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5° liv.", privilegi: [
        { titolo: "Padrone Oggetti Magici & Infusioni (12 / 6)", testo: "Sintonia max 6 oggetti; 12 infusioni conosciute e 6 oggetti infusi attivi." }
    ]},
    { livello: 19, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; ottieni anche un 2° slot di 5° livello." }
    ]},
    { livello: 20, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5° liv.", privilegi: [
        { titolo: "Anima dell'Artificio", testo: "+1 a tutti i TS per ogni oggetto magico sintonizzato (max +6) e Reazione per terminare 1 infusione attiva scendendo a 1 PF anziché 0." }
    ]}
];

const progressioneBarbaroCompleta = [
    { livello: 1, ira: "2 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Ira (Rage) & Difesa Senza Armatura", testo: "Azione Bonus (0 slot): Vantaggio prove/TS Forza, +2 danni in mischia con Forza, Resistenza contundenti/perforanti/taglienti (fino a 10 round; no incantesimi/Concentrazione). CA senza armatura = 10 + Mod. DES + Mod. COS (scudo ammesso)." },
        { titolo: "Competenza nelle Abilità", testo: "Scegli 2 abilità dalla lista del Barbaro e applica il Bonus di Competenza." }
    ]},
    { livello: 2, ira: "2 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Attacco Irruento & Percezione del Pericolo", testo: "Vantaggio ai tiri per colpire in mischia con Forza in questo turno (nemici hanno Vantaggio contro di te fino al prossimo turno); Vantaggio ai TS Destrezza contro minacce visibili." }
    ]},
    { livello: 3, ira: "3 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Cammino Primordiale & Conoscenza Primordiale", testo: "Scegli 1 Cammino Primordiale; +1 abilità di classe e in Ira puoi usare Mod. Forza su Atletica, Intimidire, Percezione, Sopravvivenza o Addestrare Animali." }
    ]},
    { livello: 4, ira: "3 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 5, ira: "3 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Attacco Extra & Movimento Veloce", testo: "2 attacchi con l'Azione di Attacco; velocità +3 m senza armatura pesante." }
    ]},
    { livello: 6, ira: "4 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira & Privilegio Sottoclasse", testo: "4 usi di Ira per Riposo Lungo + privilegio di 6° livello del Cammino Primordiale." }
    ]},
    { livello: 7, ira: "4 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Istinto Ferino & Balzo Istintivo", testo: "Vantaggio all'Iniziativa; se Sorpreso puoi agire nel 1° round se la 1ª azione è entrare in Ira. Entrando in Ira puoi muoverti fino a metà velocità." }
    ]},
    { livello: 8, ira: "4 usi / Riposo Lungo (+2 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 9, ira: "4 usi / Riposo Lungo (+3 danni)", privilegi: [
        { titolo: "Critico Brutale (1 dado extra)", testo: "+1 dado di danno base dell'arma sui Colpi Critici in mischia; bonus danni in Ira sale a +3." }
    ]},
    { livello: 10, ira: "4 usi / Riposo Lungo (+3 danni)", privilegi: [
        { titolo: "Privilegio di Sottoclasse (10° Livello)", testo: "Ottieni il privilegio di 10° livello del tuo Cammino Primordiale." }
    ]},
    { livello: 11, ira: "4 usi / Riposo Lungo (+3 danni)", privilegi: [
        { titolo: "Avanzamento di Classe", testo: "Nessun nuovo privilegio di classe base al Lv.11 (mantieni 4 usi d'Ira e +3 danni)." }
    ]},
    { livello: 12, ira: "5 usi / Riposo Lungo (+3 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira & ASI/Talento", testo: "5 usi di Ira per Riposo Lungo + incremento caratteristica o 1 Talento." }
    ]},
    { livello: 13, ira: "5 usi / Riposo Lungo (+3 danni)", privilegi: [
        { titolo: "Critico Brutale (2 dadi extra)", testo: "+2 dadi di danno base dell'arma sui Colpi Critici in mischia." }
    ]},
    { livello: 14, ira: "5 usi / Riposo Lungo (+3 danni)", privilegi: [
        { titolo: "Privilegio di Sottoclasse (14° Livello)", testo: "Ottieni il privilegio di 14° livello del tuo Cammino Primordiale." }
    ]},
    { livello: 15, ira: "5 usi / Riposo Lungo (+3 danni)", privilegi: [
        { titolo: "Ira Persistente", testo: "L'Ira dura per tutti i 10 round senza bisogno di attaccare o subire danni nel turno precedente." }
    ]},
    { livello: 16, ira: "5 usi / Riposo Lungo (+4 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; bonus danni in Ira sale a +4." }
    ]},
    { livello: 17, ira: "6 usi / Riposo Lungo (+4 danni)", privilegi: [
        { titolo: "Incremento Usi di Ira & Critico Brutale (3 dadi)", testo: "6 usi di Ira per Riposo Lungo; +3 dadi di danno base dell'arma sui Colpi Critici in mischia." }
    ]},
    { livello: 18, ira: "6 usi / Riposo Lungo (+4 danni)", privilegi: [
        { titolo: "Potenza Indomabile", testo: "Se il totale di una prova di Forza è inferiore al tuo punteggio di Forza, usi il punteggio di Forza." }
    ]},
    { livello: 19, ira: "6 usi / Riposo Lungo (+4 danni)", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 20, ira: "Infiniti (+4 danni)", privilegi: [
        { titolo: "Campione Primordiale", testo: "Forza e Costituzione +4 ciascuno (max 24, +2 mod., +2 colpire/danni mischia Forza, +2 CA senza armatura, +40 PF max) e usi d'Ira infiniti." }
    ]}
];

const progressioneBardoCompleta = [
    { livello: 1, slot: "Slot incantesimi: 2 di 1° liv.", privilegi: [
        { titolo: "Ispirazione Bardica (1d6)", testo: "Azione Bonus (0 slot), 1 creatura diversa da te entro 18 m che può sentirti. Dura 10 min: aggiunge 1d6 a 1 prova, tiro per colpire o TS dopo aver visto il d20 (prima dell'esito). Usi = Mod. CAR (min. 1) per Riposo Lungo." },
        { titolo: "Incantesimi da Bardo", testo: "Caratteristica: Carisma (CD TS = 8 + Comp. + Mod. CAR; attacco = Comp. + Mod. CAR). Conosci 2 trucchetti e 4 incantesimi di 1° livello; puoi lanciare come Rituale (+10 min, 0 slot) incantesimi conosciuti con tag Rituale. Strumento musicale usabile come focus per M senza costo." }
    ]},
    { livello: 2, slot: "Slot incantesimi: 3 di 1° liv.", privilegi: [
        { titolo: "Tuttofare", testo: "+metà Bonus di Competenza (arrotondata per difetto) a prove di caratteristica senza già Bonus di Competenza (inclusa Iniziativa)." },
        { titolo: "Canto di Riposo (+1d6)", testo: "A Riposo Breve, tu e alleati che possono sentirti recuperate +1d6 PF extra spendendo Dadi Vita (1 volta per creatura per Riposo Breve, 0 slot)." }
    ]},
    { livello: 3, slot: "Slot incantesimi: 4 di 1°, 2 di 2° liv.", privilegi: [
        { titolo: "Collegio Bardico (Sottoclasse)", testo: "Scegli 1 Collegio Bardico e ottieni i privilegi di 3° livello (poi migliora ai livelli 6 e 14)." },
        { titolo: "Competenza (Expertise)", testo: "Raddoppi il Bonus di Competenza su 2 abilità competenti (o 1 abilità + strumenti da ladro se competente)." }
    ]},
    { livello: 4, slot: "Slot incantesimi: 4 di 1°, 3 di 2° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." },
        { titolo: "Trucchetti e Incantesimi Conosciuti", testo: "Sale a 3 trucchetti conosciuti e 7 incantesimi conosciuti." }
    ]},
    { livello: 5, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 2 di 3° liv.", privilegi: [
        { titolo: "Miglioramento Ispirazione Bardica (1d8)", testo: "Il dado di Ispirazione Bardica sale a 1d8." },
        { titolo: "Ispirazione Fontana", testo: "Recuperi tutti gli usi spesi di Ispirazione Bardica al termine sia di un Riposo Breve sia di un Riposo Lungo." }
    ]},
    { livello: 6, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3° liv.", privilegi: [
        { titolo: "Controastuzia", testo: "1 Azione (0 slot) fino a fine prossimo turno (termina se Incapacitato/Muto): tu e alleati entro 9 m che possono sentirti avete Vantaggio ai tiri salvezza contro Spaventato e Affascinato." },
        { titolo: "Privilegio di Collegio Bardico (6° Livello)", testo: "Ottieni il privilegio di 6° livello del Collegio scelto." }
    ]},
    { livello: 7, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 1 di 4° liv.", privilegi: [
        { titolo: "Incantesimi Conosciuti e Slot di 4° Livello", testo: "Sale a 10 incantesimi conosciuti e ottieni 1 slot incantesimo di 4° livello." }
    ]},
    { livello: 8, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." },
        { titolo: "Incantesimi Conosciuti e Slot di 4° Livello", testo: "Sale a 11 incantesimi conosciuti e porti a 2 gli slot di 4° livello." }
    ]},
    { livello: 9, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5° liv.", privilegi: [
        { titolo: "Canto di Riposo Migliorato (+1d8)", testo: "Il dado extra di Canto di Riposo sale a +1d8." },
        { titolo: "Incantesimi Conosciuti e Slot di 5° Livello", testo: "Sale a 12 incantesimi conosciuti e ottieni 1 slot incantesimo di 5° livello." }
    ]},
    { livello: 10, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5° liv.", privilegi: [
        { titolo: "Segreti Magici (Lv. 10)", testo: "Impari 2 incantesimi da qualsiasi lista di classe (di livello lancabile con i tuoi slot); contano come incantesimi da Bardo." },
        { titolo: "Miglioramento Ispirazione Bardica (1d10) & Competenza Avanzata", testo: "Dado a 1d10; raddoppi il Bonus di Competenza su altre 2 abilità o strumenti competenti. Sale a 4 trucchetti e 14 incantesimi conosciuti." }
    ]},
    { livello: 11, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Incantesimi Conosciuti e Slot di 6° Livello", testo: "Sale a 15 incantesimi conosciuti e ottieni 1 slot incantesimo di 6° livello." }
    ]},
    { livello: 12, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 13, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv.", privilegi: [
        { titolo: "Canto di Riposo Migliorato (+1d10)", testo: "Il dado extra di Canto di Riposo sale a +1d10." },
        { titolo: "Incantesimi Conosciuti e Slot di 7° Livello", testo: "Sale a 16 incantesimi conosciuti e ottieni 1 slot incantesimo di 7° livello." }
    ]},
    { livello: 14, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv.", privilegi: [
        { titolo: "Segreti Magici (Lv. 14)", testo: "Impari altri 2 incantesimi da qualsiasi lista di classe (di livello lancabile con i tuoi slot); contano come incantesimi da Bardo." },
        { titolo: "Privilegio di Collegio Bardico (14° Livello)", testo: "Ottieni il privilegio di 14° livello del tuo Collegio. Sale a 18 incantesimi conosciuti." }
    ]},
    { livello: 15, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Miglioramento Ispirazione Bardica (1d12)", testo: "Il dado di Ispirazione Bardica sale a 1d12." },
        { titolo: "Incantesimi Conosciuti e Slot di 8° Livello", testo: "Sale a 19 incantesimi conosciuti e ottieni 1 slot incantesimo di 8° livello." }
    ]},
    { livello: 16, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 17, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Canto di Riposo Supremo (+1d12) & Segreti Magici (Lv. 17)", testo: "Dado Canto di Riposo a +1d12; impari altri 2 incantesimi da qualsiasi lista (inclusi incantesimi di 9° livello). Ottieni 1 slot di 9° livello e sali a 22 incantesimi conosciuti." }
    ]},
    { livello: 18, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Slot di 5° Livello Aumentati", testo: "Gli slot incantesimo di 5° livello salgono da 2 a 3 (nessun nuovo privilegio di classe base al Lv.18)." }
    ]},
    { livello: 19, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento & Slot di 6° Livello Aumentati", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; gli slot di 6° livello salgono da 1 a 2." }
    ]},
    { livello: 20, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 2 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Ispirazione Inesauribile", testo: "Quando tiri per l'Iniziativa e non hai usi di Ispirazione Bardica rimasti, recuperi 1 uso subito (0 slot/riposi). Gli slot di 7° livello salgono da 1 a 2." }
    ]}
];

const progressioneChiericoCompleta = [
    { livello: 1, slot: "Slot incantesimi: 2 di 1° liv.", privilegi: [
        { titolo: "Incantesimi da Chierico (3 Trucchetti)", testo: "Caratteristica: Saggezza (CD TS = 8 + Comp. + Mod. SAG; attacco = Comp. + Mod. SAG). Conosci 3 trucchetti (scalano a 1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17), prepari incantesimi giornalieri e puoi lanciare come Rituale (+10 min, 0 slot) incantesimi preparati con tag Rituale. Simbolo Sacro usabile come focus per M senza costo." },
        { titolo: "Dominio Divino (Sottoclasse — 1° Livello)", testo: "Scegli il Dominio e ottieni gli Incantesimi di Dominio di 1° livello (sempre preparati) e i privilegi di 1° livello." }
    ]},
    { livello: 2, slot: "Slot incantesimi: 3 di 1° liv.", privilegi: [
        { titolo: "Incanalare Divinità (1 uso / Riposo Breve o Lungo)", testo: "Risorsa condivisa (0 slot incantesimo) per Scacciare Non Morti (1 Azione, Simbolo Sacro, non morti entro 9 m che vedono/sentono fanno TS Saggezza o restano Scacciati per 1 min, finché non subiscono danni), opzione del Dominio e Recuperare Potere Divino (opzione Tasha: Azione Bonus, 1 uso, recupera 1 slot speso di livello ≤ metà Bonus di Competenza arrotondato per eccesso, max 5° liv.)." }
    ]},
    { livello: 3, slot: "Slot incantesimi: 4 di 1°, 2 di 2° liv.", privilegi: [
        { titolo: "Incantesimi di Dominio (2° Livello)", testo: "Ottieni sempre preparati gli incantesimi di Dominio di 2° livello della tua sottoclasse." }
    ]},
    { livello: 4, slot: "Slot incantesimi: 4 di 1°, 3 di 2° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento & Trucchetti (4)", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; conosci 4 trucchetti." }
    ]},
    { livello: 5, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 2 di 3° liv.", privilegi: [
        { titolo: "Distruggere Non Morti (GS 1/2) & Incantesimi di Dominio (3° Livello)", testo: "Non Morti con GS ≤ 1/2 che falliscono il TS contro Scacciare Non Morti vengono distrutti all'istante (0 slot/azioni extra). Ottieni sempre preparati gli incantesimi di Dominio di 3° livello." }
    ]},
    { livello: 6, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3° liv.", privilegi: [
        { titolo: "Incanalare Divinità (2 usi) & Privilegio di Dominio (6° Livello)", testo: "Recuperi fino a 2 usi di Incanalare Divinità a Riposo Breve o Lungo e sblocchi la capacità di 6° livello del tuo Dominio." }
    ]},
    { livello: 7, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 1 di 4° liv.", privilegi: [
        { titolo: "Incantesimi di Dominio (4° Livello)", testo: "Ottieni sempre preparati gli incantesimi di Dominio di 4° livello della tua sottoclasse." }
    ]},
    { livello: 8, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4° liv.", privilegi: [
        { titolo: "ASI/Talento, Distruggere Non Morti (GS 1) & Colpo Divino / Incantesimi Potenti", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; Non Morti con GS ≤ 1 distrutti al fallimento di Scacciare Non Morti; ottieni Colpo Divino (+1d8 danni extra 1 volta/turno con arma; +2d8 al Lv.14) o Incantesimi Potenti (+Mod. SAG ai danni dei trucchetti da Chierico, 1 volta per bersaglio per lancio/turno) in base al Dominio." }
    ]},
    { livello: 9, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5° liv.", privilegi: [
        { titolo: "Incantesimi di Dominio (5° Livello)", testo: "Ottieni sempre preparati gli incantesimi di Dominio di 5° livello della tua sottoclasse." }
    ]},
    { livello: 10, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5° liv.", privilegi: [
        { titolo: "Intervento Divino & Trucchetti (5)", testo: "1 Azione (0 slot): tira 1d100; se ≤ al tuo livello da Chierico, la divinità interviene con effetto concordato col DM (se riesce, 7 giorni di attesa; se fallisce, riprovi dopo Riposo Lungo). Conosci 5 trucchetti." }
    ]},
    { livello: 11, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Distruggere Non Morti (GS 2)", testo: "Non Morti con GS ≤ 2 che falliscono il TS contro Scacciare Non Morti vengono distrutti all'istante." }
    ]},
    { livello: 12, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 13, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv.", privilegi: [
        { titolo: "Nuovo Slot Incantesimo (7° Livello)", testo: "Ottieni 1 slot incantesimo di 7° livello (nessun nuovo privilegio di classe base oltre allo sblocco degli slot di 7° livello)." }
    ]},
    { livello: 14, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv.", privilegi: [
        { titolo: "Distruggere Non Morti (GS 3) & Colpo Divino Migliorato", testo: "Non Morti con GS ≤ 3 distrutti al fallimento di Scacciare Non Morti; se il Dominio dà Colpo Divino, i danni extra salgono da 1d8 a 2d8 (1 volta/turno, 0 slot extra)." }
    ]},
    { livello: 15, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Nuovo Slot Incantesimo (8° Livello)", testo: "Ottieni 1 slot incantesimo di 8° livello (nessun nuovo privilegio di classe base oltre allo sblocco degli slot di 8° livello)." }
    ]},
    { livello: 16, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 17, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Distruggere Non Morti (GS 4) & Privilegio di Dominio (17° Livello)", testo: "Non Morti con GS ≤ 4 distrutti al fallimento di Scacciare Non Morti; sblocchi la capacità finale di 17° livello del tuo Dominio." }
    ]},
    { livello: 18, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Incanalare Divinità (3 usi) & Slot di 5° Livello Aumentati", testo: "Recuperi fino a 3 usi di Incanalare Divinità a Riposo Breve o Lungo; gli slot di 5° livello salgono da 2 a 3." }
    ]},
    { livello: 19, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento & Slot di 6° Livello Aumentati", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; gli slot di 6° livello salgono da 1 a 2." }
    ]},
    { livello: 20, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 2 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Intervento Divino Garantito & Slot di 7° Livello Aumentati", testo: "Intervento Divino riesce automaticamente senza tirare 1d100 (resta il limite di 1 successo ogni 7 giorni); gli slot di 7° livello salgono da 1 a 2." }
    ]}
];

const zonaRegoleGeneraliArteficeHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #ffcc00; font-size: 13px;">Regole Generali di Lancio, CD, Focus e Infusioni</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica da Incantatore:</b> Intelligenza.</li>
            <li><b>Preparazione Incantesimi:</b> Prepari un numero di incantesimi da Artefice pari a <b>Mod. Intelligenza + metà del livello da Artefice (arrotondato per difetto, minimo 1)</b>, oltre agli incantesimi sempre preparati della sottoclasse (che non contano in questo limite). Puoi cambiare la lista preparata al termine di un Riposo Lungo.</li>
            <li><b>CD Tiro Salvezza:</b> <b>8 + Bonus di Competenza + Modificatore di Intelligenza</b> (più eventuali bonus da focus o oggetti magici).</li>
            <li><b>Bonus di Attacco con Incantesimo:</b> <b>Bonus di Competenza + Modificatore di Intelligenza</b> (più eventuali bonus da infusioni/focus).</li>
            <li><b>Focus Arcano:</b> Strumenti da artigiano in cui sei competente o un focus arcano dedicato. Sostituisce le componenti materiali senza costo né consumo e, con alcuni privilegi di sottoclasse (come <i>Focus d'Attacco Arcano</i> dell'Artigliere), aggiunge bonus ai danni degli incantesimi da Artefice lanciati tramite esso.</li>
            <li><b>Concentrazione e Rituali:</b> Gli incantesimi che richiedono Concentrazione seguono la regola standard (un solo incantesimo a concentrazione attivo alla volta; TS su Costituzione se subisci danni). Gli incantesimi con tag <b>Rituale</b> possono essere lanciati in forma rituale impiegando <b>10 minuti extra</b> senza consumare uno slot incantesimo.</li>
        </ul>
    </div>
`;

const zonaRegoleGeneraliBarbaroHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #ff7675; font-size: 13px;">Regole Generali di Combattimento, Ira, CD e Risorse</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica Principale e Magia:</b> Forza e Costituzione guidano attacchi, CA senza armatura e PF. Il Barbaro base non ha slot incantesimo; mentre è in <b>Ira</b> non può lanciare incantesimi né mantenere la Concentrazione.</li>
            <li><b>CD e Tiri Salvezza di Classe:</b> Le capacità base e di Cammino che richiedono un TS usano in genere <b>8 + Bonus di Competenza + Mod. Costituzione</b> (o <b>Mod. Forza</b> / <b>Mod. Saggezza</b> dove espressamente indicato dal privilegio o dal Cammino).</li>
            <li><b>Bonus di Attacco e Danni in Mischia:</b> Con armi da mischia basate su Forza aggiungi <b>Bonus di Competenza + Mod. Forza</b> al tiro per colpire e <b>Mod. Forza + bonus d'Ira</b> (+2 al Lv.1, +3 al Lv.9, +4 al Lv.16) ai danni.</li>
            <li><b>Difesa Senza Armatura e Scudi:</b> Senza armatura la CA base è <b>10 + Mod. Destrezza + Mod. Costituzione</b>; l'uso di uno scudo (+2 CA) resta compatibile con questo calcolo e con l'Ira.</li>
            <li><b>Recupero Risorse e Riposi:</b> Gli usi di <b>Ira</b> si recuperano al termine di un <b>Riposo Lungo</b> (infiniti al Lv.20).</li>
        </ul>
    </div>
`;

const zonaRegoleGeneraliBardoHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #d68fff; font-size: 13px;">Regole Generali di Lancio, CD, Focus e Ispirazione</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica da Incantatore:</b> Carisma.</li>
            <li><b>Incantesimi Conosciuti e Sostituzioni:</b> Il Bardo non prepara incantesimi giornalieri ma sceglie quelli conosciuti dalla tabella di classe (e tramite <i>Segreti Magici</i> ai livelli 10, 14 e 17); salendo di livello da Bardo può sostituire 1 incantesimo conosciuto con un altro della lista da Bardo di livello lancabile.</li>
            <li><b>CD Tiro Salvezza:</b> <b>8 + Bonus di Competenza + Modificatore di Carisma</b> (più eventuali bonus da focus o oggetti magici).</li>
            <li><b>Bonus di Attacco con Incantesimo:</b> <b>Bonus di Competenza + Modificatore di Carisma</b> (più eventuali bonus da focus o oggetti magici).</li>
            <li><b>Focus Arcano:</b> Uno strumento musicale (o un focus arcano dedicato) sostituisce le componenti materiali prive di costo in oro né consumate dall'incantesimo.</li>
            <li><b>Ispirazione Bardica, Concentrazione e Rituali:</b> Usi di Ispirazione Bardica = <b>Mod. Carisma (min. 1)</b> per Riposo Lungo (anche Riposo Breve dal Lv.5). Max 1 incantesimo a <b>Concentrazione</b> attivo alla volta (TS su Costituzione se subisci danni). Gli incantesimi conosciuti con tag <b>Rituale</b> possono essere lanciati in forma rituale impiegando <b>10 minuti extra</b> senza consumare uno slot incantesimo.</li>
        </ul>
    </div>
`;

const zonaRegoleGeneraliChiericoHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #66ccff; font-size: 13px;">Regole Generali di Lancio, CD, Focus e Divinità</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica da Incantatore:</b> Saggezza.</li>
            <li><b>Preparazione Incantesimi:</b> Prepari un numero di incantesimi da Chierico pari a <b>Mod. Saggezza + livello da Chierico (minimo 1)</b>, oltre agli <b>Incantesimi di Dominio</b> della sottoclasse che sono sempre preparati e non contano in questo limite. Puoi cambiare la lista preparata al termine di un Riposo Lungo.</li>
            <li><b>CD Tiro Salvezza:</b> <b>8 + Bonus di Competenza + Modificatore di Saggezza</b> (più eventuali bonus da focus o oggetti magici).</li>
            <li><b>Bonus di Attacco con Incantesimo:</b> <b>Bonus di Competenza + Modificatore di Saggezza</b> (più eventuali bonus da focus o oggetti magici).</li>
            <li><b>Focus Arcano:</b> Un <b>Simbolo Sacro</b> (amuleto, reliquiario o emblema consacrato) sostituisce le componenti materiali prive di costo in oro né consumate dall'incantesimo.</li>
            <li><b>Incanalare Divinità, Concentrazione e Rituali:</b> <i>Incanalare Divinità</i> ricarica tutti gli usi spesi a Riposo Breve o Riposo Lungo (0 slot incantesimo). Max 1 incantesimo a <b>Concentrazione</b> attivo alla volta (TS su Costituzione se subisci danni). Gli incantesimi preparati con tag <b>Rituale</b> possono essere lanciati in forma rituale impiegando <b>10 minuti extra</b> senza consumare uno slot incantesimo.</li>
        </ul>
    </div>
`;

const guidaComponentiRitualiSlotHtml = (caratteristicaNome, focusDescrizione) => `
    <div style="background: #181818; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #ffcc00;">Componenti d'incantesimo:</b></div>
        <ul style="margin: 0 0 8px 18px; padding: 0;">
            <li><b>V (Verbale):</b> pronuncia parole mistiche udibili; non puoi lanciarli se sei <b>Muto</b> o in un'area di <i>Silenzio</i>.</li>
            <li><b>S (Somatica):</b> movimenti precisi delle mani/dita; ti serve almeno una mano libera (o la mano con cui impugni l'arma/focus).</li>
            <li><b>M (Materiale):</b> richiede l'oggetto/componente indicato. ${focusDescrizione} Se è indicato un <b>costo in monete d'oro</b> o l'oggetto viene <b>consumato</b>, devi possedere proprio quell'oggetto (il focus non lo sostituisce).</li>
        </ul>
        <div style="margin-bottom: 4px;"><b style="color: #7bed9f;">Come si lancia un Rituale:</b></div>
        <p style="margin: 0 0 6px 0;">
            Solo gli incantesimi con tag <b>Rituale</b> (che conosci o hai preparato) possono essere lanciati come Rituale: aggiungi <b>+10 minuti</b> al tempo di lancio normale, <b>non consumi alcuno slot incantesimo (0 slot)</b> e usi comunque <b>${caratteristicaNome}</b> come caratteristica da incantatore e tutte le componenti richieste.
        </p>
        <div><b style="color: #66ccff;">Come funzionano gli Slot Incantesimo & la Concentrazione:</b></div>
        <p style="margin: 0;">
            Ogni lancio normale (non rituale) consuma <b>1 slot incantesimo</b> di livello uguale o superiore a quello dell'incantesimo; usare uno slot di livello superiore applica l'effetto di livello superiore indicato. Gli incantesimi con <b>Concentrazione</b> richiedono di mantenere la concentrazione (max 1 incantesimo a Concentrazione attivo alla volta) e terminano se perdi la concentrazione (es. TS Costituzione fallito quando subisci danni, oppure se vieni Incapacitato/ucciso).
        </p>
    </div>
`;

const zonaTrucchettiBardoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Carisma",
        "Per il Bardo, puoi usare uno strumento musicale (o focus arcano) come focus per le componenti <b>M</b> prive di costo in oro."
    )}
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Regola dei Trucchetti:</b> si lanciano con <b>1 Azione</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.5;">
        <li><b>Beffa Crudele:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V</b> (nessuna S o M) | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> (effetto fino a fine prossimo turno del bersaglio) | Effetto: <b>1d4 danni psichici</b> (TS Saggezza nega) e il bersaglio ha <b>Svantaggio</b> al prossimo tiro per colpire che effettua prima della fine del suo prossimo turno.</li>
        <li><b>Fiamma Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: <b>1d8 danni radianti</b>; il bersaglio effettua un TS Destrezza (nega tutto il danno) e ignora i benefici di copertura (mezza o tre quarti).</li>
        <li><b>Fiotto d'Acido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> (1 creatura o 2 creature entro 1,5 m l'una dall'altra) | Durata: <b>Istantaneo</b> | Effetto: <b>1d6 danni da acido</b>; ogni bersaglio effettua un TS Destrezza (nega il danno).</li>
        <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> (malus velocità fino all'inizio del tuo prossimo turno) | Effetto: tiro per colpire con incantesimo a distanza; se colpisce infligge <b>1d8 danni da freddo</b> e riduce la velocità del bersaglio di <b>3 m</b> fino all'inizio del tuo prossimo turno.</li>
        <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>Fino a 1 ora</b> | Effetto: nessun danno; produce un effetto sensoriale innocuo, accende o spegne una candela/torcia/piccolo falò, pulisce o sporca un oggetto di max 30 cm³, raffredda/riscalda/insaporisce fino a 30 cm³ di materiale non vivente per 1 ora, oppure crea un marchio/simbolo/gingillo innocuo su una superficie o oggetto per 1 ora (max 3 effetti attivi contemporaneamente).</li>
        <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: nessun danno; crea una mano spettrale fluttuante che può aprire porte non chiuse a chiave, riporre/prendere oggetti da contenitori aperti, versare contenuti di fiale o usare strumenti da ladro (con competenza). Non può attaccare, attivare oggetti magici o trasportare più di 5 kg.</li>
        <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: nessun danno; 1 volta prima che l'incantesimo termini, il bersaglio può tirare <b>1d4</b> e aggiungerlo a una prova di caratteristica a sua scelta (dopo il d20, prima dell'esito).</li>
        <li><b>Luci Danzanti:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (un po' di fosforo, legno bruciato o lucciole) | Gittata: <b>36 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: nessun danno; crea fino a 4 luci grandi come torce che emettono luce fioca nel raggio di 3 m e si muovono fino a 18 m con Azione Bonus.</li>
        <li><b>Messaggio:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (un piccolo pezzo di filo di rame) | Gittata: <b>36 m</b> | Durata: <b>1 round</b> | Effetto: nessun danno; indichi una creatura entro gittata e le sussurri un messaggio; solo lei lo sente e può risponderti con un sussurro (1 round) udibile solo da te. Attraversa superfici solide ma è bloccato da 30 cm di pietra/metallo/piombo o da acqua corrente.</li>
        <li><b>Riparare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (due magneti) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: nessun danno; ripara una singola rottura o strappo in un oggetto (es. catena spezzata, chiave rotta, veste strappata) fino a 30 cm in tutte le dimensioni, purché non ci sia più di 1 rottura/strappo. Non ripristina oggetti magici.</li>
    </ul>
`;

const zonaIncantesimiBardoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Carisma",
        "Per il Bardo, puoi usare uno strumento musicale (o focus arcano) come focus per le componenti <b>M</b> prive di costo in oro."
    )}
    <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Parola Guaritrice:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: 1 creatura a tua scelta che puoi vedere entro 18 m recupera <b>1d4 + Mod. CAR PF</b> (nessun effetto su non morti o costrutti). <i>Slot superiori:</i> +1d4 PF per ogni livello di slot sopra il 1°.</li>
                <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: 1 creatura toccata recupera <b>1d8 + Mod. CAR PF</b> (nessun effetto su non morti o costrutti). <i>Slot superiori:</i> +1d8 PF per ogni livello di slot sopra il 1°.</li>
                <li><b>Risata Incontenibile di Tasha:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (piccole crostate e una piuma agitata nell'aria) | Gittata: <b>9 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: 1 creatura visibile (INT ≥ 4) effettua un TS Saggezza; se fallisce cade <b>Prona</b> ed è <b>Incapacitata</b> (non può agire né fare Reazioni) finché dura l'incantesimo. Ripete il TS alla fine di ogni suo turno e ogni volta che subisce danni (con Vantaggio se il danno viene da una fonte diversa da te).</li>
                <li><b>Dardo Sussurrante:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: una melodia udibile solo da 1 creatura entro gittata infligge <b>3d6 danni psichici</b> (TS Costituzione dimezza) e impedisce al bersaglio di effettuare Reazioni fino all'inizio del suo prossimo turno se fallisce il TS. <i>Slot superiori:</i> +1d6 danni psichici per ogni livello di slot sopra il 1°.</li>
                <li><b>Onda Tonante:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé (cubo di 4,5 m originato da te)</b> | Durata: <b>Istantaneo</b> | Effetto: ogni creatura nell'area effettua un TS Costituzione; se fallisce subisce <b>2d8 danni da tuono</b> ed è spinta di <b>3 m</b> lontano da te (se supera il TS subisce metà danni e non viene spinta). <i>Slot superiori:</i> +1d8 danni da tuono per ogni livello di slot sopra il 1°.</li>
                <li><b>Identificare [Rituale]:</b> Tempo: <b>1 Azione</b> (oppure <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (una perla del valore di almeno 100 mo e una piuma di gufo; la perla non viene consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rivela proprietà, cariche, sintonia e incantesimi attivi su 1 oggetto magico o 1 creatura toccata per tutta la durata dell'incantesimo.</li>
                <li><b>Linguaggi [Rituale]:</b> Tempo: <b>1 Azione</b> (oppure <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (un piccolo modellino a forma di ziggurat in argilla o bronzo) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: la creatura toccata comprende qualsiasi lingua parlata che sente e, quando parla, qualsiasi creatura che conosce almeno una lingua e può sentirla capisce ciò che dice (entro 18 m).</li>
                <li><b>Camuffare Sé:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé</b> | Durata: <b>1 ora</b> | Effetto: modifica l'aspetto di te e del tuo equipaggiamento (altezza fino a 30 cm in più/meno, corporatura, abiti, voce); la percezione fisica resta invariata (prova Intelligenza [Indagare] contro la tua CD incantesimi per smascherarlo).</li>
                <li><b>Ritirata Strategica:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: in ciascuno dei tuoi turni fino alla fine della durata, puoi compiere l'azione di <b>Scatto</b> come <b>Azione Bonus</b>.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Frantumare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (una scheggia di mica) | Gittata: <b>18 m (sfera di raggio 3 m)</b> | Durata: <b>Istantaneo</b> | Effetto: ogni creatura nell'area effettua un TS Costituzione, subendo <b>3d8 danni da tuono</b> se fallisce o metà danni se riesce (strutture/oggetti non magici non vincolati subiscono danno pieno). <i>Slot superiori:</i> +1d8 danni da tuono per ogni livello di slot sopra il 2°.</li>
                <li><b>Immobilizza Persona:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (un piccolo pezzo di ferro dritto) | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: 1 Umanoide visibile effettua un TS Saggezza; se fallisce diventa <b>Paralizzato</b> (incapace di agire/muoversi, attacchi entro 1,5 m sono Colpi Critici automatici se colpiscono). Ripete il TS alla fine di ogni suo turno. <i>Slot superiori:</i> +1 Umanoide bersaglio per ogni livello di slot sopra il 2°.</li>
                <li><b>Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (un ciglio avvolto nella gomma arabica) | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: la creatura toccata diventa <b>Invisibile</b>; termina anticipatamente se attacca o lancia un incantesimo. <i>Slot superiori:</i> +1 creatura bersaglio per ogni livello di slot sopra il 2°.</li>
                <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: pone fine a una singola condizione o malattia sulla creatura toccata tra: <b>Accecato</b>, <b>Assordato</b>, <b>Paralizzato</b> o <b>Avvelenato</b>.</li>
                <li><b>Suggestione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, M</b> (lingua di serpente e un po' di favo o olio d'oliva) | Gittata: <b>9 m</b> | Durata: <b>Fino a 8 ore (Concentrazione)</b> | Effetto: suggerisci una linea d'azione ragionevole (massimo 1-2 frasi) a 1 creatura che può sentirti e capirti; se fallisce un TS Saggezza, la segue per la durata (non può compiere azioni palesemente autolesioniste).</li>
                <li><b>Scassinare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: sblocca un oggetto chiuso a chiave/sbarrato/bloccato magicamente (se era bloccato con <i>Blocca Porte</i>, viene soppresso per 10 minuti). Emette un forte colpo udibile fino a 90 m.</li>
                <li><b>Calmare Emozioni:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera di raggio 6 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: ogni creatura nell'area effettua un TS Carisma (può scegliere di fallire); sopprime gli effetti che causano <b>Affascinato</b> o <b>Spaventato</b> per la durata, oppure rende indifferenti verso bersagli scelti.</li>
                <li><b>Vedere Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (una spruzzata di talco e una piccola quantità di polvere d'argento) | Gittata: <b>Sé</b> | Durata: <b>1 ora</b> | Effetto: vedi creature e oggetti invisibili come se fossero visibili, e vedi nel Piano Etereo (creature/oggetti lì appaiono spettrali e semitrasparenti).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Ipnosi:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>S, M</b> (una fiala di vetro piena di materiale luminoso) | Gittata: <b>36 m (cubo di 9 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: tira <b>5d10</b>; le creature nell'area vengono influenzate in ordine crescente di PF attuali (escludendo quelle già Incapacitate/prive di sensi): ciascuna che non superi i PF rimanenti della riserva diventa <b>Affascinata</b>, <b>Incapacitata</b> e ha velocità <b>0</b> finché non termina l'incantesimo, non subisce danni o qualcuno non usa 1 Azione per scuoterla. <i>Slot superiori:</i> +2d10 PF nella riserva per ogni livello di slot sopra il 3°.</li>
                <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: termina qualsiasi incantesimo di 3° livello o inferiore su 1 creatura, oggetto o effetto magico. Per ogni incantesimo di 4° livello o superiore, effettui una prova di caratteristica usando la tua caratteristica da incantatore (CD = 10 + livello dell'incantesimo); se supera la CD, l'incantesimo termina. <i>Slot superiori:</i> dissolve automaticamente incantesimi di livello pari o inferiore al livello dello slot usato.</li>
                <li><b>Parola Guaritrice di Massa:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>3° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: fino a 6 creature a tua scelta che puoi vedere entro 18 m recuperano <b>1d4 + Mod. CAR PF</b> ciascuna. <i>Slot superiori:</i> +1d4 PF per ogni livello di slot sopra il 3°.</li>
                <li><b>Scena Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (un pizzico di polvere d'argento) | Gittata: <b>36 m (cubo di 6 m)</b> | Durata: <b>Fino a 8 ore (Concentrazione)</b> | Effetto: crea un'illusione visiva, uditiva, olfattiva e termica realistica di un evento/creatura/oggetto; la creatura che usa 1 Azione per ispezionarla effettua una prova di Intelligenza [Indagare] contro la tua CD incantesimi per capire che è un'illusione. <i>Slot superiori:</i> con slot di 6° livello dura 24 ore senza richiedere Concentrazione.</li>
                <li><b>Volare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (una penna d'ala di qualsiasi volatile) | Gittata: <b>Contatto</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: la creatura toccata ottiene una velocità di <b>volare pari a 18 m</b> per la durata. <i>Slot superiori:</i> +1 creatura bersaglio per ogni livello di slot sopra il 3°.</li>
                <li><b>Glifo di Interdizione:</b> Tempo: <b>1 ora</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (incenso e polvere di diamante macinata del valore di almeno 200 mo, consumata dall'incantesimo) | Gittata: <b>Contatto</b> | Durata: <b>Fino a dissoluzione o attivazione</b> | Effetto: tracci un glifo quasi invisibile (CD Percezione/Indagare = tua CD) su una superficie o all'interno di un libro/oggetto (max 4,5 m se si sposta oltre 3 m). Quando scatta, produce l'effetto esplosivo (5d8 danno da acido/freddo/fuoco/fulmine/tuono in raggio 6 m, TS Destrezza dimezza) oppure l'incantesimo immagazzinato. <i>Slot superiori:</i> +1d8 danni per ogni livello di slot sopra il 3° (se usa glifo esplosivo).</li>
                <li><b>Capacità di Comprensione [Rituale]:</b> Tempo: <b>1 Azione</b> (oppure <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (un pizzico di fuliggine e sale) | Gittata: <b>Sé</b> | Durata: <b>1 ora</b> | Effetto: comprendi il significato letterale di qualsiasi lingua scritta che vedi, e puoi decifrare testi magici (richiede 1 minuto per pagina, non concede poteri magici o codici cifrati).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Polimorfismo:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (un bozzolo di bruco) | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: trasforma 1 creatura consenziente (o non consenziente con TS Saggezza fallito) in una Bestia con GS pari o inferiore al GS/livello del bersaglio. Assume i PF e le statistiche della Bestia; quando scende a 0 PF o termina l'incantesimo, torna alla forma normale con i PF precedenti (eventuali danni in eccesso passano ai PF normali).</li>
                <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (una striscia di cuoio avvolta attorno a ciascun arto o appendice) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: il movimento del bersaglio non è ridotto da terreni difficili, e incantesimi o effetti magici non possono né ridurre la sua velocità né renderlo <b>Paralizzato</b> o <b>Trattenuto</b>. Può anche spendere 1,5 m di movimento per fuggire da vincoli non magici o da una presa (<i>Afferrato</i>) senza fare prove.</li>
                <li><b>Porta Dimensionale:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V</b> | Gittata: <b>150 m</b> | Durata: <b>Istantaneo</b> | Effetto: ti teletrasporti in uno spazio libero visibile o immaginato entro 150 m; puoi portare con te 1 creatura consenziente di taglia Pari o Inferiore entro 1,5 m (e il suo equipaggiamento entro il limite di carico). <i>Slot superiori:</i> +1 creatura consenziente per ogni livello di slot sopra il 4°.</li>
                <li><b>Compulsione:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: le creature a tua scelta entro gittata che possono sentirti effettuano un TS Saggezza; se falliscono, in ciascuno dei loro turni devi usare la tua Reazione per imporre loro una direzione di movimento (usando tutta la velocità disponibile) e non possono effettuare attacchi contro di te.</li>
                <li><b>Svanire:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: fino a 5 creature consenzienti entro gittata svaniscono in un piano semietereo: non possono essere bersagliate né danneggiate da creature o effetti sul piano materiale e non possono interagire con esso, ma possono muoversi e vedere lì. Tornano nello spazio più vicino libero alla fine della durata.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Animare Oggetti:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>150 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: anima fino a 10 oggetti non magici non indossati né trasportati entro gittata (ogni oggetto ha statistiche in base alla taglia: Minuscolo, Piccolo, Medio, Grande, Enorme) e li comandi con Azione Bonus. <i>Slot superiori:</i> +2 oggetti animati per ogni livello di slot sopra il 5°.</li>
                <li><b>Sinapsi Statica:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m (sfera di raggio 6 m)</b> | Durata: <b>Istantaneo</b> (malus fino a 1 minuto) | Effetto: esplosione psichica; ogni creatura nell'area effettua un TS Intelligenza, subendo <b>8d6 danni psichici</b> se fallisce o metà danni se riesce. Chi fallisce ha inoltre una "rete sinaptica" per 1 minuto: tira <b>1d6</b> e lo sottrae ai tiri per colpire, prove di caratteristica e TS Costituzione per mantenere la Concentrazione (ripete il TS Intelligenza alla fine di ogni suo turno per porvi fine).</li>
                <li><b>Cura Ferite di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera di raggio 9 m)</b> | Durata: <b>Istantaneo</b> | Effetto: fino a 6 creature a tua scelta nell'area recuperano <b>3d8 + Mod. CAR PF</b> ciascuna. <i>Slot superiori:</i> +1d8 PF per ogni livello di slot sopra il 5°.</li>
                <li><b>Ristorazione Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamanti del valore di almeno 100 mo, consumata dall'incantesimo) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rimuove 1 effetto tra: <b>Affascinato</b> o <b>Spaventato</b>, 1 livello di <b>Affaticamento</b>, una maledizione o sintonia maledetta, una riduzione permanente a un punteggio di caratteristica, o un effetto che riduce i PF massimi.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Danza Irresistibile di Otto:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: 1 creatura visibile inizia a ballare in modo incontenibile: spende tutto il movimento per danzare sul posto, ha <b>Svantaggio</b> ai TS Destrezza e ai tiri per colpire, e gli attacchi contro di lei hanno <b>Vantaggio</b>. Con 1 Azione può fare un TS Saggezza per interrompere l'effetto.</li>
                <li><b>Segreti Magici (Lv. 10 / 14 / 17):</b> l'incantesimo scelto da altra lista consuma <b>1 slot di 6° livello</b> (se è di 6° livello o lanciato con slot di 6°).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Teletrasporto:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V</b> | Gittata: <b>3 m</b> | Durata: <b>Istantaneo</b> | Effetto: teletrasporta te e fino a 8 creature consenzienti (più oggetti non portati) entro gittata verso una destinazione nota sullo stesso piano d'esistenza, con esito dipendente dalla familiarità con il luogo e dal tiro su 1d100.</li>
                <li><b>Segreti Magici (Lv. 14 / 17):</b> l'incantesimo scelto da altra lista consuma <b>1 slot di 7° livello</b> (se è di 7° livello o lanciato con slot di 7°).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Dominare Mostri:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: tenta di soggiogare 1 creatura visibile entro gittata (TS Saggezza; Vantaggio se è già in combattimento con te/alleati). Se fallisce è <b>Affascinata</b> e obbedisce ai tuoi comandi mentali/verbali; ripete il TS quando subisce danni (con Vantaggio se il danno viene da te). <i>Slot superiori:</i> con slot di 9° livello la durata sale a 8 ore.</li>
                <li><b>Segreti Magici (Lv. 17):</b> l'incantesimo scelto da altra lista consuma <b>1 slot di 8° livello</b> (se è di 8° livello o lanciato con slot di 8°).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Parola del Potere Uccidere [via Segreti Magici Lv. 17]:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: se 1 creatura visibile entro gittata ha <b>100 PF o meno</b>, muore all'istante (nessun TS); se ha più di 100 PF, non subisce alcun effetto dall'incantesimo.</li>
                <li><b>Metamorfosi Vera [via Segreti Magici Lv. 17]:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (una goccia di mercurio, un pizzico di gomma arabica e una fiala di fumo) | Gittata: <b>9 m</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: trasforma creatura in creatura (GS/livello adeguato) o oggetto in creatura/oggetto; se mantenuto a Concentrazione per tutta la durata di 1 ora, diventa permanente finché non viene dissolto o ridotto a 0 PF.</li>
            </ul>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBardoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #d68fff; font-size: 13px;">Vantaggi & Meccaniche Chiave del Bardo (0 slot incantesimo)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Ispirazione Bardica (Lv. 1+):</b> Azione Bonus (0 slot), 1 creatura diversa da te entro 18 m che può sentirti, durata 10 min: aggiunge 1d6 (Lv.1), 1d8 (Lv.5), 1d10 (Lv.10), 1d12 (Lv.15) a 1 prova, attacco o TS dopo il d20 (prima dell'esito). Usi = Mod. CAR (min. 1) per Riposo Lungo (anche Riposo Breve dal Lv.5; +1 all'iniziativa se a 0 al Lv.20).</li>
            <li><b>Tuttofare (Lv. 2) & Competenza/Expertise (Lv. 3, 10):</b> +metà Bonus di Competenza (arrotondata per difetto) alle prove senza già Bonus di Competenza (inclusa Iniziativa); raddoppia il Bonus di Competenza su 2 abilità al Lv.3 e su altre 2 al Lv.10.</li>
            <li><b>Canto di Riposo (Lv. 2, 9, 13, 17):</b> +1d6 (Lv.2), +1d8 (Lv.9), +1d10 (Lv.13), +1d12 (Lv.17) PF extra quando si spendono Dadi Vita durante un Riposo Breve (0 slot).</li>
            <li><b>Controastuzia (Lv. 6) & Segreti Magici (Lv. 10, 14, 17):</b> Vantaggio ai TS contro Spaventato/Affascinato entro 9 m (0 slot); impari 2 incantesimi da qualsiasi lista di classe ai livelli 10, 14 e 17 (lancabili con i tuoi slot incantesimo).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">1. Collegio della Sapienza (Lore)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Bonus Competenza & Parole Taglienti:</b> +3 abilità competenti a scelta; quando una creatura visibile entro 18 m effettua un tiro per colpire, una prova di caratteristica o un tiro per i danni, puoi usare la tua Reazione e spendere 1 uso di Ispirazione Bardica (0 slot) per tirare il dado d'ispirazione e sottrarlo al risultato.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Segreti Magici Aggiuntivi:</b> impari 2 incantesimi a tua scelta da qualsiasi lista di classe (di livello che puoi lanciare con i tuoi slot incantesimo).</p>
            <p style="margin: 0;"><b>Lv. 14 — Abilità Impareggiabile:</b> quando effettui una prova di caratteristica, un tiro per colpire o un tiro salvezza, puoi spendere 1 uso di Ispirazione Bardica e aggiungere il dado al tiro (anche dopo il tiro, prima dell'esito).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">2. Collegio del Valore (Valor)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Competenza & Ispirazione in Combattimento:</b> competenza in armature medie, scudi e armi da guerra; una creatura con il tuo dado d'ispirazione può aggiungerlo ai danni di un attacco con arma oppure usare la Reazione per aggiungerlo alla propria CA contro 1 attacco che la colpisce.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Attacco Extra:</b> effettui 2 attacchi invece di 1 quando esegui l'azione di Attacco nel tuo turno.</p>
            <p style="margin: 0;"><b>Lv. 14 — Magia di Guerra:</b> quando usi la tua Azione per lanciare un incantesimo da Bardo, puoi effettuare 1 attacco con un'arma come Azione Bonus.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">3. Collegio della Spada (Swords)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Armature, Stile & Fioriture di Lama:</b> armature medie e scimitarra; scegli Duellare (+2 danni arma a una mano) o Due Armi (+Mod. CAR ai danni dell'arma secondaria). Con l'azione di Attacco la velocità aumenta di +3 m e puoi spendere 1 Ispirazione su colpo per Fioritura Difensiva (+dado a CA e danni), Mobile (+dado danni, spinta 1,5 m + dado e Reazione per muoverti) o Fendente (+dado danni e danni pari al dado a creature adiacenti entro 1,5 m).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Attacco Extra:</b> 2 attacchi con l'azione di Attacco.</p>
            <p style="margin: 0;"><b>Lv. 14 — Fioritura Maestosa:</b> puoi usare le Fioriture di Lama tirando 1d6 senza consumare usi di Ispirazione Bardica.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">4. Collegio dell'Eloquenza (Eloquence)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Parole Argentate & Sminuire:</b> su prove di Persuasione e Inganno, un risultato del d20 pari o inferiore a 9 vale 10; con Azione Bonus e 1 Ispirazione entro 18 m sottrai il dado al prossimo TS del bersaglio.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Lingua Universale & Infezione di Ispirazione:</b> ti fai capire da qualsiasi creatura con almeno una lingua (1h, Mod. CAR volte/Riposo Lungo); se un alleato usa il tuo dado d'ispirazione e fallisce comunque, recuperi l'uso del dado (fino a Mod. CAR volte per Riposo Lungo).</p>
            <p style="margin: 0;"><b>Lv. 14 — Ispirazione Infettiva:</b> quando un alleato riesce in una prova/attacco/TS usando il tuo dado d'ispirazione, puoi dare subito 1 dado d'ispirazione (1d6) gratis a un'altra creatura entro 18 m (fino a Mod. CAR volte per Riposo Lungo).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">5. Collegio del Crepuscolo (Whispers / Ombra)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Lame Psichiche & Parole di Terrore:</b> quando colpisci con un'arma (1/turno) puoi spendere 1 Ispirazione per +2d6 danni psichici extra (3d6 al Lv.5, 5d6 al Lv.10, 8d6 al Lv.15); parlando 1 min da solo con una creatura, TS Saggezza o è Spaventata per 1 ora.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Manto d'Ombra:</b> con 1 Azione (o Reazione entro 1,5 m da una creatura che muore) catturi l'ombra per assumere l'aspetto di una creatura umanoide media con Vantaggio a Furtività e Inganno (1 ora, 1 uso per Riposo Breve o Lungo).</p>
            <p style="margin: 0;"><b>Lv. 14 — Conoscenza dell'Ombra:</b> 1 volta per Riposo Lungo (1 minuto, 1 Azione), assumi una forma d'ombra incorporea con Resistenza ai danni contundenti, perforanti e taglienti non magici e puoi passare attraverso spazi stretti.</p>
        </div>
    </div>
`;

const zonaTrucchettiArteficeHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Intelligenza",
        "Per l'Artefice, puoi usare uno specifico set di strumenti da artigiano o da ladro in cui sei competente come focus arcano per le componenti <b>M</b> prive di costo in oro."
    )}
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Regola dei Trucchetti:</b> si lanciano con <b>1 Azione</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.5;">
        <li><b>Fiamma Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: <b>1d8 danni radianti</b> (TS Destrezza nega; ignora copertura).</li>
        <li><b>Fiotto d'Acido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> (1 creatura o 2 creature adiacenti entro 1,5 m) | Durata: <b>Istantaneo</b> | Effetto: <b>1d6 danni da acido</b> per bersaglio (TS Destrezza nega).</li>
        <li><b>Dardo di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: tiro per colpire con incantesimo a distanza; se colpisce infligge <b>1d10 danni da fuoco</b> (oggetti infiammabili non indossati prendono fuoco se non trattenuti).</li>
        <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: tiro per colpire con incantesimo a distanza; se colpisce infligge <b>1d8 danni da freddo</b> e riduce la velocità del bersaglio di <b>3 m</b> fino all'inizio del tuo prossimo turno.</li>
        <li><b>Riparare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (due magneti) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: ripara 1 singola rottura o strappo fino a 30 cm in un oggetto non magico.</li>
        <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>Fino a 1 ora</b> | Effetto: effetti sensoriali innocui, accende/spegne piccole fiamme, pulisce/sporca piccoli oggetti o crea marchi/gingilli innocui per 1 ora.</li>
        <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: mano spettrale fluttuante che manipola oggetti leggeri (fino a 5 kg), apre porte sbloccate o usa strumenti da ladro; non attacca.</li>
        <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a 1 prova di caratteristica prima della fine della durata.</li>
    </ul>
`;

const zonaIncantesimiArteficeHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Intelligenza",
        "Per l'Artefice, puoi usare uno specifico set di strumenti da artigiano o da ladro in cui sei competente come focus arcano per le componenti <b>M</b> prive di costo in oro."
    )}
    <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: cura <b>1d8 + Mod. INT PF</b>. <i>Slot superiori:</i> +1d8 PF per slot sopra il 1°.</li>
                <li><b>Dardo Incantato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: crea 3 dardi di forza che colpiscono automaticamente bersagli visibili entro gittata; ciascun dardo infligge <b>1d4 + 1 danni da forza</b>. <i>Slot superiori:</i> +1 dardo per ogni slot sopra il 1°.</li>
                <li><b>Unto:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (acqua o grasso di maiale) | Gittata: <b>18 m (quadrato di 3 m)</b> | Durata: <b>1 minuto</b> | Effetto: terreno difficile; creature che entrano o terminano il turno nell'area fanno un TS Destrezza o cadono <b>Prone</b>. Se incendiato, infligge <b>2d4 danni da fuoco</b> a chi entra o inizia il turno nell'area.</li>
                <li><b>Identificare [Rituale]:</b> Tempo: <b>1 Azione</b> (o <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (perla da 100+ mo e piuma di gufo; non consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rivela proprietà, cariche e incantesimi attivi di 1 oggetto magico o creatura.</li>
                <li><b>Allarme [Rituale]:</b> Tempo: <b>1 minuto</b> (o <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (un campanello d'argento e un pezzo di filo metallico sottile) | Gittata: <b>9 m (cubo di 6 m)</b> | Durata: <b>8 ore</b> | Effetto: avvisa con un segnale mentale (entro 1,6 km) o udibile (60 s) se creature Minuscole o più grandi entrano nell'area senza pronunciare la parola d'ordine.</li>
                <li><b>Scudo della Fede:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (un piccolo pezzo di pergamena con del testo sacro) | Gittata: <b>18 m</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: un campo luccicante conferisce <b>+2 alla CA</b> a 1 creatura a scelta entro gittata.</li>
                <li><b>Ritirata Strategica:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: puoi compiere l'azione di <b>Scatto</b> come <b>Azione Bonus</b> in ciascuno dei tuoi turni.</li>
                <li><b>Incantesimi di Specializzazione (1° liv., sempre preparati senza contare nel limite):</b> <i>Scudo</i> (Reazione, V/S, <b>+5 CA</b> fino all'inizio del prossimo turno; 1° liv.), <i>Onde d'Urto</i> (1 Azione, V/S, cubo 4,5 m, <b>2d8 forza</b> + spinta 3 m, TS Costituzione dimezza/nega; +1d8 per slot sopra 1°), <i>Tuononda</i> (1 Azione, V/S, 36 m, <b>2d8 tuono</b> + udibile a 90 m, TS Costituzione dimezza; +1d8 per slot sopra 1°), <i>Eroismo</i> (1 Azione, V/S, contatto, 1 min Concentrazione, PF temp. = Mod. INT ogni turno e immunità a Spaventato; +1 creatura per slot sopra 1°), <i>Marchio del Cacciatore</i> (Azione Bonus, V, 27 m, 1 ora Concentrazione, <b>+1d6 danni extra</b> con attacchi con arma e Vantaggio a Percezione/Sopravvivenza sul bersaglio).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Riscaldare il Metallo:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (un pezzo di ferro e una fiamma) | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: roventa un oggetto metallico manufatto visibile; chi lo tocca subisce <b>2d8 danni da fuoco</b> (e con Azione Bonus nei turni successivi infliggi altri <b>2d8 danni da fuoco</b>; se indossa/impugna il metallo, TS Costituzione o lascia andare/Svantaggio a colpire e prove). <i>Slot superiori:</i> +1d8 danni da fuoco per ogni slot sopra il 2°.</li>
                <li><b>Frantumare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (una scheggia di mica) | Gittata: <b>18 m (sfera di raggio 3 m)</b> | Durata: <b>Istantaneo</b> | Effetto: <b>3d8 danni da tuono</b> nell'area (TS Costituzione dimezza). <i>Slot superiori:</i> +1d8 danni per ogni slot sopra il 2°.</li>
                <li><b>Raggio Rovente:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: crea 3 raggi di fuoco; per ciascun raggio effettui un tiro per colpire con incantesimo a distanza che infligge <b>2d6 danni da fuoco</b> se colpisce. <i>Slot superiori:</i> +1 raggio per ogni slot sopra il 2°.</li>
                <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rimuove Accecato, Assordato, Paralizzato o Avvelenato dalla creatura toccata.</li>
                <li><b>Vedere Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (talco e polvere d'argento) | Gittata: <b>Sé</b> | Durata: <b>1 ora</b> | Effetto: vedi creature e oggetti invisibili e nel Piano Etereo.</li>
                <li><b>Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (ciglio nella gomma arabica) | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: bersaglio Invisibile finché non attacca o lancia incantesimi. <i>Slot superiori:</i> +1 bersaglio per slot sopra il 2°.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Palla di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (una pallina di guano di pipistrello e zolfo) | Gittata: <b>45 m (sfera di raggio 6 m)</b> | Durata: <b>Istantaneo</b> | Effetto: esplosione di fiamme; ogni creatura nell'area effettua un TS Destrezza, subendo <b>8d6 danni da fuoco</b> se fallisce o metà danni se riesce. <i>Slot superiori:</i> +1d6 danni da fuoco per ogni slot sopra il 3°.</li>
                <li><b>Fulmine:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (un pezzetto di pelliccia e una bacchetta di vetro/ambra/cristallo) | Gittata: <b>Linea lunga 30 m e larga 1,5 m</b> | Durata: <b>Istantaneo</b> | Effetto: <b>8d6 danni da fulmine</b> lungo la linea (TS Destrezza dimezza). <i>Slot superiori:</i> +1d6 danni da fulmine per ogni slot sopra il 3°.</li>
                <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: termina incantesimi di 3° livello o inferiore (o superiori con prova di Intelligenza CD = 10 + livello incantesimo). <i>Slot superiori:</i> dissolve automaticamente incantesimi di livello pari o inferiore allo slot usato.</li>
                <li><b>Glifo di Interdizione:</b> Tempo: <b>1 ora</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (incenso e polvere di diamante da 200+ mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Fino a dissoluzione o attivazione</b> | Effetto: glifo esplosivo (5d8 danni elementali, TS Destrezza dimezza) o incantesimo immagazzinato. <i>Slot superiori:</i> +1d8 danni per slot sopra il 3°.</li>
                <li><b>Volare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (penna d'ala di volatile) | Gittata: <b>Contatto</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: velocità di volare <b>18 m</b> per la durata. <i>Slot superiori:</i> +1 creatura bersaglio per slot sopra il 3°.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Scudo di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (un pezzetto di fosforo per scudo caldo o una lucciola/fosforo per scudo freddo) | Gittata: <b>Sé</b> | Durata: <b>10 minuti</b> | Effetto: Resistenza ai danni da freddo (scudo caldo) o da fuoco (scudo freddo); chi ti colpisce con un attacco in mischia entro 1,5 m subisce <b>2d8 danni da fuoco</b> (scudo caldo) o <b>2d8 danni da freddo</b> (scudo freddo). <i>Slot superiori:</i> +1d8 danni di ritorsione per ogni slot sopra il 4°.</li>
                <li><b>Fabbricare:</b> Tempo: <b>10 minuti</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>15 m</b> | Durata: <b>Istantaneo</b> | Effetto: converte materia grezza visibile in un oggetto non magico dello stesso materiale (es. metallo, legno, pietra), fino a taglia Grande (o fino a 3 m³ di materiale grezzo non lavorato).</li>
                <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (striscia di cuoio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: immunità a terreni difficili, riduzioni magiche della velocità e condizioni Paralizzato/Trattenuto per la durata.</li>
                <li><b>Evoca Costrutto:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (un'urna o scatola ornamentale del valore di almeno 400 mo; non consumata) | Gittata: <b>27 m</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: evoca uno spirito Costrutto (Terra, Fuoco o Metallo) che agisce subito dopo il tuo turno e segue i tuoi comandi verbali. <i>Slot superiori:</i> potenzia il Costrutto (Multiattacco, PF, danni) in base al livello dello slot.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Animare Oggetti:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>150 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: anima fino a 10 oggetti non magici non indossati né trasportati entro gittata. <i>Slot superiori:</i> +2 oggetti per slot sopra il 5°.</li>
                <li><b>Ristorazione Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamanti da 100+ mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rimuove Affascinato/Spaventato, 1 livello di Affaticamento, maledizioni, riduzioni di caratteristica o riduzioni di PF massimi.</li>
                <li><b>Creazione:</b> Tempo: <b>1 minuto</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (un pezzetto di materiale del tipo dell'oggetto da creare) | Gittata: <b>9 m</b> | Durata: <b>Speciale (da 1 minuto a 24 ore in base al materiale)</b> | Effetto: crea un oggetto non magico di materia vegetale, pietra, cristallo o metallo prezioso (es. ferro, argento, oro, platino, mithral, adamantio). <i>Slot superiori:</i> aumenta la taglia massima dell'oggetto creato.</li>
                <li><b>Cerchio di Teletrasporto:</b> Tempo: <b>1 minuto</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, M</b> (gesso e inchiostro rari infusi con polvere di diamanti del valore di almeno 50 mo, consumata) | Gittata: <b>3 m</b> | Durata: <b>1 round</b> | Effetto: apre un portale di 3 m verso un cerchio di teletrasporto permanente noto su questo piano; chiunque entri nel portale viene teletrasportato all'istante.</li>
            </ul>
        </div>
    </div>
`;

const zonaTrucchettiChiericoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Saggezza",
        "Per il Chierico, puoi usare un Simbolo Sacro come focus per le componenti <b>M</b> prive di costo in oro."
    )}
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Regola dei Trucchetti:</b> si lanciano con <b>1 Azione</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17. Dal Lv.8, se il Dominio concede <i>Incantesimi Potenti</i>, aggiungi +Mod. SAG ai danni dei trucchetti da Chierico (1 volta per bersaglio per lancio/turno).
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.5;">
        <li><b>Fiamma Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: <b>1d8 danni radianti</b>; il bersaglio effettua un TS Destrezza (nega tutto il danno) e ignora i benefici di copertura (mezza o tre quarti).</li>
        <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: nessun danno; 1 volta prima della fine della durata, il bersaglio può tirare <b>1d4</b> e aggiungerlo a una prova di caratteristica a sua scelta (dopo il d20, prima dell'esito).</li>
        <li><b>Luce:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, M</b> (una lucciola o muschio fosforescente) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: nessun danno; l'oggetto toccato (max 3 m in ogni dimensione, non indossato/trasportato da creatura ostile a meno che non fallisca un TS Destrezza) emana luce brillante per 6 m e luce fioca per altri 6 m.</li>
        <li><b>Resistenza:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (un piccolo mantello in miniatura) | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: nessun danno; 1 volta prima della fine della durata, il bersaglio può tirare <b>1d4</b> e aggiungerlo a un tiro salvezza a sua scelta (dopo il d20, prima dell'esito).</li>
        <li><b>Taumaturgia:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>Fino a 1 minuto</b> | Effetto: nessun danno; manifesti un piccolo miracolo (voce fino a 3x più forte, fiamme tremolanti/cambiano colore, vibrazioni innocue sul terreno, suono istantaneo, apertura/chiusura improvvisa di porte/finestre non bloccate o alterazione dell'aspetto degli occhi; max 3 effetti attivi).</li>
        <li><b>Intimorire / Tolleranza al Dolore (opzioni comuni da Chierico):</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> (<i>Intimorire</i>) o <b>Sé</b> (<i>Tolleranza al Dolore</i>) | Durata: <b>Istantaneo</b> o <b>1 round</b> | Effetto: <i>Intimorire</i> infligge <b>1d8 danni necrotici</b> (TS Saggezza nega); <i>Tolleranza al Dolore</i> riduce di <b>1d12</b> (scala con i dadi trucchetto) i danni contundenti, perforanti e taglienti subiti da armi non magiche fino all'inizio del tuo prossimo turno.</li>
    </ul>
`;

const zonaIncantesimiChiericoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Saggezza",
        "Per il Chierico, puoi usare un Simbolo Sacro come focus per le componenti <b>M</b> prive di costo in oro."
    )}
    <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: 1 creatura toccata recupera <b>1d8 + Mod. SAG PF</b> (nessun effetto su non morti o costrutti). <i>Slot superiori:</i> +1d8 PF per ogni livello di slot sopra il 1°.</li>
                <li><b>Parola Guaritrice:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: 1 creatura visibile entro 18 m recupera <b>1d4 + Mod. SAG PF</b>. <i>Slot superiori:</i> +1d4 PF per ogni livello di slot sopra il 1°.</li>
                <li><b>Guida Divina:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: raggio di luce infligge <b>4d6 danni radianti</b> su tiro per colpire con incantesimo a distanza, e il prossimo tiro per colpire contro quel bersaglio prima della fine del tuo prossimo turno ha <b>Vantaggio</b>. <i>Slot superiori:</i> +1d6 danni radianti per ogni livello di slot sopra il 1°.</li>
                <li><b>Scudo della Fede:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (piccola pergamena con testo sacro) | Gittata: <b>18 m</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: <b>+2 alla CA</b> del bersaglio per la durata.</li>
                <li><b>Bene / Male:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (acqua benedetta o spruzzata di sangue/incenso) | Gittata: <b>9 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: <i>Bene</i> (fino a 3 creature: <b>+1d4</b> a tiri per colpire e TS); <i>Male</i> (fino a 3 creature su TS Carisma: <b>-1d4</b> a tiri per colpire e TS). <i>Slot superiori:</i> +1 creatura bersaglio per ogni livello di slot sopra il 1°.</li>
                <li><b>Individuazione del Magico [Rituale]:</b> Tempo: <b>1 Azione</b> (o <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé (raggio 9 m)</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: percepisci la presenza di magia entro 9 m e con 1 Azione vedi un'aura debole attorno a creature/oggetti magici e individui la loro scuola di magia.</li>
                <li><b>Santuario:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (un piccolo specchio d'argento) | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: protegge 1 creatura entro gittata: chi tenta di attaccarla o bersagliarla con un incantesimo nocivo deve superare un TS Saggezza o scegliere un altro bersaglio / perdere l'attacco o l'incantesimo. Termina se la creatura protetta attacca o lancia un incantesimo che infligge danni/colpisce una creatura.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Arma Spirituale:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto</b> | Effetto: crea un'arma spettrale fluttuante; al lancio e con Azione Bonus nei turni successivi puoi muoverla fino a 6 m e fare 1 attacco con incantesimo in mischia (<b>1d8 + Mod. SAG danni da forza</b>). <i>Slot superiori:</i> +1d8 danni ogni 2 livelli di slot sopra il 2° (slot 4°, 6°, 8°).</li>
                <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rimuove 1 condizione o malattia tra: <b>Accecato</b>, <b>Assordato</b>, <b>Paralizzato</b> o <b>Avvelenato</b>.</li>
                <li><b>Preghiera di Guarigione:</b> Tempo: <b>10 minuti</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>Istantaneo</b> | Effetto: fino a 6 creature a tua scelta che puoi vedere entro gittata recuperano <b>2d8 + Mod. SAG PF</b> ciascuna. <i>Slot superiori:</i> +1d8 PF per ogni livello di slot sopra il 2°.</li>
                <li><b>Calmare Emozioni:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera di raggio 6 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: TS Carisma; sopprime Affascinato/Spaventato o rende indifferenti verso bersagli scelti.</li>
                <li><b>Protezione dal Veleno:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: neutralizza i veleni presenti nel bersaglio, concede <b>Vantaggio</b> ai TS contro il veleno e <b>Resistenza</b> ai danni da veleno.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Spiriti Guardiani:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (un simbolo sacro) | Gittata: <b>Sé (raggio 4,5 m)</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: spiriti volteggiano attorno a te: l'area è terreno difficile per i nemici; quando un nemico entra nell'area per la prima volta in un turno o vi inizia il turno, fa un TS Saggezza e subisce <b>3d8 danni radianti o necrotici</b> (a tua scelta; metà danni se supera il TS). <i>Slot superiori:</i> +1d8 danni per ogni livello di slot sopra il 3°.</li>
                <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: termina incantesimi di 3° livello o inferiore (o superiori con prova di Saggezza CD = 10 + livello incantesimo). <i>Slot superiori:</i> dissolve automaticamente incantesimi di livello pari o inferiore allo slot usato.</li>
                <li><b>Revivificare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (diamanti del valore di almeno 300 mo, consumati dall'incantesimo) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: riporta in vita con <b>1 PF</b> una creatura morta da non più di 1 minuto (non riporta in vita creature morte di vecchiaia o prive di parti vitali).</li>
                <li><b>Glifo di Interdizione:</b> Tempo: <b>1 ora</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (incenso e polvere di diamante da 200+ mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Fino a dissoluzione o attivazione</b> | Effetto: glifo esplosivo (5d8 danni elementali, TS Destrezza dimezza) o incantesimo immagazzinato. <i>Slot superiori:</i> +1d8 danni per slot sopra il 3°.</li>
                <li><b>Luce del Giorno:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 ora</b> | Effetto: crea luce solare brillante in raggio di 18 m e luce fioca per altri 18 m (dissolve oscurità creata da incantesimi di 3° livello o inferiore).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Guardiano della Fede:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>8 ore</b> | Effetto: appare un guardiano spettrale Large in uno spazio libero entro gittata; quando una creatura ostile a te entra o inizia il turno entro 3 m da lui, fa un TS Destrezza o subisce <b>20 danni da radiante</b> (10 danni se supera il TS). Termina dopo aver inflitto 60 danni totali o allo scadere della durata.</li>
                <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (striscia di cuoio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: immunità a terreni difficili, riduzioni magiche della velocità e condizioni Paralizzato/Trattenuto.</li>
                <li><b>Esilio:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (un oggetto sgradevole per il bersaglio) | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: 1 creatura visibile effettua un TS Carisma; se fallisce viene trasportata in un piano semietereo inoffensivo per la durata (se è nativa di un altro piano, se resta lì per tutta la durata non torna e vi rimane in modo permanente). <i>Slot superiori:</i> +1 creatura bersaglio per ogni livello di slot sopra il 4°.</li>
                <li><b>Divinazione [Rituale]:</b> Tempo: <b>1 Azione</b> (o <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (incenso e una bacchetta d'offerta o bastoncini consacrati del valore di almeno 25 mo, consumati) | Gittata: <b>Sé</b> | Durata: <b>Istantaneo</b> | Effetto: ricevi un responso veritiero su un evento o azione specifica che accadrà entro 7 giorni.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Colonna di Fiamma:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (un pizzico di zolfo) | Gittata: <b>18 m (cilindro di raggio 3 m, alto 12 m)</b> | Durata: <b>Istantaneo</b> | Effetto: colonna di fuoco sacro: ogni creatura nell'area fa un TS Destrezza, subendo <b>4d6 danni da fuoco + 4d6 danni radianti</b> se fallisce o metà danni se riesce. <i>Slot superiori:</i> +1d6 fuoco e +1d6 radiante per ogni livello di slot sopra il 5°.</li>
                <li><b>Cura Ferite di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera di raggio 9 m)</b> | Durata: <b>Istantaneo</b> | Effetto: fino a 6 creature a tua scelta nell'area recuperano <b>3d8 + Mod. SAG PF</b> ciascuna. <i>Slot superiori:</i> +1d8 PF per ogni livello di slot sopra il 5°.</li>
                <li><b>Ristorazione Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamanti da 100+ mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rimuove Affascinato/Spaventato, 1 livello di Affaticamento, maledizioni, riduzioni di caratteristica o riduzioni di PF massimi.</li>
                <li><b>Scrutare:</b> Tempo: <b>10 minuti</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (un focus del valore di almeno 1.000 mo, come una sfera di cristallo, specchio d'argento o fonte sacra) | Gittata: <b>Speciale</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: osservi e ascolti una creatura nota su questo piano (con TS Saggezza del bersaglio modificato dalla familiarità/connessione).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Guarigione:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: un'ondata di energia positiva ripristina <b>70 PF</b> a 1 creatura visibile entro gittata; pone inoltre fine a Cecità, Sordità e a qualsiasi malattia. <i>Slot superiori:</i> +10 PF curati per ogni livello di slot sopra il 6°.</li>
                <li><b>Banchetto degli Eroi:</b> Tempo: <b>10 minuti</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (una coppa ingemmata del valore di almeno 1.000 mo, consumata dall'incantesimo) | Gittata: <b>9 m</b> | Durata: <b>Istantaneo (effetti del banchetto durano 24 ore)</b> | Effetto: crea un banchetto per te e fino a 11 creature: immunità a veleno e malattia, immunità a Spaventato, Vantaggio ai TS Saggezza e +2d10 PF massimi per 24 ore.</li>
                <li><b>Barriera di Lame:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: crea una parete o un cerchio di lame vorticanti (fino a 30 m di lunghezza, 6 m di altezza, 1,5 m di spessore); chi entra o termina il turno nell'area fa un TS Destrezza o subisce <b>6d10 danni taglienti</b> (metà danni se supera il TS). <i>Slot superiori:</i> +1d10 danni taglienti per ogni livello di slot sopra il 6°.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Tempesta di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>45 m (fino a dieci cubi contigui da 3 m ciascuno)</b> | Durata: <b>Istantaneo</b> | Effetto: pioggia di fiamme; ogni creatura nei cubi scelti effettua un TS Destrezza, subendo <b>7d10 danni da fuoco</b> se fallisce o metà danni se riesce.</li>
                <li><b>Resurrezione:</b> Tempo: <b>1 ora</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (un diamante del valore di almeno 1.000 mo, consumato dall'incantesimo) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: riporta in vita con tutti i PF una creatura morta da non più di 1 mese (non riporta in vita creature morte di vecchiaia). Il bersaglio ha -4 a tiri per colpire, prove di caratteristica e TS finché non completa un Riposo Lungo (ridotto di -1 dopo ogni Riposo Lungo).</li>
                <li><b>Spostamento Planare:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (una verga biforcuta in metallo prezioso del valore di almeno 250 mo, sintonizzata al piano di destinazione) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: trasporta te e fino a 8 creature consenzienti verso un altro piano d'esistenza o verso un portale/punto noto su quel piano.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Aura Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (un piccolo reliquiario del valore di almeno 500 mo) | Gittata: <b>Sé (raggio 9 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: emani luce divina: le creature amiche nell'area hanno <b>Vantaggio</b> a tutti i TS e i nemici hanno <b>Svantaggio</b> ai tiri per colpire contro di loro; inoltre, se una creatura ostile colpisce in mischia entro 1,5 m una creatura amica nell'area, fa un TS Costituzione o è <b>Accecata</b> fino alla fine del tuo prossimo turno.</li>
                <li><b>Terremoto:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (una manciata di terra, rocce e argilla) | Gittata: <b>150 m (cerchio di raggio 30 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: scuote intensamente il terreno (terreno difficile, concentrazione interrotta su TS Costituzione, fessure/crepe e crolli di strutture); al termine di ogni turno delle creature sul terreno, TS Destrezza o cadono <b>Prone</b>.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Guarigione di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: un'ondata di energia curativa ripristina fino a <b>700 PF</b> complessivi distribuiti a tua scelta tra creature visibili entro gittata (nessuna creatura può ricevere più PF di quanti ne manchino al suo massimo); rimuove inoltre malattie e le condizioni <b>Accecato</b> e <b>Assordato</b> dai bersagli curati.</li>
                <li><b>Proiezione Astrale:</b> Tempo: <b>1 ora</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (una giada del valore di almeno 1.000 mo per creatura e una barra d'argento finemente intagliata del valore di almeno 100 mo per creatura, consumate dall'incantesimo) | Gittata: <b>3 m</b> | Durata: <b>Speciale</b> | Effetto: proietta te e fino a 8 creature consenzienti nel Piano Astrale con corpi astrali collegati da un cordone d'argento ai corpi fisici lasciati dormienti.</li>
            </ul>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiChiericoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #66ccff; font-size: 13px;">Regole Chiave del Chierico (Incanalare Divinità & Soglie)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Incanalare Divinità (Lv. 2+, 0 slot incantesimo):</b> usi per Riposo Breve o Lungo: <b>1</b> (Lv.2), <b>2</b> (Lv.6), <b>3</b> (Lv.18). Condivide la risorsa tra <i>Scacciare Non Morti</i>, il potere del Dominio e <i>Recuperare Potere Divino</i> (opzione Tasha: Azione Bonus, 1 uso, recupera 1 slot speso di livello ≤ metà Bonus di Competenza arrotondato per eccesso, max 5° liv.).</li>
            <li><b>Distruggere Non Morti (Lv. 5+):</b> distrugge all'istante Non Morti che falliscono il TS su Saggezza contro <i>Scacciare Non Morti</i> con GS ≤ <b>1/2</b> (Lv.5), <b>1</b> (Lv.8), <b>2</b> (Lv.11), <b>3</b> (Lv.14), <b>4</b> (Lv.17).</li>
            <li><b>Colpo Divino / Incantesimi Potenti (Lv. 8+) & Intervento Divino (Lv. 10 / Lv. 20):</b> +1d8 danni del Dominio 1 volta/turno con arma (+2d8 al Lv.14) oppure +Mod. SAG ai trucchetti da Chierico; <i>Intervento Divino</i> (1 Azione, 0 slot) tira 1d100 ≤ livello Chierico (7 giorni se riesce, Riposo Lungo se fallisce; successo automatico al Lv.20).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">1. Dominio della Vita</h5>
            <p style="margin: 0;"><b>Lv. 1 — Discepolo della Vita & Competenze:</b> competenza armature pesanti; incantesimi di cura di 1° liv.+ curano <b>+2 + livello slot</b> PF (0 slot extra). <b>Lv. 2 — Preservare Vita (Incanalare Divinità):</b> 1 Azione, 1 uso, riserva di <b>5 x livello Chierico PF</b> divisa tra creature entro 9 m (max metà PF massimi per creatura; no non morti/costrutti). <b>Lv. 6 — Guaritore Benedetto:</b> curando un'altra creatura con incantesimo di 1° liv.+ recuperi anche tu <b>2 + livello slot</b> PF. <b>Lv. 8 — Colpo Divino:</b> +1d8 danni radianti 1 volta/turno con arma (+2d8 Lv.14). <b>Lv. 17 — Guarigione Suprema:</b> dadi di cura al valore massimo anziché tirati.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">2. Dominio della Luce</h5>
            <p style="margin: 0;"><b>Lv. 1 — Bagliore Protettivo & Trucchetto Luce:</b> impara <i>Luce</i>; Reazione (usi = Mod. SAG, min. 1, Riposo Lungo) per imporre Svantaggio a 1 attacco contro di te entro 9 m (se non Accecato/Incapacitato). <b>Lv. 2 — Bagliore dell'Alba (Incanalare Divinità):</b> 1 Azione, 1 uso, dissolve oscurità magica e infligge <b>2d10 + livello Chierico danni radianti</b> ai nemici entro 9 m (TS Costituzione dimezza). <b>Lv. 6 — Bagliore Migliorato:</b> usi Bagliore Protettivo anche per attacchi entro 9 m verso altre creature. <b>Lv. 8 — Incantesimi Potenti:</b> +Mod. SAG ai danni dei trucchetti da Chierico. <b>Lv. 17 — Corona di Luce:</b> 1 Azione (1/Riposo Lungo, 1 min), luce solare brillante 18 m (+18 m fioca): nemici hanno Svantaggio ai TS contro incantesimi fuoco/radianti e subiscono 5 danni radianti a inizio turno se esposti.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">3. Dominio della Guerra</h5>
            <p style="margin: 0;"><b>Lv. 1 — Sacerdote della Guerra & Competenze:</b> armature pesanti e armi da guerra; dopo l'azione di Attacco puoi fare 1 attacco arma con Azione Bonus (usi = Mod. SAG, min. 1, Riposo Lungo). <b>Lv. 2 — Colpo Guidato (Incanalare Divinità):</b> 1 uso per aggiungere <b>+10</b> a un tiro per colpire (dopo aver visto il tiro, prima dell'esito). <b>Lv. 6 — Colpo Guidato del Dio della Guerra:</b> applichi il +10 a te o un alleato entro 9 m (Reazione se su un alleato). <b>Lv. 8 — Colpo Divino:</b> +1d8 danni extra del tipo dell'arma 1 volta/turno (+2d8 Lv.14). <b>Lv. 17 — Avatar della Battaglia:</b> Resistenza a contundenti, perforanti e taglienti da armi non magiche (finché cosciente e non incapacitato).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">4. Dominio della Tempesta</h5>
            <p style="margin: 0;"><b>Lv. 1 — Ira della Tempesta & Competenze:</b> armature pesanti e armi da guerra; Reazione (usi = Mod. SAG, min. 1, Riposo Lungo) quando colpito entro 1,5 m: TS Destrezza o <b>2d8 danni fulmine o tuono</b> (metà se riuscito). <b>Lv. 2 — Colpo Distruttivo (Incanalare Divinità):</b> 1 uso per infliggere il danno massimo anziché tirare i dadi di danno fulmine o tuono. <b>Lv. 6 — Colpo Tonante:</b> danni da fulmine con incantesimo spingono fino a 3 m creature Grande o inferiore (0 slot/azioni extra). <b>Lv. 8 — Colpo Divino:</b> +1d8 danni da tuono 1 volta/turno con arma (+2d8 Lv.14). <b>Lv. 17 — Nato dalla Tempesta:</b> velocità di volo pari alla velocità di camminata all'aperto/non in spazi chiusi.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">5. Dominio dell'Inganno</h5>
            <p style="margin: 0;"><b>Lv. 1 — Benedizione del Trickster:</b> 1 Azione (0 slot), tocca 1 creatura consenziente (anche te stesso): Vantaggio a Destrezza (Furtività) per 1 ora o finché non riusi il privilegio. <b>Lv. 2 — Duplicazione Spettrale (Incanalare Divinità):</b> 1 Azione, 1 uso, duplicato illusorio entro 9 m (1 min, Concentrazione); Azione Bonus per muoverlo fino a 9 m e lanciare incantesimi dalla sua posizione. <b>Lv. 6 — Mantello del Duplice (Incanalare Divinità):</b> 1 Azione, 1 uso, Invisibile fino a fine prossimo turno (termina se attacchi o lanci incantesimi). <b>Lv. 8 — Colpo Divino:</b> +1d8 danni da veleno 1 volta/turno con arma (+2d8 Lv.14). <b>Lv. 17 — Duplicazione Migliorata:</b> fino a 4 duplicati mossi insieme con Azione Bonus.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiArteficeHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ffcc00; font-size: 13px;">Infusioni & Vantaggi dell'Artefice (0 slot incantesimo)</b>
        <p style="margin: 4px 0 6px 0; color: #ccc;">Si applicano a fine Riposo Lungo su oggetti <b>non magici</b> usando strumenti competenti (<b>0 slot</b>). Bonus base <b>+1</b> (sale a <b>+2</b> al Lv.10). Oggetti infusi attivi max: 2 (Lv.2), 3 (Lv.6), 4 (Lv.10), 5 (Lv.14), 6 (Lv.18).</p>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Arma Potenziata:</b> +1 a colpire e danni (+2 al Lv.10); l'arma diventa magica.</li>
            <li><b>Difesa Potenziata:</b> +1 alla CA (+2 al Lv.10) su un'armatura o uno scudo indossato.</li>
            <li><b>Focus Arcano Potenziato:</b> +1 ai tiri per colpire con incantesimi (+2 al Lv.10) e ignora i benefici di mezza copertura.</li>
            <li><b>Repulsore di Scudo (richiede sintonia):</b> +1 alla CA (+2 al Lv.10) su uno scudo e 4 cariche (ricarica 1d4 a fine Riposo Lungo): Reazione per spingere di 4,5 m l'attaccante in mischia o infliggere 2d6 danni da forza.</li>
            <li><b>Stivali del Sentiero / Manto di Protezione / Riproduzione Oggetto Magico:</b> +3 m velocità e teletrasporto di 4,5 m con Azione Bonus (1/Riposo Lungo); +1 CA e +1 a tutti i TS con sintonia (+2 al Lv.10); replica un oggetto magico Comune o Non Comune dalla lista infusioni.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">1. Alchimista</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> competenza negli strumenti da alchimista; incantesimi di specializzazione sempre preparati; <b>Elisir Sperimentali</b> (1 elisir casuale gratis a fine Riposo Lungo; puoi crearne altri spendendo 1 slot incantesimo per elisir). <b>Lv. 5:</b> +Mod. INT a un tiro di danno di un incantesimo da Artefice che infligge danni da fuoco, acido, veleno o necrotici o che ripristina PF. <b>Lv. 9:</b> chi beve un elisir ottiene <b>2d6 + Mod. INT PF temporanei</b>. <b>Lv. 15:</b> Resistenza a danni da acido e veleno, immunità alla condizione Avvelenato, e puoi lanciare <i>Guarigione Maggiore</i> e <i>Ristorazione Maggiore</i> 1 volta/giorno ciascuno senza consumare slot.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">2. Artigliere</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> competenza negli strumenti da falegname e da fabbro; <b>Cannone Arcano</b> (1/Riposo Lungo o 1 slot incantesimo, CA 18, PF 5 x livello Artefice, dura 1 ora; Azione Bonus per attivarlo: Lanciafiamme cono 4,5 m TS Destrezza 2d8 fuoco, Balista attacco a distanza 2d8 forza + spinta 1,5 m, oppure Protettore che dà 1d8 + Mod. INT PF temporanei entro 3 m). <b>Lv. 5:</b> +1d8 danni con incantesimi da Artefice usando strumenti/arma come focus. <b>Lv. 9:</b> +1d8 danni del cannone o detonazione da 3d8 forza in raggio 6 m. <b>Lv. 15:</b> fino a 2 cannoni attivi e Mezza Copertura (+2 CA e TS Destrezza) per te e alleati entro 3 m.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Mastro di Ferri</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> competenza negli strumenti da fabbro; <b>Difensore d'Acciaio</b> (CA 15, PF 2 + Mod. INT + 5 x livello Artefice, agisce subito dopo il tuo turno; Azione Bonus per attaccare 1d8 + Mod. INT forza, Reazione per imporre Svantaggio a 1 attacco contro una creatura entro 1,5 m) e usi il modificatore di Intelligenza per colpire e danni con armi magiche. <b>Lv. 5:</b> Attacco Extra (2 attacchi con l'azione di Attacco). <b>Lv. 9:</b> <b>Colpo Arcano</b> (+2d6 danni da forza su colpo o cura 2d6 + Mod. INT PF; usi = Mod. INT, min. 1, per Riposo Lungo). <b>Lv. 15:</b> la Reazione del Difensore d'Acciaio infligge anche 1d4 + Mod. INT danni da forza.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">4. Armaiolo</h5>
            <p style="margin: 0;"><b>Lv. 3:</b> <b>Armatura Arcana</b> (indossabile senza requisiti di Forza e come focus arcano): modello <b>Guardiano</b> (Guanti fulminanti 1d8 + Mod. INT danni da fulmine + Svantaggio contro altri bersagli; Campo Protettivo con Azione Bonus che dà PF temporanei = livello Artefice, Mod. INT usi per Riposo Lungo) oppure <b>Infiltratore</b> (Lanciatore di Fulmini 1d6 + Mod. INT fulmine, +1,5 m velocità, Vantaggio a Furtività). <b>Lv. 5:</b> Attacco Extra. <b>Lv. 9:</b> modifiche extra su parti separate dell'armatura (armatura, casco, stivali) per infusioni aggiuntive. <b>Lv. 15:</b> attrazione magnetica su bersagli colpiti (Guardiano) o Vantaggio ai tiri per colpire contro chi subisce danni dal Lanciatore di Fulmini (Infiltratore).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBarbaroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ff7675; font-size: 13px;">Regole Chiave del Barbaro (0 slot incantesimo)</b>
        <p style="margin: 4px 0 0 0; color: #ccc;">Il Barbaro non possiede slot incantesimo. Tutte le sue capacità si basano su <b>Ira</b>, <b>Difesa Senza Armatura</b>, <b>Attacco Irruento</b>, <b>Percezione del Pericolo</b>, <b>Attacco Extra</b> e privilegi del Cammino Primordiale.</p>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">1. Cammino del Berserker</h5>
            <p style="margin: 0;"><b>Lv. 3 — Frenesia:</b> mentre sei in Ira puoi effettuare 1 singolo attacco con un'arma da mischia come <b>Azione Bonus</b> in ciascuno dei tuoi turni successivi; quando l'Ira termina subisci 1 livello di <b>Affaticamento</b>. <b>Lv. 6 — Ira Sconsiderata:</b> non puoi essere Affascinato o Spaventato mentre sei in Ira. <b>Lv. 14 — Ritorsione:</b> quando subisci danni da una creatura entro 1,5 m, puoi usare la Reazione per fare 1 attacco con arma da mischia contro di lei.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">2. Cammino del Guerriero Totemico</h5>
            <p style="margin: 0;"><b>Lv. 3 — Totem Spirituale:</b> ottieni un bonus in Ira legato all'animale scelto (es. Orso: Resistenza a tutti i danni tranne psichici; Aquila; Lupo; Alce; Tigre). <b>Lv. 6 — Aspetto della Bestia:</b> ottieni un beneficio passivo permanente non legato all'Ira (Orso, Aquila, Lupo, Alce o Tigre). <b>Lv. 14 — Sintonia Totemica:</b> ottieni un potere avanzato in Ira associato all'animale scelto.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Cammino del Guardiano Ancestrale</h5>
            <p style="margin: 0;"><b>Lv. 3 — Protettori Ancestrali:</b> in Ira il primo nemico che colpisci con un attacco ha Svantaggio ai tiri per colpire contro bersagli diversi da te e gli altri hanno Resistenza ai danni di quell'attacco fino al tuo prossimo turno. <b>Lv. 6 — Scudo Spirituale:</b> Reazione in Ira per ridurre di 2d6 i danni subiti da una creatura entro 9 m. <b>Lv. 14 — Antenati Vendicativi:</b> l'attaccante subisce danni da forza pari ai danni prevenuti da Scudo Spirituale.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">4. Cammino dell'Araldo delle Tempeste</h5>
            <p style="margin: 0;"><b>Lv. 3 — Aura della Tempesta:</b> emani un'aura di 3 m in Ira in base all'ambiente scelto (Deserto: danni da fuoco automatici; Mare: fulmine su TS Destrezza; Tundra: PF temporanei con Azione Bonus). <b>Lv. 6 — Anima della Tempesta:</b> Resistenza e potere ambientale permanente. <b>Lv. 14 — Rabbia della Tempesta:</b> Reazione per infliggere danni da fuoco (Deserto), atterrare (Mare) o azzerare la velocità (Tundra).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">5. Cammino dello Zelota</h5>
            <p style="margin: 0;"><b>Lv. 3 — Furia Divina:</b> infliggi +1d6 + metà livello Barbaro danni radianti o necrotici extra al primo bersaglio colpito in ciascun turno durante l'Ira. <b>Lv. 6 — Focalizzazione Fanatica:</b> puoi ripetere un tiro salvezza fallito prima che l'Ira termini (1 volta per Ira). <b>Lv. 14 — Rabbia Oltre la Morte:</b> scendendo a 0 PF in Ira non svieni finché l'Ira non termina (ma muori se hai ancora 0 PF quando l'Ira finisce).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #c586c0;">6. Cammino della Magia Selvaggia</h5>
            <p style="margin: 0;"><b>Lv. 3 — Aumento Selvaggio:</b> entrando in Ira tiri 1d8 su 8 effetti magici (Ira Instabile: usi = Bonus di Competenza per Riposo Lungo per attivare/cambiare effetto). <b>Lv. 6 — Infusione Magica:</b> aggiungi 1d3 a una prova o attacco per 10 min oppure ripristini 1 slot incantesimo di livello 1d3 (usi = Bonus di Competenza). <b>Lv. 14 — Aumento Controllato:</b> tiri 2d8 e scegli quale effetto applicare (o qualsiasi da 1 a 8 se fai doppio).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #569cd6;">7. Cammino della Bestia</h5>
            <p style="margin: 0;"><b>Lv. 3 — Forma Bestiale:</b> in Ira ottieni un'arma naturale a scelta: Morso (1d8 perforanti + cura Mod. COS se sotto metà PF), Artigli (1d6 taglienti + 1 attacco extra con artigli) o Coda (1d8 perforanti, portata 3 m, Reazione +1d8 CA contro 1 attacco). <b>Lv. 6 — Anima Bestiale:</b> armi naturali diventano magiche + bonus nuoto/scalata/salto. <b>Lv. 14 — Richiamo della Caccia:</b> +10 PF temporanei e +1d6 danni agli alleati entro 9 m (+5 PF temporanei a te per ogni alleato).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #dcdcaa;">8. Cammino del Gigante</h5>
            <p style="margin: 0;"><b>Lv. 3 — Miglioramento della Stazza:</b> diventi di taglia Grande in Ira, portata +1,5 m, puoi sollevare/lanciare creature Piccole o Medie (fino a 9 m, 1d6 + Mod. FOR contundenti e Prono). <b>Lv. 6 — Elemento Elementale:</b> +1d6 danni da acido, freddo, fuoco, fulmine o tuono e armi da lancio tornano in mano. <b>Lv. 14 — Colosso Infuriato:</b> taglia Enorme in Ira, portata +3 m, danno elementale 2d6 e lancio fino a taglia Grande.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #f44747;">9. Cammino del Nano da Mischia (Battlerager)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Armatura Chiodata:</b> mentre indossi un'armatura chiodata in Ira puoi effettuare 1 attacco con Azione Bonus (1d4 + Mod. FOR danni perforanti). <b>Lv. 6 — Abbandono Sconsiderato:</b> usare Attacco Irruento in Ira ti concede PF temporanei pari a Mod. Costituzione (min. 1). <b>Lv. 14 — Ritorsione Chiodata:</b> una creatura che ti colpisce con un attacco in mischia entro 1,5 m mentre sei in Ira subisce 3 danni perforanti fissi.</p>
        </div>
    </div>
`;

const sezioniClassiOrdinateHtml = ORDINE_CLASSI.map(nomeClasse => {
    if (nomeClasse === "Artefice") {
        return `
        <section id="sezione-artefice-principale" data-classe="artefice" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #ffcc00; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ffcc00; background: #292412; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ffcc00; font-size: 15px;">classe: Artefice</span>
            </div>
            <div>${zonaRegoleGeneraliArteficeHtml}</div>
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
                    ${renderProgressioneHtml(progressioneArteficeCompleta, '#ffcc00', '#66ccff', 'slot')}
                </div>
            </div>
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">sottoclassi e vanatggi</div>
                <div>${zonaSottoclassiEVantaggiArteficeHtml}</div>
            </div>
        </section>`;
    }

    if (nomeClasse === "Barbaro") {
        return `
        <section id="sezione-barbaro-esempio" data-classe="barbaro" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #ff7675; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #ff7675; background: #2a1919; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #ff7675; font-size: 15px;">classe: Barbaro</span>
            </div>
            <div>${zonaRegoleGeneraliBarbaroHtml}</div>
            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">trucchetti</div>
                <div style="font-size: 12px; color: #aaa;">Nessun trucchetto base per la classe Barbaro (0 slot incantesimo).</div>
            </div>
            <div style="border: 1.5px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; background: #222;">
                <div style="display: inline-block; border: 1px solid #777; padding: 2px 10px; border-radius: 4px; margin-bottom: 8px; font-weight: bold; color: #ccc; font-size: 12.5px;">incantesimi</div>
                <div style="font-size: 12px; color: #aaa;">Nessun incantesimo o slot incantesimo base per la classe Barbaro (in Ira non puoi lanciare incantesimi né mantenere la Concentrazione).</div>
            </div>
            <div style="border: 2px solid #ff7675; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff7675; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff7675; font-size: 13px;">progressione livelli</div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${renderProgressioneHtml(progressioneBarbaroCompleta, '#ff7675', '#ff9999', 'ira')}
                </div>
            </div>
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">sottoclassi e vanatggi</div>
                <div>${zonaSottoclassiEVantaggiBarbaroHtml}</div>
            </div>
        </section>`;
    }

    if (nomeClasse === "Bardo") {
        return `
        <section id="sezione-bardo-principale" data-classe="bardo" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #d68fff; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #d68fff; background: #261a2e; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #d68fff; font-size: 15px;">classe: Bardo</span>
            </div>
            <div>${zonaRegoleGeneraliBardoHtml}</div>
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
                    ${renderProgressioneHtml(progressioneBardoCompleta, '#d68fff', '#e4b5ff', 'slot')}
                </div>
            </div>
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">sottoclassi e vanatggi</div>
                <div>${zonaSottoclassiEVantaggiBardoHtml}</div>
            </div>
        </section>`;
    }

    if (nomeClasse === "Chierico") {
        return `
        <section id="sezione-chierico-principale" data-classe="chierico" style="margin-bottom: 20px; background: #1e1e1e; border: 2px solid #66ccff; border-radius: 8px; padding: 14px;">
            <div style="display: inline-block; border: 2px solid #66ccff; background: #14242e; padding: 5px 14px; border-radius: 5px; margin-bottom: 14px;">
                <span style="font-weight: bold; color: #66ccff; font-size: 15px;">classe: Chierico</span>
            </div>
            <div>${zonaRegoleGeneraliChiericoHtml}</div>
            <div style="border: 2px solid #7bed9f; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #7bed9f; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #7bed9f; font-size: 13px;">trucchetti</div>
                <div>${zonaTrucchettiChiericoHtml}</div>
            </div>
            <div style="border: 2px solid #66ccff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #66ccff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #66ccff; font-size: 13px;">incantesimi</div>
                <div>${zonaIncantesimiChiericoHtml}</div>
            </div>
            <div style="border: 2px solid #66ccff; border-radius: 6px; padding: 12px; margin-bottom: 14px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #66ccff; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #66ccff; font-size: 13px;">progressione livelli</div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px;">
                    ${renderProgressioneHtml(progressioneChiericoCompleta, '#66ccff', '#9ad8ff', 'slot')}
                </div>
            </div>
            <div style="border: 2px solid #ff9900; border-radius: 6px; padding: 12px; background: #222;">
                <div style="display: inline-block; border: 1.5px solid #ff9900; padding: 3px 12px; border-radius: 4px; margin-bottom: 10px; font-weight: bold; color: #ff9900; font-size: 13px;">sottoclassi e vanatggi</div>
                <div>${zonaSottoclassiEVantaggiChiericoHtml}</div>
            </div>
        </section>`;
    }

    const slug = nomeClasse.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return `
        <section id="sezione-classe-${slug}" data-classe="${nomeClasse.toLowerCase()}" style="margin-bottom: 18px; background: #1e1e1e; border: 1.5px solid #444; border-radius: 8px; padding: 12px 14px;">
            <div style="display: inline-block; border: 1.5px solid #888; background: #262626; padding: 4px 12px; border-radius: 5px; margin-bottom: 8px;">
                <span style="font-weight: bold; color: #ddd; font-size: 14px;">classe: ${nomeClasse}</span>
            </div>
            <div style="font-size: 12px; color: #aaa;">Sezione in preparazione per la classe <b>${nomeClasse}</b>.</div>
        </section>
    `;
}).join('');

function renderProgressioneHtml(lista, coloreBordo, coloreTitolo, tipoBadge) {
    return lista.map(step => `
        <div style="background: #252525; border: 1px solid #444; border-left: 4px solid ${coloreBordo}; border-radius: 6px; padding: 10px 12px;">
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                <strong style="color: ${coloreBordo}; font-size: 14px;">Livello ${step.livello}</strong>
                <span style="font-size: 11px; background: #383838; color: #7bed9f; padding: 2px 7px; border-radius: 4px;">${tipoBadge === 'ira' ? step.ira : step.slot}</span>
            </div>
            ${step.privilegi.map(p => `
                <div style="font-size: 12px; line-height: 1.45; margin-top: 4px;">
                    <b style="color: ${coloreTitolo};">${p.titolo}:</b> <span>${p.testo}</span>
                </div>
            `).join('')}
        </div>
    `).join('');
}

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

    const databaseOrdinato = [...databaseAbilita].sort((a, b) => {
        if (a.categoria === "classe" && b.categoria === "classe") {
            const idxA = ORDINE_CLASSI.indexOf(a.tipo);
            const idxB = ORDINE_CLASSI.indexOf(b.tipo);
            const posA = idxA === -1 ? 999 : idxA;
            const posB = idxB === -1 ? 999 : idxB;
            if (posA !== posB) return posA - posB;
        }
        return (a.livello || 1) - (b.livello || 1);
    });

    const contenutoHTML = `
        <div style="border: 2px solid #555; border-radius: 8px; padding: 14px; margin-bottom: 18px; background: #1d1d1d;">
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px;">
                <div style="flex: 1; min-width: 190px;">
                    <label style="display: block; margin-bottom: 4px; color: #4da6ff; font-weight: bold; font-size: 13px;">Barra di ricerca (Classe):</label>
                    <input type="text" id="ricerca-classe" placeholder="Es. Artefice, Barbaro, Bardo, Chierico..." style="width: 100%; padding: 8px; font-size: 13.5px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
                </div>
                <div style="text-align: center; padding: 0 8px;">
                    <span style="font-size: 16px; font-weight: bold; color: #ffcc00; letter-spacing: 0.5px;">ABILITÀ</span>
                </div>
                <div style="flex: 1; min-width: 190px;">
                    <label style="display: block; margin-bottom: 4px; color: #4da6ff; font-weight: bold; font-size: 13px;">Barra di ricerca (Razza):</label>
                    <input type="text" id="ricerca-razza" placeholder="Es. Dragonide Bianco, Elfo..." style="width: 100%; padding: 8px; font-size: 13.5px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
                </div>
            </div>
        </div>

        <div id="contenitore-sezioni-classi">
            ${sezioniClassiOrdinateHtml}
        </div>

        <h3 style="margin: 0 0 10px 0; color: #4da6ff; font-size: 16px;">Elenco Abilità Filtrabili (Classe e Razza)</h3>
        <div id="risultati-ricerca-libera">
            ${databaseOrdinato.map(item => `
                <div class="abilita-filtro-item" data-tipo="${item.tipo.toLowerCase()}" style="margin-bottom: 15px; background: #2a2a2a; padding: 12px; border-radius: 5px; border-left: 4px solid #4da6ff;">
                    <h4 style="margin: 0 0 6px 0; font-size: 15px;">
                        ${item.nome}
                        <span style="font-size: 12px; color: #fff; background: #444; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">${item.tipo}</span>
                        <span style="font-size: 11px; color: #ffcc00; background: #333; padding: 2px 6px; border-radius: 4px; margin-left: 4px;">Lv. ${item.livello || 1}</span>
                    </h4>
                    <p style="margin: 0; font-size: 13.5px; line-height: 1.45;">${item.descrizione}</p>
                </div>
            `).join('')}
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
    const sezioniClassi = modalAbilita.querySelectorAll('#contenitore-sezioni-classi > section[data-classe]');

    function aggiornaFiltriAbilita() {
        const testoClasse = inputClasse.value.toLowerCase().trim();
        const testoRazza = inputRazza.value.toLowerCase().trim();
        const elementi = document.querySelectorAll('.abilita-filtro-item');

        sezioniClassi.forEach(sez => {
            const nomeSez = sez.getAttribute('data-classe') || "";
            const mostra = (testoClasse === "" && testoRazza === "") || (testoClasse !== "" && nomeSez.includes(testoClasse));
            sez.style.display = mostra ? "block" : "none";
        });

        elementi.forEach(item => {
            const tipoItem = item.getAttribute('data-tipo') || "";

            let matchTesto = true;
            if (testoClasse !== "" || testoRazza !== "") {
                matchTesto = false;
                if (testoClasse !== "" && tipoItem.includes(testoClasse)) matchTesto = true;
                if (testoRazza !== "" && tipoItem.includes(testoRazza)) matchTesto = true;
            }

            item.style.display = matchTesto ? 'block' : 'none';
        });
    }

    if (inputClasse && inputRazza) {
        inputClasse.addEventListener('input', aggiornaFiltriAbilita);
        inputRazza.addEventListener('input', aggiornaFiltriAbilita);
    }
}
