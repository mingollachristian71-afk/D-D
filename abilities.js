// abilities.js - Gestisce la schermata delle abilità con struttura a zone per classe e filtri Classe/Razza

export const ORDINE_CLASSI = [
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

export const databaseAbilita = [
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

    // --- DRUIDO ---
    { nome: "Linguaggio Druidico & Incantesimi da Druido", tipo: "Druido", categoria: "classe", livello: 1, descrizione: "Conosci il linguaggio segreto dei druidi e puoi lasciare messaggi nascosti. Caratteristica da incantatore: Saggezza (CD TS = 8 + Bonus di Competenza + Mod. SAG; attacco = Bonus di Competenza + Mod. SAG). Conosci 2 trucchetti (3 al Lv.4, 4 al Lv.10; 1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17), prepari Mod. SAG + livello Druido (min. 1) incantesimi a fine Riposo Lungo e puoi lanciare come Rituale (+10 min, 0 slot) incantesimi preparati con tag Rituale. Focus Druidico sostituisce componenti M senza costo né consumo." },
    { nome: "Forma Selvatica (Wild Shape) & Compagno Selvaggio", tipo: "Druido", categoria: "classe", livello: 2, descrizione: "1 Azione (0 slot): ti trasformi in una Bestia già vista per ore pari a metà livello Druido (arrotondato per difetto, min. 1 ora). Base Lv.2: GS max 1/4, niente volo/nuoto; mantieni INT/SAG/CAR, sostituisci FOR/DES/COS e ottieni PF della Bestia; non lanci incantesimi ma mantieni Concentrazione attiva. 2 usi per Riposo Breve o Lungo. Compagno Selvaggio (Tasha): 1 uso di Forma Selvatica per Evoca Famiglio (Folletto, senza M, durata = metà livello Druido ore, min. 1)." },
    { nome: "Circolo Druidico", tipo: "Druido", categoria: "classe", livello: 2, descrizione: "Scegli un Circolo Druidico al Lv.2 (Luna, Terra, Spore, Stelle) ottenendo privilegi ai livelli 2, 6, 10 e 14 (e incantesimi di Circolo ai livelli 3, 5, 7 e 9 se previsti)." },
    { nome: "Miglioramento Forma Selvatica", tipo: "Druido", categoria: "classe", livello: 4, descrizione: "Al Lv.4: GS massimo 1/2 e velocità di nuoto consentita (niente volo). Al Lv.8: GS massimo 1 e velocità di volo e nuoto consentite." },
    { nome: "Senza Età & Incantesimi della Natura", tipo: "Druido", categoria: "classe", livello: 18, descrizione: "Senza Età: invecchi 10 volte più lentamente (1 anno fisico ogni 10 anni), niente invecchiamento magico o effetti dell'età. Incantesimi della Natura: lanci incantesimi da Druido in Forma Selvatica eseguendo componenti V e S in forma bestia (senza componenti M salvo privilegi/oggetti)." },
    { nome: "Arcidruido", tipo: "Druido", categoria: "classe", livello: 20, descrizione: "Usi di Forma Selvatica ILLIMITATI (0 costi). Inoltre ignori componenti V e S degli incantesimi da Druido, e anche componenti M prive di costo e non consumate, sia in forma normale sia in Forma Selvatica." },

    // --- EVOCATORE ---
    { nome: "Rito di Soggiogamento", tipo: "Evocatore", categoria: "classe", livello: 1, descrizione: "1 Azione su 1 creatura non-umanoide entro 18 m con ≤ metà PF massimi e GS consentito (Lv.1: GS ≤ 1). Tiri 1d20 + Mod. SAG: ≤10 fallisce; 11–14 tira 2d6; 15–19 (o 20 non nat.) tira 2d8; 20 nat. tira 2d12. Se i dadi ≥ PF attuali del bersaglio, entra nella riserva. Max 3 soggiogamenti riusciti/giorno (Riposo Lungo), capienza riserva max 9 creature; liberare dalla riserva costa 1 Azione Bonus (a Riposo Breve/Lungo per estrarre l'Anima)." },
    { nome: "Evocazione del Servo", tipo: "Evocatore", categoria: "classe", livello: 1, descrizione: "1 Azione per evocare 1 creatura dalla riserva (o creature identiche insieme con 1 Azione); PF = 1d10 + Mod. SAG (2d6 + Mod. SAG dal Lv.9). Agisce su propria iniziativa, mantiene statistiche/azioni/abilità, è immune a condizioni/effetti di stato e controllo/manipolazione nemica. Se scende a 0 PF è distrutta fino al Riposo Lungo. Max 1 evocazione attiva salvo sottoclasse." },
    { nome: "Legame Mentale del Dominatore & Comunione Telepatica Legata", tipo: "Evocatore", categoria: "classe", livello: 2, descrizione: "Lv.2: telepatia con evocazioni fino a 180 m; con 1 Azione vedi/senti tramite i sensi (vista/udito) di 1 evocazione attiva fino a 1 min (cieco/sordo sul tuo corpo). Lv.18: telepatia illimitata sullo stesso piano; con Azione Bonus usi i sensi dell'evocazione fino all'inizio del tuo prossimo turno inclusi sensi speciali." },
    { nome: "Sottoclasse da Evocatore", tipo: "Evocatore", categoria: "classe", livello: 3, descrizione: "Scegli una sottoclasse al Lv.3 (Via del Sacrificio Arcano, Via del Rungitore d'Anime o Via del Dominatore di Branchi) con privilegi ai livelli 3, 6, 10 e 14." },
    { nome: "Livelli di Evocazione Sbloccati", tipo: "Evocatore", categoria: "classe", livello: 5, descrizione: "Solo non-umanoidi: Lv.1 (dal Lv.1) GS ≤ 1; Lv.2 (dal Lv.5) fino a GS 4; Lv.3 (dal Lv.10) fino a GS 8; Lv.4 (dal Lv.13) fino a GS 12; Lv.5 (dal Lv.17) fino a GS 17." },
    { nome: "Evocazione Rapida & Resistenza del Servitore", tipo: "Evocatore", categoria: "classe", livello: 7, descrizione: "Lv.7: 1 volta per Riposo Breve o Lungo evochi con Azione Bonus. Lv.9: PF evocazioni calcolati con 2d6 + Mod. SAG." },
    { nome: "Soggiogamento Inesorabile & Efficienza dell'Evocatore", tipo: "Evocatore", categoria: "classe", livello: 11, descrizione: "Lv.11: un 1–4 naturale sul d20 di Soggiogamento vale 11 naturale (+Mod. SAG per fascia dadi). Lv.15: 1/Riposo Lungo, quando un'evocazione scende a 0 PF resta a 1 PF con 2 x Livello di Evocazione PF temporanei." },
    { nome: "Signore Supremo delle Evocazioni", tipo: "Evocatore", categoria: "classe", livello: 20, descrizione: "Riserva Inesauribile: a inizio combattimento senza creature pronte nella riserva evochi 1 creatura di Liv.1 o 2 come proiezione spettrale senza consumare la riserva. Forma Unificata: 1/Riposo Lungo, 1 Azione, ti fondi con 1 evocazione attiva per 1 min mantenendo INT/SAG/CAR e assumendo PF/statistiche fisiche/azioni/CA dell'evocazione (a 0 PF torni normale con i PF precedenti)." },

    // --- GUERRIERO ---
    { nome: "Stile di Combattimento", tipo: "Guerriero", categoria: "classe", livello: 1, descrizione: "Scegli 1 opzione permanente (0 slot/azioni): Tiro con l'Arco (+2 colpire armi a distanza), Difesa (+1 CA in armatura), Duellare (+2 danni arma a 1 mano senza altre armi; scudo ammesso), Combattere con Armi Grandi (ritira 1 o 2 sui dadi danno base arma a 2 mani), Protezione (Reazione con scudo entro 1,5 m per Svantaggio vs attacco su altri), Combattere con Due Armi (+mod. caratteristica ai danni dell'attacco bonus con arma leggera), Guerriero Cieco (Vista Cieca 3 m), Intercettazione (Reazione con scudo o arma per ridurre danno di 1d10 + Comp. su bersaglio entro 1,5 m) o Tecnica Superiore (1 manovra Maestro della Battaglia + 1 dado superiorità 1d6 a Riposo Breve/Lungo)." },
    { nome: "Recuperare Energie", tipo: "Guerriero", categoria: "classe", livello: 1, descrizione: "Nel tuo turno con 1 Azione Bonus (0 slot), recuperi 1d10 + livello da Guerriero PF (fino al massimo). 1 uso per Riposo Breve o Riposo Lungo." },
    { nome: "Azione Impetuosa", tipo: "Guerriero", categoria: "classe", livello: 2, descrizione: "Nel tuo turno effettui 1 Azione aggiuntiva oltre all'Azione normale e all'eventuale Azione Bonus (max 1 volta per turno; non concede Azioni Bonus o Reazioni extra). 1 uso per Riposo Breve o Lungo (2 usi dal Lv.17)." },
    { nome: "Archetipo Marziale (Sottoclasse)", tipo: "Guerriero", categoria: "classe", livello: 3, descrizione: "Scegli un Archetipo Marziale al Lv.3 (Campione, Maestro della Battaglia, Cavaliere Mistico, Cavaliere Rune o Guerriero Psionico) con privilegi ai livelli 3, 7, 10, 15 e 18." },
    { nome: "Attacco Extra", tipo: "Guerriero", categoria: "classe", livello: 5, descrizione: "Con l'Azione di Attacco effettui 2 attacchi anziché 1 (sale a 3 attacchi al Lv.11 e a 4 attacchi al Lv.20)." },
    { nome: "Indomabile", tipo: "Guerriero", categoria: "classe", livello: 9, descrizione: "Quando fallisci un Tiro Salvezza puoi ritirarlo usando il nuovo risultato. 1 uso per Riposo Lungo (2 usi al Lv.13, 3 usi al Lv.17)." },

    // --- LADRO ---
    { nome: "Attacco Furtivo (Sneak Attack)", tipo: "Ladro", categoria: "classe", livello: 1, descrizione: "1 volta per turno (anche fuori dal tuo turno in un turno diverso), su colpo con arma con proprietà Accortezza o arma a distanza, aggiungi danni extra del tipo dell'arma: 1d6 al Lv.1 (2d6 Lv.3, 3d6 Lv.5, 4d6 Lv.7, 5d6 Lv.9, 6d6 Lv.11, 7d6 Lv.13, 8d6 Lv.15, 9d6 Lv.17, 10d6 Lv.19). Richiede Vantaggio oppure un alleato del bersaglio (non Incapacitato) entro 1,5 m, e nessuno Svantaggio." },
    { nome: "Gergo dei Ladri & Competenza (Expertise)", tipo: "Ladro", categoria: "classe", livello: 1, descrizione: "Conosci il linguaggio segreto dei ladri (slang, cifre e segni nascosti). Con Competenza raddoppi il Bonus di Competenza su 2 abilità competenti (o 1 abilità + strumenti da scasso) al Lv.1, e su altre 2 al Lv.6." },
    { nome: "Azione Scaltrissima", tipo: "Ladro", categoria: "classe", livello: 2, descrizione: "In ogni turno di combattimento puoi usare la tua Azione Bonus (0 risorse) per Scattare, Disimpegnarti o Nasconderti." },
    { nome: "Archetipo da Ladro (Sottoclasse)", tipo: "Ladro", categoria: "classe", livello: 3, descrizione: "Scegli un Archetipo da Ladro al Lv.3 (Ladro, Assassino, Imbroglione Arcano, Scout o Inquisitore) con privilegi ai livelli 3, 9, 13 e 17." },
    { nome: "Schivata Evasiva (Evasione)", tipo: "Ladro", categoria: "classe", livello: 5, descrizione: "Su effetti con TS Destrezza per dimezzare i danni: se superi il TS subisci 0 danni, se fallisci subisci metà danni (non funziona se Incapacitato)." },
    { nome: "Eludere la Mente / Mente Lesta", tipo: "Ladro", categoria: "classe", livello: 7, descrizione: "Quando un attaccante che vedi ti colpisce, puoi usare la Reazione (1 volta per quell'attacco) per dimezzare i danni subiti dall'attacco (arrotondati per difetto; non se Accecato o Incapacitato)." },
    { nome: "Abilità Affinata & Cieco Sesto Senso", tipo: "Ladro", categoria: "classe", livello: 11, descrizione: "Dal Lv.11: su prove di caratteristica con Bonus di Competenza, un d20 ≤ 9 vale 10. Dal Lv.14 (Cieco Sesto Senso): se puoi sentire, conosci la posizione di creature Nascoste o Invisibili entro 3 m." },
    { nome: "Mente Sdruccievole & Elusivo", tipo: "Ladro", categoria: "classe", livello: 15, descrizione: "Dal Lv.15: competenza nei TS su Saggezza. Dal Lv.18 (Elusivo): nessuna creatura ha Vantaggio contro di te salvo se sei Incapacitato." },
    { nome: "Colpo di Fortuna", tipo: "Ladro", categoria: "classe", livello: 20, descrizione: "Se un tuo attacco a portata manca o fallisci una prova di caratteristica, puoi trasformarlo in successo automatico (1 uso per Riposo Breve o Riposo Lungo)." },

    // --- ALTRE CLASSI E RAZZE ---
    { nome: "Imposizione delle Mani", tipo: "Paladino", categoria: "classe", livello: 1, descrizione: "Riserva di potere curativo che guarisce ferite o rimuove malattie." },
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
        { titolo: "Esperto Oggetti Magici & Infusioni (8 / 4, bonus +2)", testo: "Sintonia max 4 oggetti; tempo e costo in monete d'oro per creare oggetti Comuni e Non Comuni dimezzati. Sale a 3 trucchetti; 8 infusioni conosciute, 4 attive, bonus +2." }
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

const progressioneDruidoCompleta = [
    { livello: 1, slot: "Slot incantesimi: 2 di 1° liv.", privilegi: [
        { titolo: "Linguaggio Druidico & Incantesimi (2 Trucchetti)", testo: "Linguaggio segreto dei druidi e messaggi nascosti. Caratteristica: Saggezza (CD TS = 8 + Comp. + Mod. SAG; attacco = Comp. + Mod. SAG). Conosci 2 trucchetti (1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17), prepari incantesimi giornalieri e puoi lanciare come Rituale (+10 min, 0 slot) incantesimi preparati con tag Rituale. Focus Druidico sostituisce componenti M senza costo né consumo." }
    ]},
    { livello: 2, slot: "Slot incantesimi: 3 di 1° liv.", privilegi: [
        { titolo: "Forma Selvatica (Wild Shape), Compagno Selvaggio & Circolo Druidico", testo: "1 Azione (0 slot): Bestia vista, dura metà livello Druido ore (arrotondato per difetto, min. 1 ora). Base Lv.2: GS max 1/4, niente volo/nuoto; mantieni INT/SAG/CAR, sostituisci FOR/DES/COS e PF della Bestia; no incantesimi in forma bestia ma mantieni Concentrazione attiva. 2 usi / Riposo Breve o Lungo. Compagno Selvaggio (Tasha): 1 uso per Evoca Famiglio (Folletto, no M, durata = metà livello Druido ore, min. 1). Scegli Circolo Druidico (privilegi Lv.2, 6, 10, 14; incantesimi Circolo ai Lv.3, 5, 7, 9 se previsti)." }
    ]},
    { livello: 3, slot: "Slot incantesimi: 4 di 1°, 2 di 2° liv.", privilegi: [
        { titolo: "Slot di 2° Livello & Incantesimi di Circolo (2° Livello)", testo: "Sblocchi gli incantesimi di 2° livello e gli eventuali incantesimi di Circolo di 2° livello." }
    ]},
    { livello: 4, slot: "Slot incantesimi: 4 di 1°, 3 di 2° liv.", privilegi: [
        { titolo: "ASI/Talento, Trucchetti (3) & Miglioramento Forma Selvatica (GS 1/2, Nuoto)", testo: "+2 a una caratteristica, +1 a due (max 20) o 1 Talento; 3 trucchetti; Forma Selvatica fino a GS 1/2 con velocità di nuoto consentita (ancora niente volo)." }
    ]},
    { livello: 5, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 2 di 3° liv.", privilegi: [
        { titolo: "Slot di 3° Livello & Incantesimi di Circolo (3° Livello)", testo: "Sblocchi gli incantesimi di 3° livello e gli eventuali incantesimi di Circolo di 3° livello." }
    ]},
    { livello: 6, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3° liv.", privilegi: [
        { titolo: "Privilegio di Circolo Druidico (6° Livello)", testo: "Sblocchi la capacità di 6° livello del tuo Circolo." }
    ]},
    { livello: 7, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 1 di 4° liv.", privilegi: [
        { titolo: "Slot di 4° Livello & Incantesimi di Circolo (4° Livello)", testo: "Sblocchi gli incantesimi di 4° livello e gli eventuali incantesimi di Circolo di 4° livello." }
    ]},
    { livello: 8, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4° liv.", privilegi: [
        { titolo: "ASI/Talento & Miglioramento Forma Selvatica (GS 1, Volo e Nuoto)", testo: "+2 a una caratteristica, +1 a due (max 20) o 1 Talento; Forma Selvatica fino a GS 1 con velocità di volo e di nuoto consentite." }
    ]},
    { livello: 9, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5° liv.", privilegi: [
        { titolo: "Slot di 5° Livello & Incantesimi di Circolo (5° Livello)", testo: "Sblocchi gli incantesimi di 5° livello e gli eventuali incantesimi di Circolo di 5° livello." }
    ]},
    { livello: 10, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5° liv.", privilegi: [
        { titolo: "Privilegio di Circolo Druidico (10° Livello) & Trucchetti (4)", testo: "Sblocchi la capacità di 10° livello del tuo Circolo; conosci 4 trucchetti." }
    ]},
    { livello: 11, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Slot di 6° Livello", testo: "Sblocchi gli incantesimi di 6° livello." }
    ]},
    { livello: 12, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 13, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv.", privilegi: [
        { titolo: "Slot di 7° Livello", testo: "Sblocchi gli incantesimi di 7° livello." }
    ]},
    { livello: 14, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv.", privilegi: [
        { titolo: "Privilegio di Circolo Druidico (14° Livello)", testo: "Sblocchi la capacità finale di 14° livello del tuo Circolo." }
    ]},
    { livello: 15, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Slot di 8° Livello", testo: "Sblocchi gli incantesimi di 8° livello." }
    ]},
    { livello: 16, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 17, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Slot di 9° Livello", testo: "Sblocchi gli incantesimi di 9° livello." }
    ]},
    { livello: 18, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Senza Età & Incantesimi della Natura", testo: "Invecchi 1 anno fisico ogni 10 anni, immune a invecchiamento magico/effetti dell'età. Puoi lanciare molti incantesimi da Druido in Forma Selvatica (componenti V e S ammesse in forma bestia; no componenti M salvo privilegi/oggetti). Slot di 5° livello aumentati a 3." }
    ]},
    { livello: 19, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento & Slot di 6° Livello Aumentati", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; slot di 6° livello aumentati a 2." }
    ]},
    { livello: 20, slot: "Slot incantesimi: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 2 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Arcidruido", testo: "Forma Selvatica ILLIMITATA (0 costi); ignori componenti V e S degli incantesimi da Druido, e anche componenti M prive di costo e non consumate, in forma normale o Forma Selvatica. Slot di 7° livello aumentati a 2." }
    ]}
];

const progressioneEvocatoreCompleta = [
    { livello: 1, slot: "Liv. Evoc. 1 (GS ≤ 1) | Comp. +2", privilegi: [
        { titolo: "Rito di Soggiogamento & Evocazione del Servo", testo: "1 Azione su creatura non-umanoide entro 18 m con ≤ metà PF max e GS ≤ 1: 1d20 + Mod. SAG (≤10 fallisce; 11–14: 2d6; 15–19/20 non nat.: 2d8; 20 nat.: 2d12). Se dadi ≥ PF attuali, entra nella riserva (max 3 soggiogamenti/giorno a Riposo Lungo; max 9 in riserva; rilascio con Azione Bonus, o a Riposo Breve/Lungo per estrarre l'Anima). Evocazione: 1 Azione (o identiche insieme), PF = 1d10 + Mod. SAG, immune a condizioni/effetti di stato e controllo/manipolazione nemica; a 0 PF è distrutta fino a Riposo Lungo. Max 1 evocazione attiva salvo sottoclasse." }
    ]},
    { livello: 2, slot: "Liv. Evoc. 1 (GS ≤ 1) | Comp. +2", privilegi: [
        { titolo: "Legame Mentale del Dominatore", testo: "Telepatia con evocazioni fino a 180 m; con 1 Azione vedi e senti attraverso vista e udito di 1 evocazione attiva fino a 1 min (cieco e sordo sul tuo corpo)." }
    ]},
    { livello: 3, slot: "Liv. Evoc. 1 (GS ≤ 1) | Comp. +2", privilegi: [
        { titolo: "Sottoclasse da Evocatore", testo: "Scegli una sottoclasse (Via del Sacrificio Arcano, Via del Rungitore d'Anime o Via del Dominatore di Branchi) e ottieni il privilegio di 3° livello." }
    ]},
    { livello: 4, slot: "Liv. Evoc. 1 (GS ≤ 1) | Comp. +2", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 5, slot: "Liv. Evoc. 2 (fino a GS 4) | Comp. +3", privilegi: [
        { titolo: "Livello di Evocazione 2 & Competenza +3", testo: "Soggioghi ed evochi creature non-umanoidi fino a GS 4; Bonus di Competenza sale a +3." }
    ]},
    { livello: 6, slot: "Liv. Evoc. 2 (fino a GS 4) | Comp. +3", privilegi: [
        { titolo: "Privilegio di Sottoclasse (6° Livello)", testo: "Sblocchi la seconda capacità della tua sottoclasse." }
    ]},
    { livello: 7, slot: "Liv. Evoc. 2 (fino a GS 4) | Comp. +3", privilegi: [
        { titolo: "Evocazione Rapida", testo: "1 volta per Riposo Breve o Riposo Lungo, evochi dalla riserva con 1 Azione Bonus anziché 1 Azione." }
    ]},
    { livello: 8, slot: "Liv. Evoc. 2 (fino a GS 4) | Comp. +3", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 9, slot: "Liv. Evoc. 2 (fino a GS 4) | Comp. +4", privilegi: [
        { titolo: "Resistenza del Servitore & Competenza +4", testo: "PF delle creature evocate calcolati con 2d6 + Mod. SAG (anziché 1d10 + Mod. SAG); Bonus di Competenza sale a +4." }
    ]},
    { livello: 10, slot: "Liv. Evoc. 3 (fino a GS 8) | Comp. +4", privilegi: [
        { titolo: "Livello di Evocazione 3 & Privilegio Sottoclasse (10° Livello)", testo: "Soggioghi ed evochi creature non-umanoidi fino a GS 8; sblocchi la terza capacità della sottoclasse." }
    ]},
    { livello: 11, slot: "Liv. Evoc. 3 (fino a GS 8) | Comp. +4", privilegi: [
        { titolo: "Soggiogamento Inesorabile", testo: "Se il d20 del Tiro di Soggiogamento mostra 1–4 naturale, puoi trattarlo come 11 naturale (+Mod. SAG per determinare 2d6/2d8/2d12)." }
    ]},
    { livello: 12, slot: "Liv. Evoc. 3 (fino a GS 8) | Comp. +4", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 13, slot: "Liv. Evoc. 4 (fino a GS 12) | Comp. +5", privilegi: [
        { titolo: "Livello di Evocazione 4 & Competenza +5", testo: "Soggioghi ed evochi creature non-umanoidi fino a GS 12; Bonus di Competenza sale a +5." }
    ]},
    { livello: 14, slot: "Liv. Evoc. 4 (fino a GS 12) | Comp. +5", privilegi: [
        { titolo: "Privilegio di Sottoclasse (14° Livello)", testo: "Sblocchi la capacità finale di 14° livello della tua sottoclasse." }
    ]},
    { livello: 15, slot: "Liv. Evoc. 4 (fino a GS 12) | Comp. +5", privilegi: [
        { titolo: "Efficienza dell'Evocatore — Sostentamento Magico", testo: "1/Riposo Lungo, quando un'evocazione attiva scende a 0 PF non viene distrutta subito: resta a 1 PF con 2 x Livello di Evocazione della creatura PF temporanei." }
    ]},
    { livello: 16, slot: "Liv. Evoc. 4 (fino a GS 12) | Comp. +5", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 17, slot: "Liv. Evoc. 5 (fino a GS 17) | Comp. +6", privilegi: [
        { titolo: "Livello di Evocazione 5 (Max) & Competenza +6", testo: "Soggioghi ed evochi creature non-umanoidi fino a GS 17; Bonus di Competenza sale a +6." }
    ]},
    { livello: 18, slot: "Liv. Evoc. 5 (fino a GS 17) | Comp. +6", privilegi: [
        { titolo: "Comunione Telepatica Legata", testo: "Telepatia illimitata con evocazioni sullo stesso piano; con Azione Bonus vedi e senti tramite 1 evocazione attiva fino all'inizio del tuo prossimo turno inclusi i suoi sensi speciali." }
    ]},
    { livello: 19, slot: "Liv. Evoc. 5 (fino a GS 17) | Comp. +6", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 20, slot: "Liv. Evoc. 5 (fino a GS 17) | Comp. +6", privilegi: [
        { titolo: "Signore Supremo delle Evocazioni", testo: "Riserva Inesauribile: a inizio combattimento senza creature pronte nella riserva evochi 1 creatura di Liv.1 o 2 come proiezione spettrale senza consumare la riserva. Forma Unificata: 1/Riposo Lungo, 1 Azione, ti fondi con 1 evocazione attiva per 1 min mantenendo INT/SAG/CAR e assumendo PF/statistiche fisiche/azioni/CA dell'evocazione (a 0 PF torni normale con i PF precedenti)." }
    ]}
];

const progressioneGuerrieroCompleta = [
    { livello: 1, slot: "Recupero: 1d10+1 PF / Riposo Breve o Lungo", privilegi: [
        { titolo: "Stile di Combattimento", testo: "Scegli 1 opzione permanente (0 slot/azioni): Tiro con l'Arco (+2 colpire armi a distanza), Difesa (+1 CA in armatura), Duellare (+2 danni arma a 1 mano senza altre armi; scudo ammesso), Combattere con Armi Grandi (ritira 1 o 2 sui dadi danno base arma a 2 mani), Protezione (Reazione con scudo entro 1,5 m per Svantaggio vs attacco su altri), Combattere con Due Armi (+mod. caratteristica ai danni dell'attacco bonus con arma leggera), Guerriero Cieco (Vista Cieca 3 m), Intercettazione (Reazione con scudo o arma per ridurre danno di 1d10 + Comp. su bersaglio entro 1,5 m) o Tecnica Superiore (1 manovra Maestro della Battaglia + 1 dado superiorità 1d6 a Riposo Breve/Lungo)." },
        { titolo: "Recuperare Energie", testo: "Nel tuo turno con 1 Azione Bonus recuperi 1d10 + Livello da Guerriero PF (fino al massimo). 1 uso per Riposo Breve o Riposo Lungo." }
    ]},
    { livello: 2, slot: "Azione Impetuosa: 1 uso / Riposo Breve o Lungo", privilegi: [
        { titolo: "Azione Impetuosa", testo: "Nel tuo turno effettui 1 Azione aggiuntiva oltre all'Azione normale e all'eventuale Azione Bonus (max 1 volta per turno; non dà Azioni Bonus o Reazioni extra). 1 uso per Riposo Breve o Riposo Lungo." }
    ]},
    { livello: 3, slot: "Archetipo Marziale (3° Livello)", privilegi: [
        { titolo: "Archetipo Marziale (Sottoclasse)", testo: "Scegli una sottoclasse e ottieni il privilegio di 3° livello (poi ottieni privilegi ai livelli 7, 10, 15 e 18)." }
    ]},
    { livello: 4, slot: "ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (limite naturale caratteristica 20)." }
    ]},
    { livello: 5, slot: "Attacco Extra (2 attacchi)", privilegi: [
        { titolo: "Attacco Extra", testo: "Quando usi l'Azione di Attacco nel tuo turno, effettui 2 attacchi anziché 1 (non vale per Azione Bonus o Reazione)." }
    ]},
    { livello: 6, slot: "ASI / Talento (Extra)", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento (ASI Extra)", testo: "ASI/Talento aggiuntivo del Guerriero: +2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 7, slot: "Archetipo Marziale (7° Livello)", privilegi: [
        { titolo: "Privilegio di Archetipo Marziale (7° Livello)", testo: "Sblocchi la capacità di 7° livello della tua sottoclasse." }
    ]},
    { livello: 8, slot: "ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 9, slot: "Indomabile: 1 uso / Riposo Lungo", privilegi: [
        { titolo: "Indomabile", testo: "Quando fallisci un Tiro Salvezza puoi ritirarlo e devi usare il nuovo risultato (dopo aver visto il tiro fallito, prima che si applichino gli effetti). 1 uso per Riposo Lungo." }
    ]},
    { livello: 10, slot: "Archetipo Marziale (10° Livello)", privilegi: [
        { titolo: "Privilegio di Archetipo Marziale (10° Livello)", testo: "Sblocchi la capacità di 10° livello della tua sottoclasse." }
    ]},
    { livello: 11, slot: "Attacco Extra Migliorato (3 attacchi)", privilegi: [
        { titolo: "Attacco Extra Migliorato (2)", testo: "Quando usi l'Azione di Attacco nel tuo turno, effettui 3 attacchi anziché 2." }
    ]},
    { livello: 12, slot: "ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 13, slot: "Indomabile: 2 usi / Riposo Lungo", privilegi: [
        { titolo: "Miglioramento Indomabile", testo: "Gli usi di Indomabile per Riposo Lungo salgono da 1 a 2." }
    ]},
    { livello: 14, slot: "ASI / Talento (Extra)", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento (ASI Extra)", testo: "Ulteriore ASI/Talento extra del Guerriero: +2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 15, slot: "Archetipo Marziale (15° Livello)", privilegi: [
        { titolo: "Privilegio di Archetipo Marziale (15° Livello)", testo: "Sblocchi la capacità di 15° livello della tua sottoclasse." }
    ]},
    { livello: 16, slot: "ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 17, slot: "Azione Impetuosa 2 usi | Indomabile 3 usi", privilegi: [
        { titolo: "Miglioramento Azione Impetuosa & Indomabile", testo: "Azione Impetuosa sale a 2 usi per Riposo Breve o Lungo (sempre max 1 volta per turno); Indomabile sale a 3 usi per Riposo Lungo." }
    ]},
    { livello: 18, slot: "Archetipo Marziale (18° Livello)", privilegi: [
        { titolo: "Privilegio di Archetipo Marziale (18° Livello)", testo: "Sblocchi la capacità finale di 18° livello della tua sottoclasse." }
    ]},
    { livello: 19, slot: "ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 20, slot: "Attacco Extra Supremo (4 attacchi)", privilegi: [
        { titolo: "Attacco Extra Supremo (3)", testo: "Effettui 4 attacchi per ogni singola Azione di Attacco nel tuo turno (con Azione Impetuosa puoi fare due Azioni di Attacco nello stesso turno per 8 attacchi base, più eventuali attacchi con Azione Bonus o Reazione)." }
    ]}
];

const progressioneLadroCompleta = [
    { livello: 1, slot: "Attacco Furtivo: 1d6 | Comp. +2", privilegi: [
        { titolo: "Attacco Furtivo (Sneak Attack)", testo: "1 volta per turno (anche fuori dal tuo turno in un turno diverso), su colpo con arma con proprietà Accortezza o arma a distanza, aggiungi 1d6 danni extra del tipo dell'arma. Richiede Vantaggio oppure un alleato del bersaglio (non Incapacitato) entro 1,5 m, e nessuno Svantaggio (0 slot/risorse)." },
        { titolo: "Gergo dei Ladri & Competenza (Expertise)", testo: "Conosci il linguaggio segreto dei ladri (slang, cifre e segni nascosti; prova Intelligenza/Indagare se non ovvio). Raddoppi il Bonus di Competenza su 2 abilità competenti (o 1 abilità + strumenti da scasso)." }
    ]},
    { livello: 2, slot: "Attacco Furtivo: 1d6 | Azione Scaltrissima", privilegi: [
        { titolo: "Azione Scaltrissima", testo: "In ogni tuo turno di combattimento puoi usare la tua Azione Bonus (0 risorse) per Scattare, Disimpegnarti o Nasconderti." }
    ]},
    { livello: 3, slot: "Attacco Furtivo: 2d6 | Sottoclasse Lv.3", privilegi: [
        { titolo: "Archetipo da Ladro & Attacco Furtivo (2d6)", testo: "Scegli un Archetipo da Ladro (privilegi ai livelli 3, 9, 13 e 17); Attacco Furtivo sale a 2d6." }
    ]},
    { livello: 4, slot: "Attacco Furtivo: 2d6 | ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 5, slot: "Attacco Furtivo: 3d6 | Schivata Evasiva", privilegi: [
        { titolo: "Schivata Evasiva (Evasione) & Attacco Furtivo (3d6)", testo: "Su effetti con TS Destrezza per dimezzare i danni: TS riuscito = 0 danni, TS fallito = metà danni (non se Incapacitato). Attacco Furtivo sale a 3d6." }
    ]},
    { livello: 6, slot: "Attacco Furtivo: 3d6 | Competenza Avanzata", privilegi: [
        { titolo: "Competenza Avanzata", testo: "Raddoppi il Bonus di Competenza su altre 2 abilità competenti o strumenti da scasso (Attacco Furtivo resta 3d6)." }
    ]},
    { livello: 7, slot: "Attacco Furtivo: 4d6 | Eludere la Mente", privilegi: [
        { titolo: "Eludere la Mente / Mente Lesta & Attacco Furtivo (4d6)", testo: "Con 1 Reazione (1 volta per quell'attacco) dimezzi i danni subiti da un attacco di un attaccante che vedi (arrotondati per difetto; non se Accecato/Incapacitato). Attacco Furtivo sale a 4d6." }
    ]},
    { livello: 8, slot: "Attacco Furtivo: 4d6 | ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 9, slot: "Attacco Furtivo: 5d6 | Sottoclasse Lv.9", privilegi: [
        { titolo: "Privilegio di Sottoclasse (9° Livello) & Attacco Furtivo (5d6)", testo: "Sblocchi la capacità di 9° livello della tua sottoclasse; Attacco Furtivo sale a 5d6." }
    ]},
    { livello: 10, slot: "Attacco Furtivo: 5d6 | ASI / Talento (Extra)", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento (ASI Extra)", testo: "ASI/Talento aggiuntivo del Ladro: +2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 11, slot: "Attacco Furtivo: 6d6 | Abilità Affinata", privilegi: [
        { titolo: "Abilità Affinata & Attacco Furtivo (6d6)", testo: "Su prove di caratteristica che usano il tuo Bonus di Competenza (inclusa Competenza raddoppiata), un d20 ≤ 9 vale 10 prima di modificatori/bonus. Attacco Furtivo sale a 6d6." }
    ]},
    { livello: 12, slot: "Attacco Furtivo: 6d6 | ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 13, slot: "Attacco Furtivo: 7d6 | Sottoclasse Lv.13", privilegi: [
        { titolo: "Privilegio di Sottoclasse (13° Livello) & Attacco Furtivo (7d6)", testo: "Sblocchi la capacità di 13° livello della tua sottoclasse; Attacco Furtivo sale a 7d6." }
    ]},
    { livello: 14, slot: "Attacco Furtivo: 7d6 | Cieco Sesto Senso", privilegi: [
        { titolo: "Cieco Sesto Senso", testo: "Finché puoi sentire, conosci la posizione di creature Nascoste o Invisibili entro 3 m (non dà automaticamente Vantaggio se Invisibile, ma sai dove si trovano; Attacco Furtivo resta 7d6)." }
    ]},
    { livello: 15, slot: "Attacco Furtivo: 8d6 | Mente Sdruccievole", privilegi: [
        { titolo: "Mente Sdruccievole & Attacco Furtivo (8d6)", testo: "Ottieni competenza nei Tiri Salvezza su Saggezza; Attacco Furtivo sale a 8d6." }
    ]},
    { livello: 16, slot: "Attacco Furtivo: 8d6 | ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento (max 20)." }
    ]},
    { livello: 17, slot: "Attacco Furtivo: 9d6 | Sottoclasse Lv.17", privilegi: [
        { titolo: "Privilegio di Sottoclasse (17° Livello) & Attacco Furtivo (9d6)", testo: "Sblocchi la capacità finale di 17° livello della tua sottoclasse; Attacco Furtivo sale a 9d6." }
    ]},
    { livello: 18, slot: "Attacco Furtivo: 9d6 | Elusivo", privilegi: [
        { titolo: "Elusivo", testo: "Nessuna creatura può ottenere Vantaggio ai tiri per colpire contro di te, a meno che tu non sia Incapacitato (Attacco Furtivo resta 9d6)." }
    ]},
    { livello: 19, slot: "Attacco Furtivo: 10d6 | ASI / Talento", privilegi: [
        { titolo: "Aumento dei Punteggi di Caratteristica / Talento & Attacco Furtivo (10d6)", testo: "+2 a una caratteristica, +1 a due caratteristiche differenti o 1 Talento; Attacco Furtivo raggiunge il massimo di 10d6." }
    ]},
    { livello: 20, slot: "Attacco Furtivo: 10d6 | Colpo di Fortuna", privilegi: [
        { titolo: "Colpo di Fortuna", testo: "Se un tuo attacco a portata manca o fallisci una prova di caratteristica, puoi trasformarlo in successo automatico (1 uso per Riposo Breve o Riposo Lungo; Attacco Furtivo resta 10d6)." }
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

const zonaRegoleGeneraliDruidoHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #7bed9f; font-size: 13px;">Regole Generali di Lancio, CD, Focus e Forma Selvatica</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica da Incantatore:</b> Saggezza.</li>
            <li><b>Preparazione Incantesimi:</b> Ogni giorno (al termine di un Riposo Lungo) prepari un numero di incantesimi da Druido pari a <b>Modificatore di Saggezza + Livello da Druido (minimo 1)</b>, oltre agli eventuali incantesimi sempre preparati del Circolo (che non contano in questo limite).</li>
            <li><b>CD Tiro Salvezza:</b> <b>8 + Bonus di Competenza + Modificatore di Saggezza</b>.</li>
            <li><b>Bonus di Attacco con Incantesimo:</b> <b>Bonus di Competenza + Modificatore di Saggezza</b>.</li>
            <li><b>Focus Druidico:</b> Puoi usare un Focus Druidico (o un rametto/vischio/bastone consacrato) per lanciare incantesimi da Druido; sostituisce le componenti materiali senza costo né consumo.</li>
            <li><b>Concentrazione, Rituali e Forma Selvatica:</b> Gli incantesimi preparati con tag <b>Rituale</b> possono essere lanciati come Rituale (+10 minuti extra, 0 slot incantesimo). Max 1 incantesimo a <b>Concentrazione</b> attivo alla volta (mantenibile anche in Forma Selvatica; non puoi lanciare incantesimi in Forma Selvatica fino ai privilegi avanzati).</li>
        </ul>
    </div>
`;

const zonaRegoleGeneraliEvocatoreHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #ff9900; font-size: 13px;">Regole Generali di Soggiogamento, CD, Riserva e Risorse</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica Principale:</b> Saggezza (regola il <b>Tiro di Soggiogamento 1d20 + Mod. Saggezza</b>, i <b>PF delle creature evocate</b> e la <b>CD dei Tiri Salvezza</b> delle capacità: <b>8 + Bonus di Competenza + Modificatore di Saggezza</b>).</li>
            <li><b>Bonus di Competenza:</b> <b>+2</b> (liv. 1–4), <b>+3</b> (liv. 5–8), <b>+4</b> (liv. 9–12), <b>+5</b> (liv. 13–16), <b>+6</b> (liv. 17–20).</li>
            <li><b>Livelli di Evocazione (solo creature non-umanoidi):</b> Liv. 1 (dal liv. 1) <b>GS ≤ 1</b>; Liv. 2 (dal liv. 5) <b>fino a GS 4</b>; Liv. 3 (dal liv. 10) <b>fino a GS 8</b>; Liv. 4 (dal liv. 13) <b>fino a GS 12</b>; Liv. 5 (dal liv. 17) <b>fino a GS 17</b>.</li>
            <li><b>Riserva e Limiti Giornalieri:</b> Massimo <b>3 soggiogamenti riusciti al giorno</b> (ricarica a Riposo Lungo); capienza massima della riserva: <b>9 creature</b>; liberare una creatura dalla riserva richiede <b>1 Azione Bonus</b> (durante un Riposo Breve o Riposo Lungo se liberi definitivamente per estrarne l'Anima).</li>
            <li><b>Evocazione e Concentrazione:</b> L'evocazione del servo non usa slot incantesimo (1 Azione, o Azione Bonus 1/Riposo Breve o Lungo dal liv. 7); se usi incantesimi/effetti a Concentrazione resta il limite standard di 1 Concentrazione attiva alla volta.</li>
        </ul>
    </div>
`;

const zonaRegoleGeneraliGuerrieroHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #66ccff; font-size: 13px;">Regole Generali di Combattimento, Azioni, CD e Riposi</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristiche Principali:</b> Forza o Destrezza (a seconda dello stile d'arma) guidano tiri per colpire e danni; Costituzione regola PF e resistenza. Il Guerriero base non ha slot incantesimo (salvo sottoclassi come <i>Cavaliere Mistico</i>, che usa Intelligenza con CD = 8 + Comp. + Mod. INT e bonus attacco = Comp. + Mod. INT).</li>
            <li><b>CD e Tiri Salvezza di Classe:</b> Le capacità/manovre/rune dell'archetipo che richiedono un TS usano in genere <b>8 + Bonus di Competenza + Mod. Forza, Destrezza o Intelligenza</b> a seconda del privilegio indicato.</li>
            <li><b>Risorse e Riposi:</b> <i>Recuperare Energie</i> (1d10 + livello Guerriero PF, 1 uso) e <i>Azione Impetuosa</i> (1 azione extra nel turno, 1 uso; 2 dal Lv.17) si recuperano a <b>Riposo Breve o Riposo Lungo</b>. <i>Indomabile</i> (ritiro TS fallito: 1 uso Lv.9, 2 Lv.13, 3 Lv.17) si recupera a <b>Riposo Lungo</b>.</li>
            <li><b>Attacchi Multipli:</b> <i>Attacco Extra</i> dà 2 attacchi con l'Azione di Attacco dal Lv.5, 3 dal Lv.11 e 4 dal Lv.20 (non si applica ad Azioni Bonus o Reazioni).</li>
        </ul>
    </div>
`;

const zonaRegoleGeneraliLadroHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #ffcc00; font-size: 13px;">Regole Generali di Attacco Furtivo, Azione Scaltrissima e Difesa</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica Principale:</b> Destrezza guida agilità, Furtività, Rapidità di Mano, CA e armi con proprietà <i>Accortezza</i> o a distanza (puoi usare Forza su armi con <i>Accortezza</i> purché abbiano tale proprietà).</li>
            <li><b>Attacco Furtivo:</b> 1 volta per turno (anche in un turno diverso, es. Reazione/attacco di opportunità), con arma <i>Accortezza</i> o a distanza, se hai <b>Vantaggio</b> o un <b>alleato del bersaglio (non Incapacitato) è entro 1,5 m</b>, e <b>non hai Svantaggio</b>: aggiunge <b>1d6</b> al Lv.1 fino a <b>10d6</b> al Lv.19 (0 slot/risorse).</li>
            <li><b>Azione Scaltrissima & Difesa:</b> dal Lv.2 puoi usare l'Azione Bonus per <i>Scattare</i>, <i>Disimpegnarti</i> o <i>Nasconderti</i>; dal Lv.5 <i>Schivata Evasiva</i> azzera i danni su TS Destrezza riuscito e dimezza su fallito; dal Lv.7 <i>Eludere la Mente</i> dimezza con Reazione i danni di un singolo attacco visto.</li>
            <li><b>Risorse e Riposi:</b> la maggior parte delle capacità del Ladro è a volontà/passiva; <i>Colpo di Fortuna</i> (Lv.20, 1 uso) si ricarica a <b>Riposo Breve o Riposo Lungo</b>.</li>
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
        <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> (malus velocità fino all'inizio del tuo prossimo turno) | Effetto: tiro per colpire con incantesimo a distanza; se colpisce infligge <b>1d8 danni da freddo</b> e riduce la velocità del bersaglio di <b>3 m</b> fino all'inizio del tuo prossimo turno.</li>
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

const zonaTrucchettiDruidoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Saggezza",
        "Per il Druido, puoi usare un Focus Druidico (o un rametto/vischio/bastone consacrato) per le componenti <b>M</b> prive di costo né consumo."
    )}
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Regola dei Trucchetti:</b> si lanciano con <b>1 Azione</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.5;">
        <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: 1 volta prima della fine della durata, il bersaglio aggiunge <b>1d4</b> a 1 prova di caratteristica a sua scelta (dopo il d20, prima dell'esito).</li>
        <li><b>Druidismo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>Istantaneo</b> | Effetto: crei un piccolo effetto naturale innocuo (previsione meteo 24h, sbocciare fiore/germoglio, brezza/foglie/profumo naturale, accendere/spegnere piccola fiamma o focolare).</li>
        <li><b>Produrre Fiamma:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé (luce) / 9 m (attacco)</b> | Durata: <b>10 minuti</b> | Effetto: fiamma nella mano (luce brillante 3 m + fioca 3 m; 0 danni finché non la lanci); con 1 Azione puoi scagliarla entro 9 m (tiro per colpire con incantesimo a distanza, <b>1d8 danni da fuoco</b>).</li>
        <li><b>Frusta di Spine:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (lo stelo di una pianta con spine) | Gittata: <b>9 m</b> | Durata: <b>Istantaneo</b> | Effetto: frusta di viticci spinati; tiro per colpire con incantesimo in mischia: se colpisce infligge <b>1d6 danni perforanti</b> e, se il bersaglio è Grande o inferiore, lo trascina fino a <b>3 m</b> verso di te.</li>
        <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: tiro per colpire con incantesimo a distanza; se colpisce infligge <b>1d8 danni da freddo</b> e riduce la velocità di <b>3 m</b> fino all'inizio del tuo prossimo turno.</li>
        <li><b>Resistenza:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (piccolo mantello in miniatura) | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: 1 volta prima della fine della durata, il bersaglio aggiunge <b>1d4</b> a 1 tiro salvezza a sua scelta.</li>
    </ul>
`;

const zonaIncantesimiDruidoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Saggezza",
        "Per il Druido, puoi usare un Focus Druidico (o un rametto/vischio/bastone consacrato) per le componenti <b>M</b> prive di costo né consumo."
    )}
    <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: 1 creatura toccata recupera <b>1d8 + Mod. SAG PF</b>. <i>Slot superiori:</i> +1d8 PF per ogni livello di slot sopra il 1°.</li>
                <li><b>Parola Guaritrice:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: 1 creatura visibile entro 18 m recupera <b>1d4 + Mod. SAG PF</b>. <i>Slot superiori:</i> +1d4 PF per ogni livello di slot sopra il 1°.</li>
                <li><b>Intralciare:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>27 m (quadrato di 6 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: erbacce/rampicanti rendono l'area terreno difficile; chi è nell'area al lancio o vi entra fa TS Forza o è <b>Trattenuto</b> (1 Azione e prova Forza contro la tua CD per liberarsi).</li>
                <li><b>Faerie Fire (Luminescenza):</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m (cubo di 6 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: TS Destrezza; bersagli colpiti emettono luce fioca (3 m), non traggono benefici dall'essere Invisibili e i tiri per colpire contro di loro hanno <b>Vantaggio</b>.</li>
                <li><b>Individuazione del Magico [Rituale]:</b> Tempo: <b>1 Azione</b> (o <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé (raggio 9 m)</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: percepisci la presenza di magia entro 9 m e con 1 Azione individui aure e scuole di magia.</li>
                <li><b>Parlare con gli Animali [Rituale]:</b> Tempo: <b>1 Azione</b> (o <b>11 minuti</b> come <b>Rituale</b>, 0 slot) | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Sé</b> | Durata: <b>10 minuti</b> | Effetto: comprendi e comunichi verbalmente con le Bestie per la durata.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Riscaldare il Metallo:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (pezzo di ferro e fiamma) | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: <b>2d8 danni da fuoco</b> al contatto/inizio e <b>2d8</b> con Azione Bonus nei turni successivi. <i>Slot superiori:</i> +1d8 per slot sopra il 2°.</li>
                <li><b>Pelle di Corteccia:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (manciata di corteccia di quercia) | Gittata: <b>Contatto</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: la CA del bersaglio non può essere inferiore a <b>16</b> (anche se indossa armature/scudi).</li>
                <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rimuove Accecato, Assordato, Paralizzato o Avvelenato.</li>
                <li><b>Passare Senza Tracce:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (cenere di foglie di agrifoglio bruciate e un rametto di abete) | Gittata: <b>Sé (raggio 9 m)</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: tu e creature amiche entro 9 m ottenete <b>+10 a Destrezza (Furtività)</b> e non lasciate tracce né impronte.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Evoca Animali:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: evoca spiriti bestiali in uno spazio libero entro gittata (es. 1 Bestia GS ≤ 2, 2 Bestie GS ≤ 1, 4 Bestie GS ≤ 1/2 o 8 Bestie GS ≤ 1/4) che obbediscono ai tuoi comandi verbali. <i>Slot superiori:</i> aumenta il numero/GS secondo la tabella dell'incantesimo.</li>
                <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantaneo</b> | Effetto: termina incantesimi di 3° livello o inferiore (o superiori con prova di Saggezza CD = 10 + livello incantesimo).</li>
                <li><b>Muro di Vento:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (un piccolo ventaglio e una piuma) | Gittata: <b>36 m</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: parete di vento (15 m x 4,5 m x 30 cm): <b>3d8 danni da contundenti</b> su TS Costituzione e blocca frecce/proiettili piccoli e gas/nebbie.</li>
                <li><b>Luce del Giorno:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 ora</b> | Effetto: luce solare brillante (18 m) e fioca (altri 18 m).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Polimorfismo:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (bozzolo di bruco) | Gittata: <b>18 m</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: trasforma 1 creatura in una Bestia di GS/livello adeguato per la durata.</li>
                <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (striscia di cuoio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: immunità a terreni difficili, riduzioni magiche della velocità e condizioni Paralizzato/Trattenuto.</li>
                <li><b>Tempesta di Ghiaccio:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (un pizzico di polvere e una goccia d'acqua) | Gittata: <b>90 m (cilindro raggio 6 m, alto 12 m)</b> | Durata: <b>Istantaneo</b> (terreno difficile fino a fine prossimo turno) | Effetto: <b>2d8 danni contundenti + 4d6 danni da freddo</b> (TS Destrezza dimezza) e area terreno difficile fino alla fine del tuo prossimo turno.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Muro di Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (un piccolo blocco di granito) | Gittata: <b>36 m</b> | Durata: <b>Fino a 10 minuti (Concentrazione)</b> | Effetto: crea una parete solida di pietra non magica (pannelli o muro continuo); se mantenuto per tutta la durata diventa permanente.</li>
                <li><b>Ristorazione Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamanti 100+ mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: rimuove Affascinato/Spaventato, 1 livello di Affaticamento, maledizioni o riduzioni di caratteristica/PF massimi.</li>
                <li><b>Cura Ferite di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera raggio 9 m)</b> | Durata: <b>Istantaneo</b> | Effetto: fino a 6 creature recuperano <b>3d8 + Mod. SAG PF</b> ciascuna.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Guarigione:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantaneo</b> | Effetto: ripristina <b>70 PF</b> a 1 creatura e rimuove Cecità, Sordità e malattie.</li>
                <li><b>Camminare nel Vento:</b> Tempo: <b>1 minuto</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (fuoco, incenso e una piccola ciotola di argilla) | Gittata: <b>9 m</b> | Durata: <b>8 ore</b> | Effetto: tu e fino a 10 creature consenzienti assumete forma gassosa con velocità di volo <b>90 m</b> (1 Azione per tornare solido/gassoso).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Tempesta di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>45 m</b> | Durata: <b>Istantaneo</b> | Effetto: <b>7d10 danni da fuoco</b> nell'area (TS Destrezza dimezza).</li>
                <li><b>Spostamento Planare:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (verga biforcuta 250+ mo sintonizzata) | Gittata: <b>Contatto</b> | Durata: <b>Istantaneo</b> | Effetto: trasporta te e fino a 8 creature consenzienti su un altro piano o punto noto.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Terremoto:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (terra, rocce e argilla) | Gittata: <b>150 m (cerchio raggio 30 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: scuote intensamente il terreno, terreno difficile, TS Destrezza o Proni a fine turno, fessure e crolli.</li>
                <li><b>Raggio di Sole:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (una lente d'ingrandimento) | Gittata: <b>Sé (linea lunga 18 m, larga 1,5 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: raggio di luce solare: <b>6d8 danni radianti</b> e <b>Accecato</b> su TS Costituzione fallito (metà danni e niente Cecità se riuscito); puoi creare un nuovo raggio con 1 Azione in ciascuno dei tuoi turni.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Cambiare Forma:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (una pietra di giada del valore di almeno 1.500 mo, non consumata) | Gittata: <b>Sé</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: ti trasformi in un'altra creatura con GS/livello adeguato (anche non-Bestia) e puoi cambiare forma con 1 Azione durante la durata.</li>
                <li><b>Tempesta di Vendetta:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>A vista (raggio 108 m)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: tempesta catastrofica con effetti progressivi round dopo round (tuono/assordato, piogge acide, fulmini, grandine, venti/terreno difficile).</li>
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

const zonaSottoclassiEVantaggiDruidoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #7bed9f; font-size: 13px;">Vantaggi & Meccaniche Chiave del Druido (Forma Selvatica & Soglie)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Forma Selvatica (Lv. 2+):</b> 1 Azione (0 slot), Bestia già vista, durata = metà livello Druido ore (arrotondato per difetto, min. 1 ora); 2 usi per Riposo Breve o Lungo (infiniti al Lv.20 con <i>Arcidruido</i>). GS max e movimenti base: GS ≤ 1/4 senza volo/nuoto (Lv.2), GS ≤ 1/2 con nuoto (Lv.4), GS ≤ 1 con volo e nuoto (Lv.8).</li>
            <li><b>Compagno Selvaggio (Opzione Tasha, Lv. 2+):</b> 1 uso di Forma Selvatica per lanciare <i>Evoca Famiglio</i> senza componenti materiali (Folletto anziché Bestia, durata = metà livello Druido ore, min. 1 ora).</li>
            <li><b>Incantesimi della Natura (Lv. 18) & Arcidruido (Lv. 20):</b> al Lv.18 esegui componenti V e S in Forma Selvatica; al Lv.20 Forma Selvatica illimitata e ignori V/S e componenti M prive di costo e non consumate.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">1. Circolo della Luna</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Forma Selvatica da Combattimento & Forme di Circolo:</b> Forma Selvatica come <b>Azione Bonus</b>; spendi 1 slot incantesimo in forma bestia per recuperare <b>1d8 PF per livello dello slot</b> (0 azioni extra). GS massimo Bestie = <b>1</b> al Lv.2 (ignorando i limiti base di GS 1/4 e senza volo/nuoto finché non sbloccati ai Lv.4/8), poi <b>Livello Druido ÷ 3</b> (arrotondato per difetto: es. Lv.6 GS 2, Lv.9 GS 3, Lv.12 GS 4, Lv.15 GS 5, Lv.18 GS 6).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Colpo Formidabile:</b> attacchi in Forma Selvatica contano come magici contro resistenze/immunità ai danni fisici non magici (0 slot).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Forma Selvatica Elementale:</b> 2 usi di Forma Selvatica insieme (1 Azione) per trasformarti in Elementale dell'Aria, Terra, Fuoco o Acqua (durata normale Forma Selvatica, 0 slot extra).</p>
            <p style="margin: 0;"><b>Lv. 14 — Mille Forme:</b> lanci <i>Mutare Forma</i> a volontà (0 slot o usi di Forma Selvatica).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">2. Circolo della Terra</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Trucchetto Bonus & Recupero Naturale:</b> +1 trucchetto da Druido; 1 volta al giorno durante un Riposo Breve recuperi slot incantesimo spesi con somma dei livelli ≤ <b>metà del livello da Druido (arrotondato per eccesso)</b>, nessuno di 6° livello o superiore (0 slot extra).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 / 5 / 7 / 9 — Incantesimi di Circolo:</b> ottieni sempre preparati incantesimi tematici legati al territorio scelto (Artico, Costa, Deserto, Foresta, Montagna, Palude, Prateria, Sottosuolo) senza contarli nel limite giornaliero.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Cammino nella Terra:</b> ti muovi attraverso terreni difficili non magici senza costo extra di movimento; Vantaggio ai TS contro piante magiche/intralcianti che impediscono il movimento.</p>
            <p style="margin: 0;"><b>Lv. 10 — Guardia della Natura:</b> immune a veleno e malattia, immune a <i>Affascinato</i> o <i>Spaventato</i> da Fatati o Elementali.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">3. Circolo delle Spore</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Trucchetto Bonus, Alone di Spore & Entità Simbiotica:</b> impara <i>Tocco di Morte / Funghi</i> (o trucchetto necro/spore); <i>Alone di Spore</i> (Reazione, 1 creatura visibile entro 3 m): <b>1d4 danni necrotici</b> su TS Costituzione fallito (1d6 Lv.6, 1d8 Lv.10, 1d10 Lv.14). <i>Entità Simbiotica</i> (1 Azione, 1 uso Forma Selvatica): <b>4 x livello Druido PF temporanei</b>, +Alone di Spore raddoppiato e <b>+1d6 danni necrotici</b> con armi in mischia finché hai PF temporanei o per 10 min.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Servitore Fungino:</b> quando un Umanoide o Bestia Piccola/Media muore entro 3 m, Reazione per rianimarlo con 1 PF (1 ora, segue comandi mentali/verbali, 1 azione/attacco; usa usi Forma Selvatica).</p>
            <p style="margin: 0;"><b>Lv. 10 — Spore Diffusive:</b> con Azione Bonus proietti spore in un cubo di 3 m entro 9 m (1 min; stesso danno di Alone di Spore, 0 slot).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">4. Circolo delle Stelle</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Carta Astrale, Guida Stellare & Forma Stellare:</b> ottieni la Carta Astrale; <i>Guida Stellare</i> (0 slot): <i>Guida</i> senza componenti materiali e <i>Dardo Guidato</i> (lanci gratuiti = Bonus di Competenza / Riposo Lungo). <i>Forma Stellare</i> (Azione Bonus, 1 uso Forma Selvatica, 10 min): scegli costellazione <b>Arciere</b> (Azione Bonus attacco radiante 1d8 + Mod. SAG a 18 m), <b>Calice</b> (quando curi con slot incantesimo, 1 creatura entro 9 m recupera 1d8 + Mod. SAG PF) o <b>Drago</b> (minimo 10 sui dadi per prove INT/SAG e TS Concentrazione).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Presagi Cosmici:</b> a fine Riposo Lungo tiri dadi Presagio (numero = metà Bonus di Competenza, arrotondato per difetto); Reazione per aggiungere o sottrarre 1 dado a un tiro entro 9 m.</p>
            <p style="margin: 0;"><b>Lv. 10 — Costellazioni Brillanti:</b> Forma Stellare migliorata (Arciere/Calice salgono a <b>2d8</b>; Drago concede velocità di volo 6 m con hovering).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiEvocatoreHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ff9900; font-size: 13px;">Tabella Soggiogamento & Risorse Chiave dell'Evocatore</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Fasce Tiro di Soggiogamento (1d20 + Mod. SAG su creatura non-umanoide entro 18 m con ≤ metà PF max e GS ammesso):</b> d20 ≤ 10 → fallisce; 11–14 → tira <b>2d6</b>; 15–19 o 20 non naturale → tira <b>2d8</b>; <b>20 naturale</b> → tira <b>2d12</b>. Dal liv. 11 (<i>Soggiogamento Inesorabile</i>), un 1–4 naturale sul d20 vale <b>11 naturale</b> (+Mod. SAG per la fascia dadi).</li>
            <li><b>Limite Riserva & Recupero:</b> max <b>3 soggiogamenti riusciti al giorno</b> (ricarica a Riposo Lungo); capienza massima riserva: <b>9 creature</b>; liberare una creatura dalla riserva richiede <b>1 Azione Bonus</b> (durante Riposo Breve o Riposo Lungo per estrarne l'Anima).</li>
            <li><b>Evocazione del Servo:</b> 1 Azione (o Azione Bonus 1/Riposo Breve o Lungo dal liv. 7); PF evocazione = <b>1d10 + Mod. SAG</b> (<b>2d6 + Mod. SAG</b> dal liv. 9); agisce su propria iniziativa, mantiene statistiche/azioni/abilità ed è immune a condizioni/effetti di stato e controllo/manipolazione nemica.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">1. Via del Sacrificio Arcano</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Rito di Consacrazione & Scambio Vitale:</b> con 1 Azione puoi sacrificare 1 evocazione attiva per ottenere PF temporanei (<b>2 x GS della creatura</b>, min. 2) o recuperare slot incantesimo / risorse di classe base (1 uso per Riposo Lungo). <b>Lv. 6 — Fiamma del Sacrificio:</b> quando sacrifichi un'evocazione, le creature ostili entro 4,5 m fanno un TS Destrezza o subiscono <b>2d6 danni da fuoco o necrotici</b> per livello di evocazione.</p>
            <p style="margin: 0;"><b>Lv. 10 — Vincolo d'Essenza:</b> quando un'evocazione subisce danni letali, puoi usare 1 Reazione per trasferire metà dei danni a te e mantenere l'evocazione a 1 PF (1/Riposo Breve o Lungo). <b>Lv. 14 — Apoteosi del Sacrificio:</b> sacrificando un'evocazione puoi attivare subito un effetto di cura o danno ad area potenziato (CD 8 + Comp. + Mod. SAG, 1/Riposo Lungo).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">2. Via del Rungitore d'Anime</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Rintocco dell'Anima & Risonanza Spettrale:</b> con 1 Azione (o Azione Bonus se hai già evocato in questo turno) emetti un rintocco verso 1 creatura entro 18 m: TS Saggezza o subisce <b>1d8 danni necrotici o psichici</b> (scala al liv. di classe) e ha Svantaggio al prossimo tiro per colpire. <b>Lv. 6 — Mietitura d'Anime:</b> quando un'evocazione riduce una creatura a 0 PF, ottieni <b>Mod. SAG + GS</b> PF temporanei.</p>
            <p style="margin: 0;"><b>Lv. 10 — Eco del Rungitore:</b> il rintocco colpisce fino a 2 bersagli entro 4,5 m l'uno dall'altro (1/Riposo Breve o Lungo). <b>Lv. 14 — Sentenza delle Anime:</b> 1/Riposo Lungo, 1 Azione su creatura con ≤ 50 PF: TS Costituzione o subisce <b>8d10 danni necrotici</b> (metà se riuscito).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">3. Via del Dominatore di Branchi</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Branco Coordinato:</b> puoi avere fino a <b>2 evocazioni attive</b> contemporaneamente (purché la somma dei loro Livelli di Evocazione non superi il tuo livello di evocazione sbloccato) e impartire comandi a entrambe con 1 Azione Bonus. <b>Lv. 6 — Tattiche di Branco:</b> le tue evocazioni ottengono Vantaggio ai tiri per colpire contro un bersaglio se un'altra tua evocazione o un tuo alleato è entro 1,5 m dal bersaglio.</p>
            <p style="margin: 0;"><b>Lv. 10 — Furia del Branco:</b> quando un'evocazione colpisce con un attacco, un'altra tua evocazione entro 9 m può usare la Reazione per fare 1 attacco base (Bonus di Competenza volte/Riposo Lungo). <b>Lv. 14 — Alfa del Branco:</b> le evocazioni attive ottengono +3 m di velocità e +Mod. SAG ai danni con armi naturali/attacchi.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiGuerrieroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #66ccff; font-size: 13px;">Vantaggi & Meccaniche Chiave del Guerriero</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Stile di Combattimento (Lv. 1+):</b> scelta permanente (0 slot/azioni) tra opzioni su armi/scudi/difesa o opzioni Tasha (<i>Guerriero Cieco</i>, <i>Intercettazione</i>, <i>Tecnica Superiore</i>).</li>
            <li><b>Recuperare Energie (Lv. 1+) & Azione Impetuosa (Lv. 2+):</b> cura 1d10 + livello Guerriero con Azione Bonus (1/Riposo Breve o Lungo) e 1 Azione extra nel turno (1/Riposo Breve o Lungo; 2 dal Lv.17, max 1/turno).</li>
            <li><b>Attacco Extra (Lv. 5, 11, 20) & Indomabile (Lv. 9, 13, 17):</b> 2 → 3 → 4 attacchi per Azione di Attacco; ritiro di TS falliti (1 → 2 → 3 usi per Riposo Lungo).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">1. Campione (Champion)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Critico Migliorato:</b> Colpo Critico con arma su 19 o 20 sul d20 (0 costi). <b>Lv. 7 — Atleta Prodigioso:</b> +metà Bonus di Competenza (arrotondato per eccesso) alle prove FOR/DES/COS senza competenza + salto in lungo aumentato in base a Mod. Forza. <b>Lv. 10 — Stile Aggiuntivo:</b> 2° Stile di Combattimento non già scelto. <b>Lv. 15 — Critico Superiore:</b> Colpo Critico su 18, 19 o 20 sul d20. <b>Lv. 18 — Sopravvissuto:</b> a inizio turno, se hai &lt; metà PF max e ≥ 1 PF, recuperi 5 + Mod. Costituzione PF.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">2. Maestro della Battaglia (Battle Master)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Manovre & Dadi di Superiorità:</b> 4 dadi 1d8 (5d8 Lv.7, 5d10 Lv.10, 6d10 Lv.15, 6d12 Lv.18; ricarica a Riposo Breve o Lungo) e 3 Manovre (es. <i>Parata</i> con Reazione 1d8 + Mod. DES, <i>Sbilanciare</i> +1d8 e TS Forza o Prono, <i>Disarmare</i>, <i>Colpo Preciso</i>). <b>Lv. 7 — Conoscere il Nemico:</b> osservando/interagendo 1 min fuori combattimento scopri confronti/informazioni su 2 caratteristiche. <b>Lv. 15 — Implacabile:</b> se a 0 dadi tirando Iniziativa, recuperi subito 1 dado.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Cavaliere Mistico (Eldritch Knight)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Incantesimi & Arma Vincolata:</b> magia con Intelligenza (CD = 8 + Comp. + Mod. INT; attacco = Comp. + Mod. INT), slot 1° liv. dal Lv.3 (2° Lv.7, 3° Lv.13, 4° Lv.19), 2 trucchetti, incantesimi soprattutto Abiurazione/Invocazione; <i>Arma Vincolata</i> (rituale 1h su fino a 2 armi): immune a disarmo (salvo Incapacitato) e richiamo con Azione Bonus. <b>Lv. 7 — Magia da Guerra:</b> 1 attacco arma con Azione Bonus dopo trucchetto. <b>Lv. 10 — Colpo Mistico:</b> Svantaggio al prossimo TS vs tuo incantesimo entro fine prossimo turno dopo colpo con arma. <b>Lv. 15 — Teletrasporto Arcano:</b> teletrasporto fino a 9 m con Azione Impetuosa. <b>Lv. 18 — Magia da Guerra Migliorata:</b> attacco arma con Azione Bonus dopo qualsiasi incantesimo da Cavaliere Mistico.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">4. Cavaliere Rune (Rune Knight)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Incidere Rune & Forma di Gigante:</b> 2 Rune (cambiabili a fine Riposo Lungo; +1 al Lv.7 e +1 al Lv.15) con bonus passivi ed effetti attivi (1/Riposo Breve o Lungo per runa; 2/riposo su 1 runa dal Lv.15). <i>Forma di Gigante</i> (Azione Bonus, usi = Comp. / Riposo Lungo, 1 min): taglia Grande (Lv.10 Grande/Enorme, Lv.18 Enorme), Vantaggio prove/TS Forza, +1d6 danni extra 1 volta/turno (+1d8 Lv.10, +1d10 Lv.18; +3 m portata al Lv.18).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">5. Guerriero Psionico (Psi Warrior)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Energia Psionica:</b> dadi 1d6 in numero pari a 2 × Bonus di Competenza (recuperi 1 con Azione Bonus 1/Riposo Lungo, tutti a Riposo Lungo) per <i>Colpo Psionico</i> (+1d6 + Mod. INT forza, 1/turno), <i>Campo Protettivo</i> (Reazione riduce danni entro 9 m di 1d6 + Mod. INT) o <i>Balzo Psionico</i> (Azione Bonus, volo pari a 2× velocità fino a fine turno). <b>Lv. 7 — Spinta Telecinetica:</b> Azione Bonus entro 9 m su creatura/oggetto Grande o inferiore (TS Forza CD 8 + Comp. + Mod. INT per spinta 3 m / Prono o spostamento 3 m; 1/Riposo Breve o Lungo o 1 dado). <b>Lv. 10 — Guardiano della Mente:</b> Resistenza danni psichici + Azione Bonus con 1 dado per porre fine a Spaventato/Affascinato. <b>Lv. 15 — Forza Psionica Migliorata:</b> dadi a 1d10 (+ <i>Telecinesi</i> senza componenti 1/Riposo Lungo; al Lv.18 <i>Maestro Psionico</i> con 1 dado o 1d10 gratis su Colpo Psionico).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiLadroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ffcc00; font-size: 13px;">Vantaggi & Meccaniche Chiave del Ladro</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Attacco Furtivo (Lv. 1+):</b> da 1d6 (Lv.1) a 10d6 (Lv.19) 1 volta per turno su colpo con arma <i>Accortezza</i> o a distanza con Vantaggio o alleato del bersaglio (non Incapacitato) entro 1,5 m e senza Svantaggio.</li>
            <li><b>Azione Scaltrissima (Lv. 2+), Schivata Evasiva (Lv. 5+) & Eludere la Mente (Lv. 7+):</b> Scattare/Disimpegnarsi/Nascondersi con Azione Bonus; TS Destrezza = 0 / metà danni; dimezza 1 attacco visto con Reazione.</li>
            <li><b>Abilità Affinata (Lv. 11), Cieco Sesto Senso (Lv. 14), Mente Sdruccievole (Lv. 15), Elusivo (Lv.18) & Colpo di Fortuna (Lv.20):</b> d20 ≤ 9 vale 10 su prove competenti; percezione entro 3 m; TS Saggezza competente; niente Vantaggio contro di te; 1 successo automatico / Riposo Breve o Lungo.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">1. Ladro (Thief)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Mani Veloci & Secondo Piano:</b> con Azione Scaltrissima puoi fare Rapidità di Mano, usare strumenti da scasso o Utilizzare un Oggetto; scalata e salti migliorati. <b>Lv. 9 — Furtività Suprema:</b> Vantaggio a Furtività se ti muovi ≤ metà velocità nel turno. <b>Lv. 13 — Usare Oggetto Magico:</b> ignori requisiti di classe/razza/livello per uso e sintonia di oggetti magici. <b>Lv. 17 — Riflessi del Ladro:</b> 2 turni nel 1° round (Iniziativa normale e Iniziativa - 10, se non Sorpreso).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">2. Assassino (Assassin)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Competenze Bonus & Assassinio:</b> kit da travestimento e avvelenatore; Vantaggio contro chi non ha ancora agito in combattimento; ogni colpo contro una creatura Sorpresa è Colpo Critico automatico. <b>Lv. 9 — Esperienza nell'Infiltrazione:</b> identità false/travestimenti rapidi e Vantaggio per mantenere la copertura. <b>Lv. 13 — Impostore:</b> imiti discorso, scrittura e comportamento di chi hai osservato ≥ 3 ore. <b>Lv. 17 — Colpo Mortale:</b> su colpo contro creatura Sorpresa, TS Costituzione (CD 8 + Comp. + Mod. DES) o raddoppia il danno totale dell'attacco.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Imbroglione Arcano (Arcane Trickster)</h5>
            <p style="margin: 0;"><b>Lv. 3 — Incantesimi & Mano Magica Imbrogliona:</b> magia con Intelligenza (CD = 8 + Comp. + Mod. INT; attacco = Comp. + Mod. INT), slot 1° liv. dal Lv.3 (2° Lv.7, 3° Lv.13, 4° Lv.19), 3 trucchetti (inclusa <i>Mano Magica</i>), Ammaliamento/Illusione + scelte libere ai Lv.3/8/14/20; <i>Mano Magica</i> invisibile con Azione Bonus a 9 m. <b>Lv. 9 — Imbroglio Magico:</b> non riveli automaticamente la posizione se Nascosto e lanci incantesimo S/M senza costo. <b>Lv. 13 — Versatilità Mano Magica:</b> Azione Bonus per distrarre (Vantaggio fino a fine turno). <b>Lv. 17 — Ladro di Incantesimi:</b> Reazione su incantesimo entro 9 m (TS Intelligenza contro CD incantesimo) per negarlo o rubarlo/usarlo 8h (1/Riposo Lungo).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">4. Scout</h5>
            <p style="margin: 0;"><b>Lv. 3 — Schermagliatore & Sopravvivenza:</b> Reazione per muoverti fino a metà velocità senza attacchi di opportunità quando una creatura termina il turno entro 1,5 m; competenza/raddoppio in Natura e Sopravvivenza. <b>Lv. 9 — Mobilità Superiore:</b> +3 m velocità (e nuoto/scalata se presenti). <b>Lv. 13 — Imboscata:</b> Vantaggio all'Iniziativa + 1° colpo del 1° round concede Vantaggio agli alleati vs bersaglio fino all'inizio del tuo prossimo turno. <b>Lv. 17 — Colpo Letale:</b> con Attacco Furtivo puoi infliggere metà dei dadi di Attacco Furtivo anche a un 2° bersaglio (1/turno).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">5. Inquisitore</h5>
            <p style="margin: 0;"><b>Lv. 3 — Intuizione in Combattimento & Dettagli:</b> Vantaggio a Intuizione per capire menzogne; percezione/indagine con Azione Scaltrissima; Azione Bonus Intuizione vs Inganno (1 min per Attacco Furtivo anche senza Vantaggio/alleato, finché senza Svantaggio). <b>Lv. 9 — Occhio Infallibile:</b> Vantaggio a Percezione/Indagare per nascosti se ti muovi ≤ metà velocità. <b>Lv. 13 — Colpo Stordente / Perspicacia:</b> +3d6 danni psichici extra su bersaglio marcato da Intuizione in Combattimento (1/turno). <b>Lv. 17 — Occhio del Cacciatore:</b> ulteriori +3d6 danni extra da Attacco Furtivo sul bersaglio marcato.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBarbaroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ff7675; font-size: 13px;">Vantaggi & Meccaniche Chiave del Barbaro</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Ira (Lv. 1+):</b> Azione Bonus (0 slot): Vantaggio prove/TS Forza, +2 danni in mischia con Forza (+3 Lv.9, +4 Lv.16), Resistenza contundenti/perforanti/taglienti; fino a 10 round (no incantesimi/Concentrazione). Usi/Riposo Lungo: 2 (Lv.1), 3 (Lv.3), 4 (Lv.6), 5 (Lv.12), 6 (Lv.17), infiniti (Lv.20).</li>
            <li><b>Difesa Senza Armatura (Lv. 1+), Attacco Irruento (Lv. 2) & Percezione del Pericolo (Lv. 2):</b> CA = 10 + Mod. DES + Mod. COS (scudo ammesso); Vantaggio attacchi mischia Forza (nemici hanno Vantaggio su di te fino al prossimo turno); Vantaggio TS Destrezza contro minacce visibili.</li>
            <li><b>Attacco Extra (Lv. 5), Movimento Veloce (Lv. 5), Istinto Ferino (Lv. 7), Critico Brutale (Lv. 9/13/17) & Campione Primordiale (Lv. 20):</b> 2 attacchi, +3 m velocità, Vantaggio Iniziativa (+Balzo Istintivo Tasha), +1/+2/+3 dadi danno critico in mischia, FOR e COS +4 (max 24) e Ira infinita.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">1. Cammino del Berserker</h5>
            <p style="margin: 0;"><b>Lv. 3 — Frenesia:</b> in Ira puoi entrare in Frenesia (1 livello di Affaticamento quando l'Ira termina) per 1 attacco arma in mischia con <b>Azione Bonus</b> in ciascuno dei turni successivi. <b>Lv. 6 — Mente Infuriata:</b> immune a <i>Affascinato</i> o <i>Spaventato</i> mentre sei in Ira. <b>Lv. 10 — Presenza Intimidatoria:</b> 1 Azione in Ira, 1 creatura entro 9 m che ti vede/sente fa TS Saggezza (CD 8 + Comp. + Mod. CAR) o è Spaventata fino a fine prossimo turno (Azione per ripetere). <b>Lv. 14 — Rappresaglia:</b> Reazione per fare 1 attacco arma in mischia contro una creatura entro 1,5 m che ti danneggia.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">2. Cammino del Guerriero Totemico</h5>
            <p style="margin: 0;"><b>Lv. 3 — Animale Totemico (Orso / Aquila / Lupo):</b> <i>Orso</i> Resistenza a tutti i danni tranne psichici in Ira; <i>Aquila</i> Scatto con Azione Bonus e attacchi opportunità contro di te hanno Svantaggio; <i>Lupo</i> alleati entro 1,5 m hanno Vantaggio ai tiri per colpire in mischia contro bersagli ostili entro 1,5 m da te. <b>Lv. 6 — Aspetto della Bestia:</b> benefici passivi fuori/dentro Ira (es. Orso raddoppia capacità di carico/spinta/trascinamento, Aquila vista fino a 1,6 km/oscurità fioca, Lupo percezione/tracciamento). <b>Lv. 10 — Camminatore dello Spirito:</b> <i>Comunione con la Natura</i> come Rituale. <b>Lv. 14 — Sintonia Totemica:</b> poteri aggiuntivi in Ira (es. Orso impone Svantaggio a nemici entro 1,5 m che attaccano altri; Aquila volo pari a velocità in Ira; Lupo Azione Bonus per atterrare/Prono creatura Grande o inferiore colpita in mischia).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Cammino della Tempesta</h5>
            <p style="margin: 0;"><b>Lv. 3 — Aura della Tempesta:</b> in Ira emani un'aura di 3 m con effetto continuo a fine turno (Tundra: <b>2 PF temporanei</b> a te e alleati scelti; Deserto: <b>2 danni da fuoco</b> a nemici nell'aura; Mare: <b>1d3 danni da fulmine</b> a 1 creatura scelta su TS Destrezza). <b>Lv. 6 — Anima della Tempesta:</b> Tundra resistenza al freddo + congeli acqua non magica (3 m); Deserto resistenza al fuoco + riscaldi/accendi oggetti; Mare velocità di nuoto + respirazione acquatica. <b>Lv. 10 — Tempesta Protettrice:</b> Reazione per dare Resistenza al tipo di danno della tua aura a 1 creatura entro 9 m. <b>Lv. 14 — Tempesta Infuriata:</b> danni/PF temporanei dell'aura scalano e l'effetto può atterrare/spingere o infliggere danni extra.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">4. Cammino dello Zelota</h5>
            <p style="margin: 0;"><b>Lv. 3 — Furia Divina & Guerriero degli Dei:</b> 1 volta per turno in Ira, colpendo con arma, infliggi <b>+1d6 + metà livello Barbaro danni radianti o necrotici</b> extra; essere riportato in vita tramite incantesimi (come <i>Rianimare Morti</i>) non richiede componenti materiali. <b>Lv. 6 — Fanatico Concentrato:</b> 1 volta per Ira, se fallisci un TS puoi ritirarlo usando il nuovo risultato. <b>Lv. 10 — Presenza Zelante:</b> Azione Bonus (1/Riposo Lungo) per infondere fino a 10 alleati entro 18 m con Vantaggio a tiri per colpire e TS fino a inizio prossimo turno. <b>Lv. 14 — Rabbia Oltre la Morte:</b> in Ira non muori a 0 PF finché dura l'Ira (muori solo se sei ancora a 0 PF quando l'Ira termina).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiArteficeHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ffcc00; font-size: 13px;">Tabella Infusioni & Soglie Chiave dell'Artefice</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Progressione Infusioni (0 slot, a fine Riposo Lungo):</b> <b>Lv. 2:</b> 4 conosciute / 2 attive (bonus +1) | <b>Lv. 6:</b> 6 conosciute / 3 attive | <b>Lv. 10:</b> 8 conosciute / 4 attive (bonus +2) | <b>Lv. 14:</b> 10 conosciute / 5 attive | <b>Lv. 18:</b> 12 conosciute / 6 attive.</li>
            <li><b>Genio del Flash (Lv. 7):</b> Reazione per aggiungere <b>+Mod. INT (min. +1)</b> a una prova di caratteristica o TS tuo o di una creatura visibile entro 9 m (usi = Mod. INT, min. 1, per Riposo Lungo).</li>
            <li><b>Oggetto Infonde-Incantesimi (Lv. 11) & Anima dell'Artificio (Lv. 20):</b> 1 incantesimo da Artefice di 1° o 2° liv. (tempo 1 Azione) in 1 arma o focus con <b>2 x Mod. INT cariche (min. 2)</b>; al Lv.20 <b>+1 a tutti i TS</b> per ogni oggetto sintonizzato (max +6) e Reazione per scendere a 1 PF chiudendo 1 infusione.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">1. Alchimista</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Elisir Sperimentale & Strumenti:</b> competenza Strumenti da Alchimista; a fine Riposo Lungo crei elisir gratuiti (1 al Lv.3, +1 per slot incantesimo sacrificato; altri con 1 Azione e 1 slot). Effetti (1d6): 1 Guarigione (2d4+Mod. INT PF), 2 Rapidità (+3 m velocità 10 min), 3 Elasticità (+1 CA 10 min), 4 Audacia (+1d4 tiri per colpire/TS 1 min), 5 Volo (velocità volo 3 m 10 min), 6 Trasformazione (<i>Alterare Sé</i> 10 min).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Alchimia Magistrale:</b> +Mod. INT a 1 tiro di danno (fuoco, acido, veleno o cura) lanciando incantesimo da Artefice con strumenti da alchimista.</p>
            <p style="margin: 0;"><b>Lv. 9 — Elisir Rinvigorenti:</b> +2d6 PF temporanei e +1,5 m velocità base per elisir; <b>Lv. 15 — Maestro Chimico:</b> Resistenza a acido, necrotico e veleno, immunità a Avvelenato, e <i>Guarigione Superiore</i> + <i>Guarigione</i> (1/Riposo Lungo gratis).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">2. Artigliere</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Cannone Arcano & Strumenti:</b> competenza Strumenti da Falegname; crei 1 Cannone Arcano (1 Azione e 1 slot, o 1/Riposo Lungo gratis; 1 ora, Piccola, CA 18, PF = 5 x livello Artefice, immunità a veleno/psichico): Lanciafiamme (cono 4,5 m, TS Destrezza 2d8 fuoco), Balestra d'Assalto (attacco distanza 36 m, 2d8 forza) o Protettore (cono 4,5 m, 1d8 + Mod. INT PF temporanei). Azione Bonus per attivarlo.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Focus d'Attacco Arcano:</b> con verga/bastone/bacchetta incantata aggiungi <b>+1d8</b> a 1 tiro di danno di un incantesimo da Artefice.</p>
            <p style="margin: 0;"><b>Lv. 9 — Cannone Esplosivo:</b> dadi cannone a 3d8 e detonazione (3d8 forza in raggio 6 m, TS Destrezza dimezza); <b>Lv. 15 — Fortezza di Fuoco:</b> fino a 2 cannoni attivi e +1d8 danni cannone, più Mezza Copertura (+2 CA/TS Destrezza) entro 3 m.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Mastro di Ferri (Battle Smith)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Difensore d'Acciaio & Arma Magica:</b> competenza Strumenti da Fabbro e armi da guerra; usi <b>Mod. INT</b> per attacco e danno con armi magiche. Crei un Difensore d'Acciaio (costrutto leale, agisce sul tuo turno, Azione Bonus per comandarlo, riparabile con <i>Riparare</i> o 3 incantesimi/1h; PF = 2 + Mod. INT + 5 x livello Artefice; Reazione per imporre Svantaggio a 1 attacco contro creatura entro 1,5 m).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Attacco Extra:</b> 2 attacchi quando usi l'Azione di Attacco.</p>
            <p style="margin: 0;"><b>Lv. 9 — Colpo Arcano:</b> su colpo con arma/Difensore puoi aggiungere +2d6 forza o curare 2d6 PF (usi = Mod. INT, min. 1, Riposo Lungo); <b>Lv. 15 — Difensore Perfezionato:</b> +2d6 extra, +2 CA al Difensore e Reazione per ridurre danni subiti da alleato entro 9 m di 1d8 + Mod. INT.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">4. Armaiolo (Armorer)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Modello Arcano & Armatura:</b> competenza Strumenti da Fabbro e armature pesanti (ignori requisito Forza dell'armatura pesante; puoi usarla come focus arcano). Modelli: <b>Guardiano</b> (Guanti fulmine 1d6 fulmine + Svantaggio contro altri bersagli; Azione Bonus PF temporanei = livello Artefice) o <b>Infiltratore</b> (Lanciatore fulmine 1d6 fulmine/2d6 al Lv.11; Vantaggio a Furtività e +1,5 m velocità).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Attacco Extra:</b> 2 attacchi quando usi l'Azione di Attacco.</p>
            <p style="margin: 0;"><b>Lv. 9 — Modifiche dell'Armatura:</b> l'armatura arcana conta come più parti per le infusioni; <b>Lv. 15 — Armatura Perfezionata:</b> effetti aggiuntivi sul modello (Guardiano attira/avvicina bersaglio Grande o inferiore; Infiltratore illumina/marchia con Vantaggio e +1d6 fulmine).</p>
        </div>
    </div>
`;

export const SEZIONI_CLASSE_CUSTOM = {
    "Artefice": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliArteficeHtml },
        { key: "trucchetti", label: "Trucchetti (0 Slot)", html: zonaTrucchettiArteficeHtml },
        { key: "incantesimi", label: "Incantesimi (1°–5° Liv.)", html: zonaIncantesimiArteficeHtml },
        { key: "sottoclassi", label: "Specializzazioni & Infusioni", html: zonaSottoclassiEVantaggiArteficeHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneArteficeCompleta, intestazioneExtra: "Slot Incantesimi" }
    ],
    "Barbaro": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliBarbaroHtml },
        { key: "sottoclassi", label: "Cammini & Vantaggi", html: zonaSottoclassiEVantaggiBarbaroHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneBarbaroCompleta, intestazioneExtra: "Ira & Danni" }
    ],
    "Bardo": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliBardoHtml },
        { key: "trucchetti", label: "Trucchetti (0 Slot)", html: zonaTrucchettiBardoHtml },
        { key: "incantesimi", label: "Incantesimi (1°–9° Liv.)", html: zonaIncantesimiBardoHtml },
        { key: "sottoclassi", label: "Collegi & Vantaggi", html: zonaSottoclassiEVantaggiBardoHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneBardoCompleta, intestazioneExtra: "Slot Incantesimi" }
    ],
    "Chierico": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliChiericoHtml },
        { key: "trucchetti", label: "Trucchetti (0 Slot)", html: zonaTrucchettiChiericoHtml },
        { key: "incantesimi", label: "Incantesimi (1°–9° Liv.)", html: zonaIncantesimiChiericoHtml },
        { key: "sottoclassi", label: "Domini & Vantaggi", html: zonaSottoclassiEVantaggiChiericoHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneChiericoCompleta, intestazioneExtra: "Slot Incantesimi" }
    ],
    "Druido": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliDruidoHtml },
        { key: "trucchetti", label: "Trucchetti (0 Slot)", html: zonaTrucchettiDruidoHtml },
        { key: "incantesimi", label: "Incantesimi (1°–9° Liv.)", html: zonaIncantesimiDruidoHtml },
        { key: "sottoclassi", label: "Circoli & Vantaggi", html: zonaSottoclassiEVantaggiDruidoHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneDruidoCompleta, intestazioneExtra: "Slot Incantesimi" }
    ],
    "Evocatore": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliEvocatoreHtml },
        { key: "sottoclassi", label: "Vie & Vantaggi", html: zonaSottoclassiEVantaggiEvocatoreHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneEvocatoreCompleta, intestazioneExtra: "Liv. Evocazione & Comp." }
    ],
    "Guerriero": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliGuerrieroHtml },
        { key: "sottoclassi", label: "Archetipi & Vantaggi", html: zonaSottoclassiEVantaggiGuerrieroHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneGuerrieroCompleta, intestazioneExtra: "Capacità / Risorse" }
    ],
    "Ladro": [
        { key: "regole", label: "Regole Generali", html: zonaRegoleGeneraliLadroHtml },
        { key: "sottoclassi", label: "Archetipi & Vantaggi", html: zonaSottoclassiEVantaggiLadroHtml },
        { key: "progressione", label: "Progressione Liv. 1–20", isProgressione: true, data: progressioneLadroCompleta, intestazioneExtra: "Attacco Furtivo" }
    ]
};

const statoSezioneClasse = {};

export function selezionaSezioneClasse(nomeClasse, keySezione) {
    statoSezioneClasse[nomeClasse] = keySezione;
    renderAbilita();
}

function renderTabellaProgressione(progressione, intestazioneExtra = "Slot / Risorse") {
    return `
        <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 12px; background: #181818; color: #eee;">
                <thead>
                    <tr style="background: #252525; color: #ffcc00; text-align: left;">
                        <th style="padding: 8px; border: 1px solid #383838; width: 64px;">Liv.</th>
                        <th style="padding: 8px; border: 1px solid #383838; width: 210px;">${intestazioneExtra}</th>
                        <th style="padding: 8px; border: 1px solid #383838;">Privilegi e Capacità</th>
                    </tr>
                </thead>
                <tbody>
                    ${progressione.map(riga => {
                        const colonnaExtra = riga.slot ?? riga.ira ?? "-";
                        return `
                        <tr>
                            <td style="padding: 8px; border: 1px solid #333; font-weight: bold; color: #66ccff; vertical-align: top;">${riga.livello}°</td>
                            <td style="padding: 8px; border: 1px solid #333; color: #ffd966; vertical-align: top;">${colonnaExtra}</td>
                            <td style="padding: 8px; border: 1px solid #333; vertical-align: top;">
                                ${riga.privilegi.map(p => `
                                    <div style="margin-bottom: 6px;">
                                        <b style="color: #fff;">${p.titolo}:</b>
                                        <span style="color: #ccc;">${p.testo}</span>
                                    </div>
                                `).join("")}
                            </td>
                        </tr>
                    `;
                    }).join("")}
                </tbody>
            </table>
        </div>
    `;
}

function renderBloccoClasseConZone(nomeClasse, sezioni, abilitaClasse) {
    const sezioneAttivaKey = statoSezioneClasse[nomeClasse] || sezioni[0].key;
    const sezioneAttiva = sezioni.find(s => s.key === sezioneAttivaKey) || sezioni[0];

    const extraAbilitaHtml = abilitaClasse.length > 0 ? `
        <details style="margin-top: 12px; background: #181818; border: 1px solid #383838; border-radius: 6px; padding: 8px 10px;">
            <summary style="cursor: pointer; color: #ffcc00; font-size: 12px; font-weight: bold;">
                Voci rapide scheda abilità per ${nomeClasse} (${abilitaClasse.length})
            </summary>
            <div style="margin-top: 8px; display: flex; flex-direction: column; gap: 6px;">
                ${abilitaClasse.map(ab => `
                    <div style="background: #222; padding: 7px 9px; border-radius: 4px; border-left: 3px solid #66ccff; font-size: 12px;">
                        <b>${ab.nome}</b> <span style="color: #aaa;">(Liv. ${ab.livello})</span>
                        <div style="color: #ddd; margin-top: 2px;">${ab.descrizione}</div>
                    </div>
                `).join("")}
            </div>
        </details>
    ` : "";

    let contenutoSezioneHtml = "";
    if (sezioneAttiva.isProgressione) {
        contenutoSezioneHtml = renderTabellaProgressione(sezioneAttiva.data, sezioneAttiva.intestazioneExtra);
    } else {
        contenutoSezioneHtml = sezioneAttiva.html;
    }

    return `
        <div class="classe-blocco" style="margin-bottom: 18px; border: 1px solid #444; border-radius: 8px; padding: 12px; background: #1e1e1e;">
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px;">
                <h4 style="margin: 0; color: #ffcc00; font-size: 16px;">${nomeClasse}</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                    ${sezioni.map(sez => {
                        const attiva = sez.key === sezioneAttiva.key;
                        return `
                            <button type="button"
                                onclick="window.selezionaSezioneClasse('${nomeClasse.replace(/'/g, "\\'")}', '${sez.key}')"
                                style="padding: 5px 10px; font-size: 12px; border-radius: 5px; cursor: pointer; border: 1px solid ${attiva ? '#ffcc00' : '#555'}; background: ${attiva ? '#ffcc00' : '#2a2a2a'}; color: ${attiva ? '#111' : '#eee'}; font-weight: ${attiva ? 'bold' : 'normal'};">
                                ${sez.label}
                            </button>
                        `;
                    }).join("")}
                </div>
            </div>

            <div class="zona-contenuto-classe">
                ${contenutoSezioneHtml}
            </div>

            ${extraAbilitaHtml}
        </div>
    `;
}

export function popolaFiltroAbilita() {
    const filtroCategoria = document.getElementById("filtro-categoria-abilita");
    const selectTipo = document.getElementById("filtro-tipo-abilita");
    if (!selectTipo) return;

    const categoriaSelezionata = filtroCategoria ? filtroCategoria.value : "tutte";
    const valorePrecedente = selectTipo.value;

    let opzioni = [];

    if (categoriaSelezionata === "classe") {
        const classiPresentiNelDb = [...new Set(
            databaseAbilita.filter(a => a.categoria === "classe").map(a => a.tipo)
        )];
        const ordinate = ORDINE_CLASSI.filter(c => classiPresentiNelDb.includes(c));
        const extra = classiPresentiNelDb.filter(c => !ORDINE_CLASSI.includes(c)).sort();
        opzioni = [...ordinate, ...extra];
    } else if (categoriaSelezionata === "razza") {
        opzioni = [...new Set(
            databaseAbilita.filter(a => a.categoria === "razza").map(a => a.tipo)
        )].sort();
    } else {
        const classiDb = [...new Set(
            databaseAbilita.filter(a => a.categoria === "classe").map(a => a.tipo)
        )];
        const classiOrdinate = ORDINE_CLASSI.filter(c => classiDb.includes(c));
        const classiExtra = classiDb.filter(c => !ORDINE_CLASSI.includes(c)).sort();
        const razze = [...new Set(
            databaseAbilita.filter(a => a.categoria === "razza").map(a => a.tipo)
        )].sort();
        opzioni = [...classiOrdinate, ...classiExtra, ...razze];
    }

    selectTipo.innerHTML = `<option value="tutti">Tutte le Classi / Razze</option>` +
        opzioni.map(op => `<option value="${op}">${op}</option>`).join("");

    if ([...selectTipo.options].some(o => o.value === valorePrecedente)) {
        selectTipo.value = valorePrecedente;
    } else {
        selectTipo.value = "tutti";
    }
}

export function renderAbilita() {
    const container = document.getElementById("lista-abilita");
    if (!container) return;

    const filtroCategoria = document.getElementById("filtro-categoria-abilita");
    const filtroTipo = document.getElementById("filtro-tipo-abilita");
    const inputRicerca = document.getElementById("ricerca-abilita");

    const categoria = filtroCategoria ? filtroCategoria.value : "tutte";
    const tipo = filtroTipo ? filtroTipo.value : "tutti";
    const testo = inputRicerca ? inputRicerca.value.trim().toLowerCase() : "";

    const filtrati = databaseAbilita.filter(item => {
        const matchCat = (categoria === "tutte") || (item.categoria === categoria);
        const matchTipo = (tipo === "tutti") || (item.tipo === tipo);
        const matchTesto = !testo ||
            item.nome.toLowerCase().includes(testo) ||
            item.tipo.toLowerCase().includes(testo) ||
            item.descrizione.toLowerCase().includes(testo);
        return matchCat && matchTipo && matchTesto;
    });

    let html = "";

    const classiConZone = Object.keys(SEZIONI_CLASSE_CUSTOM).filter(nomeClasse => {
        if (categoria === "razza") return false;
        if (tipo !== "tutti" && tipo !== nomeClasse) return false;
        if (!testo) return true;

        const matchNomeClasse = nomeClasse.toLowerCase().includes(testo);
        const matchAbilita = filtrati.some(a => a.tipo === nomeClasse);
        const matchSezioni = JSON.stringify(SEZIONI_CLASSE_CUSTOM[nomeClasse]).toLowerCase().includes(testo);
        return matchNomeClasse || matchAbilita || matchSezioni;
    });

    classiConZone.sort((a, b) => {
        const idxA = ORDINE_CLASSI.indexOf(a);
        const idxB = ORDINE_CLASSI.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
    });

    for (const nomeClasse of classiConZone) {
        const abilitaClasse = filtrati.filter(a => a.tipo === nomeClasse);
        html += renderBloccoClasseConZone(nomeClasse, SEZIONI_CLASSE_CUSTOM[nomeClasse], abilitaClasse);
    }

    const altriFiltrati = filtrati.filter(a => !classiConZone.includes(a.tipo));

    if (altriFiltrati.length > 0) {
        html += `
            <div style="margin-top: 10px;">
                <h4 style="margin: 0 0 8px 0; color: #ddd;">Altre Abilità e Tratti</h4>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    ${altriFiltrati.map(ab => `
                        <div style="background: #1c1c1c; border: 1px solid #3a3a3a; border-radius: 6px; padding: 10px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                                <b style="color: #ffcc00;">${ab.nome}</b>
                                <span style="font-size: 11px; color: #bbb; background: #2b2b2b; padding: 2px 7px; border-radius: 4px;">
                                    ${ab.tipo} • Liv. ${ab.livello}
                                </span>
                            </div>
                            <p style="margin: 6px 0 0 0; font-size: 12.5px; color: #ddd; line-height: 1.45;">${ab.descrizione}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;
    }

    if (!html) {
        html = `<p style="color: #aaa; font-style: italic;">Nessuna abilità o classe trovata con i filtri selezionati.</p>`;
    }

    container.innerHTML = html;
}

function garantisciModaleAbilitaNelDOM() {
    let modale = document.getElementById("modal-abilita");
    if (modale) return modale;

    modale = document.createElement("div");
    modale.id = "modal-abilita";
    modale.style.cssText = `
        display: none;
        position: fixed;
        top: 5%;
        left: 5%;
        width: 90%;
        height: 90%;
        background: #141414;
        color: #f0f0f0;
        border: 1px solid #555;
        border-radius: 10px;
        padding: 18px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.85);
        z-index: 2000;
        overflow-y: auto;
        text-align: left;
        box-sizing: border-box;
    `;

    modale.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 14px;">
            <h2 style="margin: 0; color: #ffcc00; font-size: 20px;">Abilità, Incantesimi e Progressione</h2>
            <button type="button" id="btn-chiudi-modal-abilita" style="padding: 6px 14px; background: #c0392b; color: #fff; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">Chiudi ✕</button>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
            <select id="filtro-categoria-abilita" style="padding: 7px 10px; background: #222; color: #fff; border: 1px solid #555; border-radius: 5px;">
                <option value="tutte">Tutte le categorie</option>
                <option value="classe">Classe</option>
                <option value="razza">Razza</option>
            </select>

            <select id="filtro-tipo-abilita" style="padding: 7px 10px; background: #222; color: #fff; border: 1px solid #555; border-radius: 5px;">
                <option value="tutti">Tutte le Classi / Razze</option>
            </select>

            <input type="text" id="ricerca-abilita" placeholder="Cerca abilità, incantesimo o regola..." style="flex: 1; min-width: 200px; padding: 7px 10px; background: #222; color: #fff; border: 1px solid #555; border-radius: 5px;">
        </div>

        <div id="lista-abilita"></div>
    `;

    document.body.appendChild(modale);

    document.getElementById("btn-chiudi-modal-abilita")?.addEventListener("click", () => {
        modale.style.display = "none";
    });

    document.getElementById("filtro-categoria-abilita")?.addEventListener("change", () => {
        popolaFiltroAbilita();
        renderAbilita();
    });

    document.getElementById("filtro-tipo-abilita")?.addEventListener("change", () => {
        renderAbilita();
    });

    document.getElementById("ricerca-abilita")?.addEventListener("input", () => {
        renderAbilita();
    });

    return modale;
}

export function apriSchermataAbilita() {
    const modale = garantisciModaleAbilitaNelDOM();
    popolaFiltroAbilita();
    renderAbilita();
    modale.style.display = "block";
}

window.selezionaSezioneClasse = selezionaSezioneClasse;
window.renderAbilita = renderAbilita;
window.popolaFiltroAbilita = popolaFiltroAbilita;
window.apriSchermataAbilita = apriSchermataAbilita;
