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
    // --- ARTEFICE (da tabella progressione 1-20, adattamento 5e) ---
    { nome: "Incantesimi", tipo: "Artefice", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Intelligenza (CD TS = 8 + Comp. + Mod. INT; tiro per colpire = Comp. + Mod. INT). Slot 1° liv.: 2 al Lv.1–2, 3 al Lv.3–4, 4 dal Lv.5 (gli slot di livello superiore seguono la tabella multiclasse/artefice)." },
    { nome: "Recupero Magico", tipo: "Artefice", categoria: "classe", livello: 1, descrizione: "Regola della casa (in 5e base è del Mago): durante un Riposo Breve recuperi slot spesi per una somma di livelli pari a metà del livello da Artefice arrotondata per eccesso (max 5° liv.; 1 volta/Riposo Lungo)." },
    { nome: "Infusione degli Oggetti", tipo: "Artefice", categoria: "classe", livello: 2, descrizione: "A fine Riposo Lungo infondi energia magica in oggetti non magici (0 slot) scegliendo dalla sezione/tabella Infusioni (o dal manuale). Un solo schema per oggetto e non ripetibile nello stesso Riposo Lungo; al Lv.2 conosci 4 schemi e mantieni 2 infusioni attive." },
    { nome: "Specializzazione dell'Artefice", tipo: "Artefice", categoria: "classe", livello: 3, descrizione: "Scegli una specializzazione (Alchimista, Armaiolo, Artigliere, Fabbro di Battaglia) e consulta la relativa scheda per i privilegi ai livelli 3, 5, 9 e 15." },
    { nome: "Aumento Punteggi / Talento", tipo: "Artefice", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 (o due di +1, max 20) oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Privilegio Specializzazione", tipo: "Artefice", categoria: "classe", livello: 5, descrizione: "Ottieni il privilegio di 5° livello della tua specializzazione (vedi scheda sottoclasse); si potenzia ai livelli 9 e 15." },
    { nome: "Competenza Strumenti", tipo: "Artefice", categoria: "classe", livello: 6, descrizione: "Se hai già competenza, raddoppia il bonus di competenza con gli strumenti artigianali o da ladro usati per l'artigianato (altrimenti ottieni competenza)." },
    { nome: "Flash of Genius", tipo: "Artefice", categoria: "classe", livello: 7, descrizione: "In reazione (creatura visibile entro 9 m) aggiungi +Mod. INT (min. +1) a una prova di caratteristica o tiro salvezza (usi = Mod. INT, min. 1, per Riposo Lungo)." },
    { nome: "Maestro delle Infusioni", tipo: "Artefice", categoria: "classe", livello: 10, descrizione: "Porta gli schemi conosciuti a 8 e le infusioni attive a 4; i bonus numerici delle infusioni (es. Arma/Armatura) salgono a +2. Dimezza tempi e costi di creazione per oggetti Comuni e Non Comuni (secondo le regole crafting del tavolo)." },
    { nome: "Oggetto Immagazzinato", tipo: "Artefice", categoria: "classe", livello: 11, descrizione: "A fine Riposo Lungo immagazzini 1 incantesimo di 1°–2° liv. (tempo di lancio 1 azione) in un'arma o focus con cariche = 2 × Mod. INT (min. 2); usa CD/tiro per colpire dell'Artefice." },
    { nome: "Creazione Magica", tipo: "Artefice", categoria: "classe", livello: 14, descrizione: "Porta le infusioni attive a 5 (e aggiungi 1 slot di sintonia se usi la regola dei 3 slot base), potendo replicare oggetti magici fino a Non Comune e ignorando requisiti di classe, razza, incantesimo o livello." },
    { nome: "Anima dell'Artificio", tipo: "Artefice", categoria: "classe", livello: 18, descrizione: "Porta le infusioni attive a 6 e sblocca 1 slot di sintonia aggiuntivo (fino al tetto massimo previsto dalla campagna)." },
    { nome: "Maestro degli Oggetti Magici", tipo: "Artefice", categoria: "classe", livello: 20, descrizione: "Ottieni +1 a tutti i TS per ogni oggetto magico a cui sei sintonizzato (max +6). Reazione: poni fine a un'infusione attiva per scendere a 1 PF invece che a 0 PF." },

    // --- BARBARO (da tabella progressione 1-20, adattamento 5e) ---
    { nome: "Regole Barbaro", tipo: "Barbaro", categoria: "classe", livello: 1, descrizione: "Dado Vita: 1d12 (12 + Mod. COS al Lv.1). Competenze: armature leggere/medie, scudi, armi semplici/da guerra; TS Forza e Costituzione. Bonus Ira: +2 (Lv.1–8), +3 (Lv.9–15), +4 (Lv.16–20)." },
    { nome: "Ira", tipo: "Barbaro", categoria: "classe", livello: 1, descrizione: "Azione Bonus (durata 1 minuto): vantaggio su prove/TS di Forza, bonus danni in mischia (+2 al Lv.1, +3 al Lv.9, +4 al Lv.16), resistenza ai danni contundenti, perforanti e taglienti non magici. Non puoi lanciare incantesimi né concentrarti su di essi. Termina in anticipo se non attacchi/subisci danni dal turno precedente (salvo Ira Persistente). Usi: 2/RL (Lv.1–2), 3/RL (Lv.3–5), 4/RL (Lv.6–11), 5/RL (Lv.12–16), 6/RL (Lv.17–19), illimitate al Lv.20." },
    { nome: "Difesa Senza Armatura", tipo: "Barbaro", categoria: "classe", livello: 1, descrizione: "Finché non indossi armature, la tua CA è 10 + Mod. Destrezza + Mod. Costituzione (puoi usare uno scudo; non si somma ad altre formule di CA base)." },
    { nome: "Attacco Irruento", tipo: "Barbaro", categoria: "classe", livello: 2, descrizione: "Quando effettui il primo attacco in mischia basato su Forza nel tuo turno, puoi ottenere vantaggio ai tiri per colpire in mischia con Forza in quel turno, ma i tiri per colpire contro di te hanno vantaggio fino al tuo prossimo turno." },
    { nome: "Senso del Pericolo", tipo: "Barbaro", categoria: "classe", livello: 2, descrizione: "Ottieni vantaggio ai TS su Destrezza contro effetti visibili (trappole, incantesimi), purché tu non sia accecato, assordato, incapacitato o privo di sensi." },
    { nome: "Cammino Primordiale", tipo: "Barbaro", categoria: "classe", livello: 3, descrizione: "Scegli il tuo Cammino (es. Berserker, Cuore Selvaggio/Totem, Zelota) e consulta la relativa scheda per i privilegi ai livelli 3, 6, 10 e 14." },
    { nome: "Aumento Punteggi / Talento", tipo: "Barbaro", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (max 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Attacco Extra", tipo: "Barbaro", categoria: "classe", livello: 5, descrizione: "Puoi attaccare due volte, anziché una, ogni volta che effettui l'azione di Attacco nel tuo turno." },
    { nome: "Movimento Veloce", tipo: "Barbaro", categoria: "classe", livello: 5, descrizione: "La tua velocità sul terreno aumenta di 3 m (10 ft) finché non indossi un'armatura pesante (resta attivo anche con scudo)." },
    { nome: "Privilegio Cammino (Lv.6)", tipo: "Barbaro", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio del tuo Cammino Primordiale al Lv.6 (vedi scheda sottoclasse); si potenzia ulteriormente ai livelli 10 e 14." },
    { nome: "Istinto Ferale", tipo: "Barbaro", categoria: "classe", livello: 7, descrizione: "Vantaggio all'iniziativa. Se sei sorpreso all'inizio del combattimento, puoi agire nel 1° round solo se la tua prima azione nel turno è entrare in Ira." },
    { nome: "Critico Brutale", tipo: "Barbaro", categoria: "classe", livello: 9, descrizione: "Quando metti a segno un colpo critico con un attacco in mischia con arma, tira 1 dado di danno dell'arma aggiuntivo (2 dadi al Lv.13, 3 dadi al Lv.17)." },
    { nome: "Privilegio Cammino (Lv.10)", tipo: "Barbaro", categoria: "classe", livello: 10, descrizione: "Ottieni il privilegio di 10° livello del tuo Cammino Primordiale (vedi scheda sottoclasse)." },
    { nome: "Furia Implacabile", tipo: "Barbaro", categoria: "classe", livello: 11, descrizione: "Se scendi a 0 PF in Ira senza morire sul colpo, TS su Costituzione CD 10 (CD +5 per uso successivo; si azzera dopo un Riposo Lungo) per restare a 1 PF." },
    { nome: "Privilegio Cammino (Lv.14)", tipo: "Barbaro", categoria: "classe", livello: 14, descrizione: "Ottieni il privilegio di 14° livello del tuo Cammino Primordiale (vedi scheda sottoclasse)." },
    { nome: "Ira Persistente", tipo: "Barbaro", categoria: "classe", livello: 15, descrizione: "L'Ira termina in anticipo solo se perdi i sensi, muori o decidi tu di farla cessare." },
    { nome: "Forza Indomita", tipo: "Barbaro", categoria: "classe", livello: 18, descrizione: "Se il totale di una prova di Forza è inferiore al punteggio di Forza, puoi usare quel punteggio al posto del tiro (verifica limiti di recupero/uso con il DM se usi varianti)." },
    { nome: "Campione Primordiale", tipo: "Barbaro", categoria: "classe", livello: 20, descrizione: "Forza e Costituzione aumentano di +4 (applicato anche al limite massimo, che diventa 24)." },

      // --- BARDO ---
    { nome: "Incantesimi", tipo: "Bardo", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Carisma (CD TS = 8 + Bonus di Competenza + Mod. CAR; tiro per colpire = Bonus di Competenza + Mod. CAR). Progressione slot fino al 9° livello." },
    { nome: "Ispirazione Bardica", tipo: "Bardo", categoria: "classe", livello: 1, descrizione: "Azione Bonus: assegni un dado di Ispirazione Bardica a una creatura entro 18 m (d6 al Lv.1, d8 al Lv.5, d10 al Lv.10, d12 al Lv.15) da aggiungere a una prova, un tiro per colpire o un TS. Usi = Mod. CAR (min. 1) per Riposo Lungo; dal Lv.5 si ricarica anche a Riposo Breve (Fonte di Ispirazione)." },
    { nome: "Jack of All Trades", tipo: "Bardo", categoria: "classe", livello: 2, descrizione: "Puoi aggiungere metà del tuo bonus di competenza (arrotondato per difetto) a qualsiasi prova di caratteristica che non includa già il tuo bonus di competenza." },
    { nome: "Canzone di Riposo", tipo: "Bardo", categoria: "classe", livello: 2, descrizione: "Durante un Riposo Breve, tu e gli alleati che spendono Dadi Vita recuperate PF extra pari a un dado (d6 al Lv.2, d8 al Lv.9, d10 al Lv.13, d12 al Lv.17)." },
    { nome: "Collegio Bardico", tipo: "Bardo", categoria: "classe", livello: 3, descrizione: "Scegli il tuo Collegio Bardico (es. Sapienza, Valore/Spade, Eloquenza), ottenendo privilegi ai livelli 3, 6 e 14." },
    { nome: "Maestria", tipo: "Bardo", categoria: "classe", livello: 3, descrizione: "Raddoppi il bonus di competenza per 2 abilità (o strumenti) competenti al Lv.3, e per altre 2 al Lv.10." },
    { nome: "Aumento Punteggi / Talento", tipo: "Bardo", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Fonte di Ispirazione", tipo: "Bardo", categoria: "classe", livello: 5, descrizione: "Recuperi tutti gli usi esauriti di Ispirazione Bardica al termine di un Riposo Breve o Riposo Lungo." },
    { nome: "Controfascino", tipo: "Bardo", categoria: "classe", livello: 6, descrizione: "1 Azione: per 1 round, tu e gli alleati entro 9 m che possono sentirti avete vantaggio ai TS contro Spaventato e Affascinato." },
    { nome: "Privilegio Collegio", tipo: "Bardo", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio del tuo Collegio Bardico al Lv.6 (si potenzia ulteriormente al Lv.14)." },
    { nome: "Segreti Magici", tipo: "Bardo", categoria: "classe", livello: 10, descrizione: "Apprendi 2 incantesimi di qualsiasi classe (fino al livello massimo lanciabile) al Lv.10, e altri 2 ai livelli 14 e 18; contano come incantesimi da Bardo." },
    { nome: "Ispirazione Superiore", tipo: "Bardo", categoria: "classe", livello: 20, descrizione: "Quando tiri l'iniziativa e non hai più usi di Ispirazione Bardica, recuperi 1 uso." },

      // --- CHIERICO (da tabella progressione 1-20, adattamento 5e) ---
    { nome: "Regole Chierico", tipo: "Chierico", categoria: "classe", livello: 1, descrizione: "Dado Vita: 1d8 (8 + Mod. COS al Lv.1). Competenze: armature leggere/medie, scudi, armi semplici; TS Saggezza e Carisma. Preparazione: Mod. SAG + livello da Chierico incantesimi giornalieri (slot fino al 9° liv., max 1 slot di 6° e 1 di 7° in 5e base)." },
    { nome: "Incantesimi", tipo: "Chierico", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Saggezza (CD TS = 8 + Bonus di Competenza + Mod. SAG; tiro per colpire = Bonus di Competenza + Mod. SAG). Prepari Mod. SAG + livello incantesimi giornalieri; slot fino al 9° livello." },
    { nome: "Dominio Divino", tipo: "Chierico", categoria: "classe", livello: 1, descrizione: "Scegli il tuo Dominio Divino (es. Vita, Luce, Tempesta, Guerra, Pace) e consulta la relativa scheda: ottieni incantesimi di dominio sempre preparati e privilegi ai livelli 1, 6, 8 e 17." },
    { nome: "Canalizzare Divinità", tipo: "Chierico", categoria: "classe", livello: 2, descrizione: "Incagli energia divina (Scacciare Non Morti o effetto del Dominio; vedi scheda sottoclasse). Usi: 1/RB al Lv.2, 2/RB al Lv.6, 3/RB al Lv.18." },
    { nome: "Aumento Punteggi / Talento", tipo: "Chierico", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Distruggere Non Morti", tipo: "Chierico", categoria: "classe", livello: 5, descrizione: "Quando un non morto fallisce il TS contro Scacciare Non Morti ed è di GS ≤ limite, viene distrutto all'istante: GS 1/2 (Lv.5), GS 1 (Lv.8), GS 2 (Lv.11), GS 3 (Lv.14), GS 4 (Lv.17)." },
    { nome: "Privilegio Dominio (Lv.6)", tipo: "Chierico", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio del tuo Dominio Divino al Lv.6 (vedi scheda sottoclasse); si potenzia ulteriormente ai livelli 8 e 17." },
    { nome: "Privilegio Dominio (Lv.8)", tipo: "Chierico", categoria: "classe", livello: 8, descrizione: "Ottieni il privilegio di 8° livello del tuo Dominio Divino (es. Colpo Divino o Incantesimi Potenti; vedi scheda sottoclasse)." },
    { nome: "Intervento Divino", tipo: "Chierico", categoria: "classe", livello: 10, descrizione: "1 Azione: implori la tua divinità per aiuto tirando d100; se il risultato è ≤ livello da Chierico, interviene (1 volta/Riposo Lungo). Dal Lv.20 vedi Intervento Divino Automatico." },
    { nome: "Privilegio Dominio (Lv.17)", tipo: "Chierico", categoria: "classe", livello: 17, descrizione: "Ottieni il privilegio finale (17° livello) del tuo Dominio Divino (vedi scheda sottoclasse)." },
    { nome: "Intervento Divino Automatico", tipo: "Chierico", categoria: "classe", livello: 20, descrizione: "L'Intervento Divino ha successo automatico senza tirare il d100 (1 volta/Riposo Lungo); sostituisce il tiro del privilegio di 10° livello." },

    // --- DRUIDO (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Druido", tipo: "Druido", categoria: "classe", livello: 1, descrizione: "Dado Vita: 1d8 (8 + Mod. COS al Lv.1). Competenze: armature leggere/medie non metalliche, scudi non metallici, armi druidiche; TS Intelligenza e Saggezza. Preparazione: Mod. SAG + livello da Druido incantesimi giornalieri (slot fino al 9° liv., inclusi 2 slot di 6° e 7° liv. ai Lv.19–20 come da tua tabella)." },
    { nome: "Druidico", tipo: "Druido", categoria: "classe", livello: 1, descrizione: "Conosci il linguaggio segreto dei druidi, che ti permette di lasciare messaggi nascosti e leggere quelli lasciati da altri druidi o da chi conosce il Druidico." },
    { nome: "Incantesimi", tipo: "Druido", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Saggezza (CD TS = 8 + Bonus di Competenza + Mod. SAG; tiro per colpire = Bonus di Competenza + Mod. SAG). Prepari Mod. SAG + livello incantesimi giornalieri; slot fino al 9° livello." },
    { nome: "Forma Selvatica", tipo: "Druido", categoria: "classe", livello: 2, descrizione: "2 usi per Riposo Breve o Lungo: ti trasformi in una bestia con cui hai familiarità (durata metà del livello in ore; concentrazione mantenuta). Limiti da tabella: GS 1/2 al Lv.4 (no volo/nuoto), GS 1 al Lv.8 (no volo/nuoto); velocità di nuoto/volo secondo Circolo o regole del tavolo." },
    { nome: "Circolo Druidico", tipo: "Druido", categoria: "classe", livello: 2, descrizione: "Scegli il tuo Circolo Druidico (es. Luna, Terra, Sogni, Stelle) e consulta la relativa scheda: ottieni privilegi ai livelli 2, 6, 10 e 14." },
    { nome: "Aumento Punteggi / Talento", tipo: "Druido", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19). Da tabella al Lv.4: soglia Forma Selvatica GS 1/2." },
    { nome: "Privilegio Circolo (Lv.6)", tipo: "Druido", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio del tuo Circolo Druidico al Lv.6 (vedi scheda sottoclasse); si potenzia ulteriormente ai livelli 10 e 14." },
    { nome: "Soglia Forma Selvatica (Lv.8)", tipo: "Druido", categoria: "classe", livello: 8, descrizione: "Come da tabella progressione: insieme ad ASI/Talento, aggiorni i limiti di Forma Selvatica a GS 1 (senza volo/nuoto, salvo Circolo)." },
    { nome: "Privilegio Circolo (Lv.10)", tipo: "Druido", categoria: "classe", livello: 10, descrizione: "Ottieni il privilegio di 10° livello del tuo Circolo Druidico (vedi scheda sottoclasse)." },
    { nome: "Privilegio Circolo (Lv.14)", tipo: "Druido", categoria: "classe", livello: 14, descrizione: "Ottieni il privilegio di 14° livello del tuo Circolo Druidico (vedi scheda sottoclasse)." },
    { nome: "Corpo Senza Tempo", tipo: "Druido", categoria: "classe", livello: 18, descrizione: "La magia primordiale rallenta l'invecchiamento: per ogni 10 anni trascorsi invecchi solo di 1 anno." },
    { nome: "Lancio in Forma", tipo: "Druido", categoria: "classe", livello: 18, descrizione: "Puoi lanciare molti incantesimi da Druido mentre sei in Forma Selvatica (senza componenti materiali o con costi, secondo la regola impostata per il tuo tavolo)." },
    { nome: "Arcidruido", tipo: "Druido", categoria: "classe", livello: 20, descrizione: "Puoi usare Forma Selvatica un numero illimitato di volte (si combina con Lancio in Forma per mantenere gli incantesimi attivi)." },

    // --- EVOCATORE ---
    { nome: "Soggiogamento", tipo: "Evocatore", categoria: "classe", livello: 1, descrizione: "Quando un nemico non umanoide scende sotto la metà della sua vita massima puoi provare un soggiogamento in cui devi tirare un d20 e se il numero uscito supera il numero di pf attuali della cretura la catturi (puoi catturare creature di livello soggiogamento superiore a quelle che puoi effettivamente evocare ma non puoi usarle fino a quando non sblocchi quel livello di evocazione)" },
    { nome: "Evocazione", tipo: "Evocatore", categoria: "classe", livello: 1, descrizione: "Richiami una creatura da te soggiogata che risponde ai tuoi ordini, quando evocata devi tirare iniziativa per la creatura e un d10 e il risultato saranno i pf dell' evocazione" },
    { nome: "Sottoclasse Evocatore", tipo: "Evocatore", categoria: "classe", livello: 3, descrizione: "Scegli la tua specializzazione di evocazione (es. Bestiale, Planare, Necromantica, Costrutti), portando a 2 le evocazioni massime e ottenendo privilegi ai livelli 3, 6, 10 e 14." },
    { nome: "Aumento Punteggi / Talento", tipo: "Evocatore", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Attacco Coordinato", tipo: "Evocatore", categoria: "classe", livello: 5, descrizione: "Quando tu o attacchi un nemico se la tua evocazione attacca lo stesso bersaglio (vale anche viceversa) ottiene vantaggio nel tiro per colpire" },
    { nome: "Privilegio Sottoclasse", tipo: "Evocatore", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio di 6° livello della tua sottoclasse di Evocatore (si potenzia ulteriormente ai livelli 10 e 14)." },
    { nome: "Trasferimento Vitale", tipo: "Evocatore", categoria: "classe", livello: 7, descrizione: "Puoi ridistribuire PF o assorbire danni tra te e una creatura evocata legata per tenerla in campo o salvarti." },
    { nome: "Ancora Planare", tipo: "Evocatore", categoria: "classe", livello: 13, descrizione: "La prima evocazione che muore dopo riposo lungo si può rievocare senza dover aspettare un altro riposo lungo." },
 
    // --- GUERRIERO (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Guerriero", tipo: "Guerriero", categoria: "classe", livello: 1, descrizione: "Dado Vita: 1d10 (10 + Mod. COS al Lv.1). Competenze: tutte le armature, scudi, armi semplici e da guerra; TS Forza e Costituzione. Vedi colonna Risorsa/Traguardo per scatti di azioni extra e TS." },
    { nome: "Stile di Combattimento", tipo: "Guerriero", categoria: "classe", livello: 1, descrizione: "Scegli 1 stile non ancora posseduto tra: Difesa (+1 CA in armatura), Duellare (+2 danni con arma a una mano e senza altre armi), Combattere con Armi a Due Mani (ritira 1 e 2 sui dadi danni), Tiro con l'Arco (+2 al tiro per colpire a distanza), Combattere con Due Armi (+Mod. caratteristica ai danni dell'attacco in Azione Bonus), Protezione (Reazione con scudo: Svantaggio a un attacco contro alleato entro 1,5 m), Intercettazione (Reazione con scudo/arma: riduce danni ad alleato entro 1,5 m di 1d10 + Competenza), Combattimento alla Cieca (Vista Cieca 3 m), Combattimento Disarmato (senz'armi 1d6/1d8 + FOR e 1d4 a inizio turno in presa), Combattimento con Armi da Lancio (estrazione libera e +2 danni a distanza) o Tecnica Superiore (1 manovra e 1 d6 di superiorità a riposo breve/lungo)." },
    { nome: "Secondo Fiato", tipo: "Guerriero", categoria: "classe", livello: 1, descrizione: "Azione Bonus: recuperi PF pari a 1d10 + livello da Guerriero. Si ripristina sia dopo un Riposo Breve che dopo un Riposo Lungo." },
    { nome: "Azione Impetuosa", tipo: "Guerriero", categoria: "classe", livello: 2, descrizione: "Nel tuo turno puoi effettuare un'azione aggiuntiva oltre alla tua azione normale e all'eventuale azione bonus (non puoi usarla per attivare un'altra Azione Impetuosa). Usi: 1/RB dal Lv.2, 2/RB dal Lv.17." },
    { nome: "Archetipo Marziale", tipo: "Guerriero", categoria: "classe", livello: 3, descrizione: "Scegli il tuo Archetipo Marziale (es. Campione, Maestro di Battaglia, Cavaliere Mistico) e consulta la relativa scheda: ottieni privilegi ai livelli 3, 7, 10, 15 e 18." },
    { nome: "Aumento Punteggi / Talento", tipo: "Guerriero", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (7 ASI totali: livelli 4, 6, 8, 12, 14, 16 e 19)." },
    { nome: "Attacco Extra", tipo: "Guerriero", categoria: "classe", livello: 5, descrizione: "Puoi attaccare più volte quando effettui l'azione di Attacco: 2 attacchi al Lv.5, 3 attacchi al Lv.11 (Attacco Extra 2), 4 attacchi al Lv.20 (Attacco Extra 3). Da non confondere con le azioni extra di Azione Impetuosa (Lv.2 / Lv.17)." },
    { nome: "Privilegio Archetipo (Lv.7)", tipo: "Guerriero", categoria: "classe", livello: 7, descrizione: "Ottieni il privilegio del tuo Archetipo Marziale al Lv.7 (vedi scheda sottoclasse; ulteriori potenziamenti ai livelli 10, 15 e 18)." },
    { nome: "Indomabile", tipo: "Guerriero", categoria: "classe", livello: 9, descrizione: "Puoi ripetere un tiro salvezza fallito, dovendo accettare il nuovo risultato anche se peggiore. Usi: 1/RL al Lv.9, 2/RL al Lv.13, 3/RL al Lv.17." },
    { nome: "Privilegio Archetipo (Lv.10)", tipo: "Guerriero", categoria: "classe", livello: 10, descrizione: "Ottieni il privilegio di 10° livello del tuo Archetipo Marziale (vedi scheda sottoclasse)." },
    { nome: "Privilegio Archetipo (Lv.15)", tipo: "Guerriero", categoria: "classe", livello: 15, descrizione: "Ottieni il privilegio di 15° livello del tuo Archetipo Marziale (vedi scheda sottoclasse)." },
    { nome: "Privilegio Archetipo (Lv.18)", tipo: "Guerriero", categoria: "classe", livello: 18, descrizione: "Ottieni il privilegio finale (18° livello) del tuo Archetipo Marziale (vedi scheda sottoclasse)." },

    // --- LADRO (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Ladro", tipo: "Ladro", categoria: "classe", livello: 1, descrizione: "Dado Vita: 1d8 (8 + Mod. COS al Lv.1). Competenze: armature leggere, armi semplici, balestre a mano, spade corte, spade lunghe, stocchi, strumenti da ladro; TS Destrezza e Intelligenza. Attacco Furtivo: 1d6 → 10d6." },
    { nome: "Maestria", tipo: "Ladro", categoria: "classe", livello: 1, descrizione: "Raddoppi il bonus di competenza per 2 abilità (o strumenti da ladro) in cui hai competenza al Lv.1, e per altre 2 al Lv.6." },
    { nome: "Attacco Furtivo", tipo: "Ladro", categoria: "classe", livello: 1, descrizione: "1 volta per turno infliggi danni extra con un attacco (arma accurata o a distanza) se hai vantaggio o un alleato entro 1,5 m dal bersaglio (e non hai svantaggio al tiro): 1d6 al Lv.1, scalando fino a 10d6 al Lv.19–20." },
    { nome: "Gergo Ladresco", tipo: "Ladro", categoria: "classe", livello: 1, descrizione: "Conosci un miscuglio segreto di dialetto, gergo e codice per nascondere messaggi in conversazioni apparentemente normali." },
    { nome: "Azione Astuta", tipo: "Ladro", categoria: "classe", livello: 2, descrizione: "Azione Bonus: puoi effettuare le azioni di Scattare, Disimpegnarsi o Nascondersi in ogni tuo turno." },
    { nome: "Archetipo Ladresco", tipo: "Ladro", categoria: "classe", livello: 3, descrizione: "Scegli il tuo Archetipo Ladresco (es. Ladro/Furfante, Assassino, Mistificatore Arcano) e consulta la relativa scheda: ottieni privilegi ai livelli 3, 9, 13 e 17." },
    { nome: "Aumento Punteggi / Talento", tipo: "Ladro", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (6 ASI totali: livelli 4, 8, 10, 12, 16 e 19)." },
    { nome: "Schivata Prodigiosa", tipo: "Ladro", categoria: "classe", livello: 5, descrizione: "Reazione: quando un attaccante che puoi vedere ti colpisce, dimezzi i danni subiti da quell'attacco." },
    { nome: "Maestria (Lv.6)", tipo: "Ladro", categoria: "classe", livello: 6, descrizione: "Raddoppi il bonus di competenza per altre 2 abilità (o strumenti da ladro) in cui hai competenza." },
    { nome: "Elusione", tipo: "Ladro", categoria: "classe", livello: 7, descrizione: "Quando subisci un effetto che richiede un TS su Destrezza per dimezzare i danni, non subisci alcun danno se superi il TS e subisci solo la metà se fallisci." },
    { nome: "Privilegio Archetipo (Lv.9)", tipo: "Ladro", categoria: "classe", livello: 9, descrizione: "Ottieni il privilegio del tuo Archetipo Ladresco al Lv.9 (vedi scheda sottoclasse; ulteriori privilegi ai livelli 13 e 17)." },
    { nome: "Talento Affidabile", tipo: "Ladro", categoria: "classe", livello: 11, descrizione: "Per le prove di abilità in cui hai competenza (o altre prove consentite dal tavolo), un tiro di d20 pari a 9 o inferiore viene considerato un 10." },
    { nome: "Privilegio Archetipo (Lv.13)", tipo: "Ladro", categoria: "classe", livello: 13, descrizione: "Ottieni il privilegio di 13° livello del tuo Archetipo Ladresco (vedi scheda sottoclasse)." },
    { nome: "Sensi Ciechi", tipo: "Ladro", categoria: "classe", livello: 14, descrizione: "Se puoi sentire, sei consapevole della posizione di qualsiasi creatura invisibile o nascosta entro 3 m da te." },
    { nome: "Mente Sfuggente", tipo: "Ladro", categoria: "classe", livello: 15, descrizione: "Ottieni competenza nei tiri salvezza su Saggezza." },
    { nome: "Privilegio Archetipo (Lv.17)", tipo: "Ladro", categoria: "classe", livello: 17, descrizione: "Ottieni il privilegio finale (17° livello) del tuo Archetipo Ladresco (vedi scheda sottoclasse)." },
    { nome: "Elusività", tipo: "Ladro", categoria: "classe", livello: 18, descrizione: "Nessun tiro per colpire ha vantaggio contro di te finché non sei incapacitato." },
    { nome: "Colpo di Fortuna", tipo: "Ladro", categoria: "classe", livello: 20, descrizione: "Se manchi un bersaglio con un attacco, puoi trasformare il tiro in un colpo a segno; oppure, se fallisci una prova di caratteristica, puoi trattare il d20 come un 20. Si ripristina dopo un Riposo Breve o Lungo." },

    // --- MAGO (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Mago", tipo: "Mago", categoria: "classe", livello: 1, descrizione: "Dado Vita: 1d6 (6 + Mod. COS al Lv.1). Competenze: pugnali, dardi, fionde, bastoni, balestre leggere; TS Intelligenza e Saggezza. Slot fino al 9° liv. (inclusi 2 slot di 6° e 7° liv. ai Lv.19–20 come da tua tabella)." },
    { nome: "Incantesimi", tipo: "Mago", categoria: "classe", livello: 1, descrizione: "Caratteristica da incantatore: Intelligenza (CD TS = 8 + Bonus di Competenza + Mod. INT; tiro per colpire = Bonus di Competenza + Mod. INT). Prepari Mod. INT + livello da Mago dal Libro degli Incantesimi (anche come rituali se nel libro); trucchetti extra ai livelli superiori." },
    { nome: "Recupero Arcano", tipo: "Mago", categoria: "classe", livello: 1, descrizione: "1 volta per Riposo Lungo, durante un Riposo Breve recuperi slot incantesimo spesi per una somma di livelli fino a metà del livello da Mago (arrotondato per eccesso, max 5° liv.; non si applica agli slot di 6° liv. e superiori)." },
    { nome: "Tradizione Arcana", tipo: "Mago", categoria: "classe", livello: 2, descrizione: "Scegli la tua Scuola di Magia (es. Invocazione, Abiurazione, Divinazione, Illusione, Necromanzia, Trasmutazione) e consulta la relativa scheda: ottieni privilegi ai livelli 2, 6, 10 e 14." },
    { nome: "Aumento Punteggi / Talento", tipo: "Mago", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Privilegio Tradizione Arcana (Lv.6)", tipo: "Mago", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio di 6° livello della tua Tradizione Arcana (vedi scheda sottoclasse; ulteriori privilegi ai livelli 10 e 14)." },
    { nome: "Privilegio Tradizione Arcana (Lv.10)", tipo: "Mago", categoria: "classe", livello: 10, descrizione: "Ottieni il privilegio di 10° livello della tua Tradizione Arcana (vedi scheda sottoclasse)." },
    { nome: "Privilegio Tradizione Arcana (Lv.14)", tipo: "Mago", categoria: "classe", livello: 14, descrizione: "Ottieni il privilegio finale (14° livello) della tua Tradizione Arcana (vedi scheda sottoclasse)." },
    { nome: "Padronanza degli Incantesimi", tipo: "Mago", categoria: "classe", livello: 18, descrizione: "Scegli un incantesimo di 1° livello e uno di 2° livello del Mago che hai preparato: puoi lanciarli al livello base senza spendere slot (puoi comunque lanciarli a livelli superiori spendendo slot; cambi la scelta dopo 8 ore di studio)." },
    { nome: "Firma Magica", tipo: "Mago", categoria: "classe", livello: 20, descrizione: "Scegli due incantesimi di 3° livello del Mago che hai preparato: hai sempre 1 slot extra di 3° livello dedicato a ciascuno, recuperato dopo un Riposo Breve o Lungo." },

     // --- MONACO (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Monaco", tipo: "Monaco", categoria: "classe", livello: 1, descrizione: "Dado Vita: 1d8 (8 + Mod. COS al Lv.1). Competenze: armi semplici, spade corte; TS Forza e Destrezza. Punti Ki pari al livello da Monaco e bonus velocità come da tabella." },
    { nome: "Difesa Senza Armatura", tipo: "Monaco", categoria: "classe", livello: 1, descrizione: "Finché non indossi armature né scudi, la tua CA è pari a 10 + Mod. Destrezza + Mod. Saggezza." },
    { nome: "Arti Marziali", tipo: "Monaco", categoria: "classe", livello: 1, descrizione: "Usa Destrezza al posto di Forza per attacchi/danni con armi da monaco e colpi senz'armi; dado arti marziali: 1d4 (Lv.1), 1d6 (Lv.5), 1d8 (Lv.11), 1d10 (Lv.17). Puoi effettuare un colpo senz'armi con Azione Bonus dopo l'azione di Attacco (salvo diversa regola del tavolo sul modificatore ai danni)." },
    { nome: "Ki", tipo: "Monaco", categoria: "classe", livello: 2, descrizione: "Punti Ki pari al livello da Monaco (vedi tabella; recuperi a Riposo Breve o Lungo; CD TS = 8 + Bonus di Competenza + Mod. SAG) per Raffica di Colpi, Difesa Paziente e Passo del Vento." },
    { nome: "Movimento Senza Armatura", tipo: "Monaco", categoria: "classe", livello: 2, descrizione: "Velocità aumentata senza armature/scudi: +3 m (Lv.2), +4,5 m (Lv.5), +6 m (Lv.9), +7,5 m (Lv.13), +9 m (Lv.17)." },
    { nome: "Tradizione Monastica", tipo: "Monaco", categoria: "classe", livello: 3, descrizione: "Scegli la tua Tradizione Monastica (es. Mano Aperta, Ombra, Misericordia) e consulta la relativa scheda: ottieni privilegi ai livelli 3, 6, 11 e 17." },
    { nome: "Deviare Proiettili", tipo: "Monaco", categoria: "classe", livello: 3, descrizione: "Reazione: riduci di 1d10 + Mod. DES + livello da Monaco i danni di un attacco a distanza con arma; se li azzeri e hai Ki, puoi rinviare il proiettile." },
    { nome: "ASI / Talento", tipo: "Monaco", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Caduta Lenta", tipo: "Monaco", categoria: "classe", livello: 4, descrizione: "Reazione: riduci i danni da caduta di 5 × livello da Monaco." },
    { nome: "Attacco Extra", tipo: "Monaco", categoria: "classe", livello: 5, descrizione: "Puoi attaccare due volte, anziché una, quando effettui l'azione di Attacco nel tuo turno." },
    { nome: "Colpo Stordente", tipo: "Monaco", categoria: "classe", livello: 5, descrizione: "Quando colpisci in mischia, puoi spendere 1 Ki per tentare di stordire il bersaglio (TS su Costituzione; se fallisce è Stordito fino alla fine del tuo prossimo turno). Regola archivio: limitato a 1 volta/turno se così impostato al tavolo." },
    { nome: "Colpi Ki", tipo: "Monaco", categoria: "classe", livello: 6, descrizione: "I tuoi colpi senz'armi contano come magici ai fini di resistenze e immunità ai danni non magici." },
    { nome: "Privilegio Tradizione (Lv.6)", tipo: "Monaco", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio di 6° livello della tua Tradizione Monastica (vedi scheda sottoclasse)." },
    { nome: "Elusione", tipo: "Monaco", categoria: "classe", livello: 7, descrizione: "Quando subisci un effetto che richiede un TS su Destrezza per dimezzare i danni, non subisci alcun danno se superi il TS e subisci solo la metà se fallisci." },
    { nome: "Tranquillità della Mente", tipo: "Monaco", categoria: "classe", livello: 7, descrizione: "A fine Riposo Lungo puoi porre fine a un effetto di Affascinato o Spaventato su di te (l'effetto resta attivo finché non viene rimosso o terminato)." },
    { nome: "Movimento su Superfici", tipo: "Monaco", categoria: "classe", livello: 9, descrizione: "Puoi muoverti lungo pareti verticali e superfici liquide durante il tuo turno senza cadere." },
    { nome: "Purezza del Corpo", tipo: "Monaco", categoria: "classe", livello: 10, descrizione: "Ottieni immunità alle malattie e al veleno." },
    { nome: "Privilegio Tradizione (Lv.11)", tipo: "Monaco", categoria: "classe", livello: 11, descrizione: "Ottieni il privilegio di 11° livello della tua Tradizione Monastica (vedi scheda sottoclasse; dado arti marziali 1d8 da tabella)." },
    { nome: "Lingua del Sole e della Luna", tipo: "Monaco", categoria: "classe", livello: 13, descrizione: "Comprendi tutte le lingue parlate e le creature con una lingua possono capirti." },
    { nome: "Anima Diamante", tipo: "Monaco", categoria: "classe", livello: 14, descrizione: "Competenza in tutti i TS; puoi spendere 1 Ki per ripetere un TS fallito." },
    { nome: "Corpo Senza Tempo", tipo: "Monaco", categoria: "classe", livello: 15, descrizione: "Non hai bisogno di cibo o acqua e non subisci gli effetti fisici dell'invecchiamento (resta fermo il limite di età naturale salvo diversa regola)." },
    { nome: "Privilegio Tradizione (Lv.17)", tipo: "Monaco", categoria: "classe", livello: 17, descrizione: "Ottieni il privilegio finale (17° livello) della tua Tradizione Monastica (vedi scheda sottoclasse; dado arti marziali 1d10 da tabella)." },
    { nome: "Corpo Vuoto", tipo: "Monaco", categoria: "classe", livello: 18, descrizione: "Spendi 4 Ki (Azione) per diventare invisibile e resistente a tutti i danni tranne forza per 1 minuto (termina anticipatamente se lo interrompi o come da regole del tavolo); puoi anche lanciare Proiezione Astrale (8 Ki)." },
    { nome: "Perfetto Sé", tipo: "Monaco", categoria: "classe", livello: 20, descrizione: "Quando tiri l'iniziativa e non hai punti Ki, recuperi 4 punti Ki (adattamento da tabella del tuo archivio)." },

    // --- ORACOLO ---
    { nome: "Singolarità", tipo: "Oracolo", categoria: "classe", livello: 1, descrizione: "Rituale di Contatto (1 ora con frammento di santuario o Oggetto Sacro) + Prova del Patto per ottenere gli Stemmi delle divinità (negli appunti; non occupano slot inventario)." },
    { nome: "Eredità Divina", tipo: "Oracolo", categoria: "classe", livello: 1, descrizione: "1 Azione: ottieni PF Temporanei (1d12 al Lv.1; +Bonus Comp. dal Lv.5; 1d10 + Mod. Sag/Car + Bonus Comp. dal Lv.9), Tecnica Base e 1 attacco arma con Azione Bonus. Resta attiva finché hai almeno 1 PF Temporaneo (inclusi quelli da alleati). Usi: 2 (Lv.1), 3 (Lv.3), 5 (Lv.15), 6 (Lv.18), Illimitati (Lv.20)." },
    { nome: "Oltre Limite", tipo: "Oracolo", categoria: "classe", livello: 1, descrizione: "Azione Bonus mentre Eredità Divina è attiva (dal Lv.11 attivabile insieme): sblocca la versione potenziata della Tecnica Divina al costo di 1d6 PF attuali a inizio turno (2d6 dal Lv.17). Salvaguardia a 1 PF; l'abilità concessa si usa 1 volta per attivazione, mentre immunità, vantaggi o dadi sommativi restano per tutta la durata." },
    { nome: "Passo della Singolarità", tipo: "Oracolo", categoria: "classe", livello: 2, descrizione: "Azione Bonus: teletrasporto + onda d'urto da forza. Portata: 6 m (Lv.2), 12 m (Lv.12), 18 m (Lv.17)." },
    { nome: "Via Divina", tipo: "Oracolo", categoria: "classe", livello: 3, descrizione: "Scegli la tua sottoclasse divina (Via del Vaso Sacro, Via del Tessitore di Echi o Via del Vincolo Blasfemo), ottenendo privilegi ai livelli 3, 6, 10 e 14." },
    { nome: "Espansione dell'Eredità", tipo: "Oracolo", categoria: "classe", livello: 3, descrizione: "Aumenta gli usi massimi di Eredità Divina a 3 e amplia le opzioni/sinergie dei patti nella Singolarità." },
    { nome: "Aumento Punteggi / Talento", tipo: "Oracolo", categoria: "classe", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure ottieni un Talento (si ripete ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Attacco Extra", tipo: "Oracolo", categoria: "classe", livello: 5, descrizione: "Puoi attaccare due volte, anziché una, ogni volta che effettui l'azione di Attacco nel tuo turno." },
    { nome: "Barriera della Singolarità", tipo: "Oracolo", categoria: "classe", livello: 5, descrizione: "Sommi il Bonus di Competenza ai PF Temporanei concessi da Eredità Divina." },
    { nome: "Privilegio Via Divina", tipo: "Oracolo", categoria: "classe", livello: 6, descrizione: "Ottieni il privilegio di 6° livello della tua Via Divina (si potenzia ulteriormente ai livelli 10 e 14)." },
    { nome: "Ricarica della Singolarità", tipo: "Oracolo", categoria: "classe", livello: 7, descrizione: "Recuperi 1 uso di Eredità Divina al termine di un Riposo Breve (sale a 2 usi/RB al Lv.11 con Canale Superiore)." },
    { nome: "Potere Incontenibile", tipo: "Oracolo", categoria: "classe", livello: 9, descrizione: "Porta i PF Temporanei base di Eredità Divina a 1d10 + Mod. Sag/Car + Bonus di Competenza." },
    { nome: "Canale Superiore", tipo: "Oracolo", categoria: "classe", livello: 11, descrizione: "Recuperi 2 usi di Eredità Divina a Riposo Breve e puoi attivare Oltre Limite istantaneamente insieme a Eredità Divina." },
    { nome: "Portata Fendente", tipo: "Oracolo", categoria: "classe", livello: 12, descrizione: "Estende la portata di Passo della Singolarità / tecniche collegate fino a 12 m." },
    { nome: "Culmine Via Divina", tipo: "Oracolo", categoria: "classe", livello: 14, descrizione: "Ottieni il privilegio culminante della tua Via Divina." },
    { nome: "Maestro della Singolarità", tipo: "Oracolo", categoria: "classe", livello: 15, descrizione: "Porta gli usi di Eredità Divina a 5." },
    { nome: "Orizzonte Illimitato", tipo: "Oracolo", categoria: "classe", livello: 17, descrizione: "Estende la portata di Passo della Singolarità fino a 18 m." },
    { nome: "Apoteosi del Dolore", tipo: "Oracolo", categoria: "classe", livello: 17, descrizione: "Il costo in PF attuali a inizio turno per Oltre Limite scala a 1d10, sbloccando il picco della tecnica potenziata." },
    { nome: "Risonanza Eterna", tipo: "Oracolo", categoria: "classe", livello: 18, descrizione: "Porta gli usi di Eredità Divina a 6 e prolunga la risonanza dei benefici divini." },
    { nome: "Incarnazione della Singolarità", tipo: "Oracolo", categoria: "classe", livello: 20, descrizione: "Aumenta Saggezza o Carisma e Costituzione di +4 (fino a 24) e rende gli usi di Eredità Divina illimitati." },

    // --- PALADINO (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Paladino", categoria: "classe", tipo: "Paladino", livello: 1, descrizione: "Dado Vita: 1d10 (10 + Mod. COS al Lv.1). Competenze: tutte le armature, scudi, armi semplici e da guerra; TS Saggezza e Carisma. Slot fino al 5° liv. (3/3/3/3/2 ai Lv.19–20 come da tua tabella)." },
    { nome: "Percezione del Male e del Bene & Imposizione delle Mani", categoria: "classe", tipo: "Paladino", livello: 1, descrizione: "Percezione (1 Azione): rilevi Celestiali, Infernali, Non Morti e luoghi consacrati/sconsacrati entro 18 m (1 + Mod. Carisma usi/Riposo Lungo). Imposizione delle Mani: riserva di 5 × Livello da Paladino PF (5 PF al Lv.1, fino a 100 PF al Lv.20 come da tabella) per curare con 1 Azione o spendere 5 PF per curare 1 malattia o 1 veleno." },
   { nome: "Stile di Combattimento, Incantesimi & Punizione Divina", categoria: "classe", tipo: "Paladino", livello: 2, descrizione: "Scegli 1 Stile di Combattimento tra: Difesa (+1 CA in armatura), Duellare (+2 danni con arma a una mano e senza altre armi), Lotta con Armi Grandi (ritira 1 e 2 sui dadi danni con armi a due mani/versatili a due mani), Protezione (Reazione con scudo: Svantaggio a un attacco contro alleato entro 1,5 m), Intercettazione (Reazione con scudo/arma: riduce danni ad alleato entro 1,5 m di 1d10 + Competenza) o Guerriero Benedetto (2 trucchetti da Chierico su Carisma). Sblocchi gli incantesimi da Paladino (CD = 8 + Comp. + Car; preparati = Mod. Car + metà livello) e Punizione Divina: spendi 1 slot su colpo in mischia per +2d8 danni radiosi (+1d8 per slot sopra il 1°, cap 5d8; +1d8 extra contro Infernali/Non Morti)." },
    { nome: "Salute Divina, Incanalare Divinità & Giuramento Sacro", categoria: "classe", tipo: "Paladino", livello: 3, descrizione: "Immunità alle malattie. Ottieni 1 uso di Incanalare Divinità per Riposo Breve o Lungo (include Recupero Focalizzato: con 1 Azione Bonus recuperi 1 slot di livello ≤ metà Bonus Comp. arrotondato per eccesso) e scegli il tuo Giuramento Sacro (Devozione, Antichi, Vendetta, Conquista o Redenzione)." },
    { nome: "Aumento dei Punteggi di Caratteristica / Talento", categoria: "classe", tipo: "Paladino", livello: 4, descrizione: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento a scelta (anche ai livelli 8, 12, 16 e 19)." },
    { nome: "Attacco Extra & Incantesimi di Giuramento (2° Livello)", categoria: "classe", tipo: "Paladino", livello: 5, descrizione: "Effettui 2 attacchi quando usi l'azione di Attacco. Sblocchi gli slot incantesimo di 2° livello e gli incantesimi di Giuramento di 2° livello sempre preparati." },
    { nome: "Aura di Protezione", categoria: "classe", tipo: "Paladino", livello: 6, descrizione: "Finché sei cosciente, tu e gli alleati entro 3 m (9 m al liv. 18) aggiungete il tuo Modificatore di Carisma (minimo +1) a tutti i Tiri Salvezza." },
    { nome: "Aura del Giuramento Sacro (7° Livello)", categoria: "classe", tipo: "Paladino", livello: 7, descrizione: "Raggio 3 m (9 m al liv. 18). Devozione: immunità ad Affascinato. Antichi: Resistenza ai danni da incantesimi. Vendetta: ti muovi fino a metà velocità dopo un attacco di opportunità senza provocarne. Conquista: i nemici Spaventati nell'aura hanno velocità 0 e subiscono danni psichici pari a metà livello da Paladino a inizio turno. Redenzione: con 1 Reazione subisci al posto di un alleato i danni a lui inflitti." },
    { nome: "Incantesimi di 3° Livello (Punizione Elettrica, Aura di Vitalità, Dissolvi Magie)", categoria: "classe", tipo: "Paladino", livello: 9, descrizione: "Sblocchi gli slot di 3° livello: Punizione Elettrica (Azione Bonus: +3d8 fulmine e blocca le Reazioni), Aura di Vitalità (Azione Bonus, 9 m, Conc. 1 min: curi 2d6 PF con Azione Bonus a turno) e Dissolvi Magie (1 Azione, 36 m: termina incantesimi di 3° liv. o inferiore, prova CD 10 + liv. per superiori)." },
    { nome: "Aura di Coraggio", categoria: "classe", tipo: "Paladino", livello: 10, descrizione: "Finché sei cosciente, tu e tutti gli alleati entro 3 m (9 m al liv. 18) siete immuni alla condizione Spaventato." },
    { nome: "Punizione Divina Migliorata", categoria: "classe", tipo: "Paladino", livello: 11, descrizione: "Tutti i tuoi attacchi con arma da mischia infliggono automaticamente +1d8 danni radiosi extra a ogni colpo a segno, senza spendere slot incantesimo." },
    { nome: "Incantesimi di 4° Livello (Punizione Stordente, Aura di Purificazione)", categoria: "classe", tipo: "Paladino", livello: 13, descrizione: "Sblocchi gli slot di 4° livello: Punizione Stordente (Azione Bonus: +4d6 radiosi e Stordito fino a fine turno successivo su TS Costituzione fallito) e Aura di Purificazione (1 Azione, 9 m, Conc. 10 min: Resistenza al veleno e Vantaggio ai TS contro condizioni debilitanti)." },
    { nome: "Tocco Purificante", categoria: "classe", tipo: "Paladino", livello: 14, descrizione: "Con 1 Azione tocchi te stesso o una creatura consenziente per terminare 1 incantesimo in corso su di essa. Usi: Modificatore di Carisma (minimo 1) per Riposo Lungo." },
    { nome: "Privilegio del Giuramento Sacro (15° Livello)", categoria: "classe", tipo: "Paladino", livello: 15, descrizione: "Devozione: Protezione dal Male e dal Bene permanente. Antichi: 1 volta/Riposo Lungo resti a 1 PF invece di 0 e non invecchi. Vendetta: Reazione per attaccare il bersaglio del Voto di Inimicizia quando attacca. Conquista: infliggi Mod. Carisma danni psichici a chi ti colpisce in mischia. Redenzione: rigeneri 1d6 + metà livello PF a inizio turno se sotto metà PF." },
    { nome: "Incantesimi di 5° Livello (Punizione Distruttiva, Onda Sacra)", categoria: "classe", tipo: "Paladino", livello: 17, descrizione: "Sblocchi gli slot di 5° livello: Punizione Distruttiva (Azione Bonus: +5d10 radiosi/forza + onda entro 9 m che infligge 5d10 danni da forza e butta A Terra su TS Forza fallito) e Onda Sacra (1 Azione, raggio 9 m: 5d10 radiosi ai nemici su TS Costituzione e cura 3d10 PF agli alleati scelti)." },
    { nome: "Espansione delle Aure", categoria: "classe", tipo: "Paladino", livello: 18, descrizione: "Il raggio di Aura di Protezione, Aura di Coraggio e dell'Aura del tuo Giuramento Sacro aumenta da 3 m a 9 m." },
    { nome: "Trasformazione Finale del Giuramento (20° Livello)", categoria: "classe", tipo: "Paladino", livello: 20, descrizione: "Attivabile 1 volta per Riposo Lungo per 1 minuto (riserva Imposizione 100 PF da tabella): Nimbo Sacro (Devozione: luce solare 9 m, 10 danni radiosi/turno ai nemici, Vantaggio TS vs Infernali/Non Morti), Campione Antico (Antichi: +10 PF/turno e incantesimi da 1 Azione lanciabili come Azione Bonus), Angelo Vendicatore (Vendetta: volo 18 m e aura di terrore 9 m), Conquistatore Invincibile (Conquista: Resistenza a tutti i danni, +1 attacco extra, critico 19–20) o Emissario di Redenzione (Redenzione: Resistenza ai danni delle creature e rifletti metà danno radioso)." },
    // --- INCANTESIMI COLLEGATI PALADINO ---
    { nome: "Punizione Tonante [1° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 2, descrizione: "Incantesimo (Azione Bonus, Concentrazione): il prossimo attacco con arma a segno infligge +1d6 danni sonori extra; se il bersaglio fallisce un TS su Forza viene spinto di 3 m e cade A Terra." },
    { nome: "Punizione Infuocata [1° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 2, descrizione: "Incantesimo (Azione Bonus, Concentrazione): il prossimo attacco con arma a segno infligge +1d6 danni da fuoco extra e incendia il bersaglio (1d6 fuoco a inizio turno per 1 minuto finché non spegne le fiamme con 1 Azione)." },
    { nome: "Punizione Maledetta [1° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 2, descrizione: "Incantesimo (Azione Bonus, Concentrazione): il prossimo attacco con arma a segno infligge +1d6 danni necrotici extra e impone Svantaggio al prossimo tiro per colpire del bersaglio." },
    { nome: "Favore Divino [1° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 2, descrizione: "Incantesimo (Azione Bonus, Concentrazione, 1 minuto): i tuoi attacchi con arma infliggono +1d4 danni radiosi extra a ogni colpo a segno." },
    { nome: "Protezione dal Male e dal Bene [1° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 2, descrizione: "Incantesimo (1 Azione, Contatto, Concentrazione, 10 minuti): Aberrazioni, Celestiali, Elementali, Fate, Infernali e Non Morti hanno Svantaggio a colpire il bersaglio e non possono affascinarlo, spaventarlo o possederlo." },
    { nome: "Duello Sfidante [1° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 2, descrizione: "Incantesimo (Azione Bonus, 9 m, Concentrazione, 1 minuto): su TS Saggezza fallito, il bersaglio ha Svantaggio agli attacchi contro creature diverse da te e deve superare un TS su Saggezza per allontanarsi oltre 9 m." },
    { nome: "Punizione Marchiante [2° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 5, descrizione: "Incantesimo (Azione Bonus, Concentrazione, 1 minuto): il prossimo attacco con arma a segno infligge +2d6 danni radiosi extra, illumina il bersaglio entro 1,5 m e gli impedisce di diventare Invisibile." },
    { nome: "Arma Magica [2° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 5, descrizione: "Incantesimo (Azione Bonus, Contatto, Concentrazione, 1 ora): un'arma non magica diventa magica con +1 ai tiri per colpire e ai danni (+2 con slot di 4°–5°)." },
    { nome: "Ristorare Minore & Scudo della Fede [2° Livello]", categoria: "incantesimo", tipo: "Paladino", livello: 5, descrizione: "Incantesimi di 2° livello: Ristorare Minore (1 Azione, contatto: rimuove Accecato, Assordato, Paralizzato o Avvelenato) e Scudo della Fede (Azione Bonus, 18 m, Concentrazione, 10 min: +2 CA)." },

    // --- RANGER (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Ranger", categoria: "classe", tipo: "Ranger", livello: 1, descrizione: "Dado Vita: 1d10 (10 + Mod. COS al Lv.1). Competenze: armature leggere/medie, scudi, armi semplici e da guerra; TS Forza e Destrezza. Incantesimi conosciuti (2 → 11) e slot fino al 5° liv. (4/3/3/3/2 ai Lv.19–20 come da tua tabella)." },
    { nome: "Nemico Prescelto & Esploratore Nato", categoria: "classe", tipo: "Ranger", livello: 1, descrizione: "Scegli un tipo di creatura o bersaglio da tracciare e studiare con Vantaggio alle prove di Sopravvivenza per seguirne le tracce e di Intelligenza per ricordarne informazioni (oppure usa Marchio del Cacciatore / Favore del Predatore). Con Esploratore Nato ottieni benefici di mobilità, orientamento e sopravvivenza nel tuo terreno/esplorazione." },
{ nome: "Stile di Combattimento & Incantesimi da Ranger", categoria: "classe", tipo: "Ranger", livello: 2, descrizione: "Scegli 1 Stile di Combattimento tra: Tiro con l'Arco (+2 al colpire a distanza), Difesa (+1 CA in armatura), Duellare (+2 danni con arma a una mano e senza altre armi), Combattere con Due Armi (+Mod. caratteristica ai danni dell'attacco in Azione Bonus), Combattimento con Armi da Lancio (estrazione libera e +2 danni a distanza), Combattimento alla Cieca (Vista Cieca 3 m), Intercettazione (Reazione con scudo/arma: riduce danni ad alleato entro 1,5 m di 1d10 + Competenza) o Combattente Druidico (2 trucchetti da Druido su Saggezza). Sblocchi gli incantesimi da Ranger (CD = 8 + Comp. + Saggezza; 2 incantesimi conosciuti al 2° liv.)." },
    { nome: "Archetipo da Ranger & Consapevolezza Primeva", categoria: "classe", tipo: "Ranger", livello: 3, descrizione: "Scegli il tuo Archetipo (Cacciatore, Custode delle Bestie o Cacciatore di Mostri/Predatore Fatato) ottenendo il relativo privilegio di 3° livello e capacità di percepire la presenza di tipi di creature chiave nella zona." },
    { nome: "Aumento dei Punteggi di Caratteristica / Talento", categoria: "classe", tipo: "Ranger", livello: 4, descrizione: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento a scelta (anche ai livelli 8, 12, 16 e 19)." },
    { nome: "Attacco Extra & Incantesimi di 2° Livello", categoria: "classe", tipo: "Ranger", livello: 5, descrizione: "Effettui 2 attacchi quando usi l'azione di Attacco. Sblocchi gli slot di 2° livello (es. Passare Senza Tracce +10 Furtività, Ristorare Minore, Silenzio, Crescita Spinosa)." },
    { nome: "Nemico Prescelto & Esploratore Nato Migliorati", categoria: "classe", tipo: "Ranger", livello: 6, descrizione: "Aggiungi un ulteriore tipo di Nemico Prescelto e potenzia le capacità di movimento, occultamento e adattamento ambientale di Esploratore Nato." },
    { nome: "Privilegio dell'Archetipo da Ranger (7° Livello)", categoria: "classe", tipo: "Ranger", livello: 7, descrizione: "Cacciatore: Tattiche Difensive (Fuga dalla Mischia, Difesa Multiattacco o Volontà d'Acciaio). Custode delle Bestie: attacchi del compagno magici + Disimpegnarsi/Aiutare con Azione Bonus. Cacciatore di Mostri: +1d6 ai TS contro effetti/prese del bersaglio." },
    { nome: "Falcata nella Macchia", categoria: "classe", tipo: "Ranger", livello: 8, descrizione: "Muoverti attraverso terreno difficile non magico non ti costa movimento extra e attraversare piante non magiche/spinose non ti danneggia né ti rallenta; Vantaggio ai TS contro piante magiche che intralciano." },
    { nome: "Incantesimi di 3° Livello", categoria: "classe", tipo: "Ranger", livello: 9, descrizione: "Sblocchi gli slot di 3° livello (es. Evocare Animali, Saetta Folgorante, Protezione dall'Energia, Camminare sull'Acqua)." },
    { nome: "Esploratore Nato & Nascondersi nella Natura", categoria: "classe", tipo: "Ranger", livello: 10, descrizione: "Potenzi ulteriormente Esploratore Nato (da tabella) e puoi spendere 1 minuto a mimetizzarti con fango, piante o detriti per ottenere +10 alle prove di Furtività finché rimani fermo e non agisci." },
    { nome: "Privilegio dell'Archetipo da Ranger (11° Livello)", categoria: "classe", tipo: "Ranger", livello: 11, descrizione: "Cacciatore: Multiattacco (Volley o Turbine). Custode delle Bestie: il compagno effettua 2 attacchi quando riceve l'ordine di Attaccare. Cacciatore di Mostri: Reazione per ostacolare teletrasporto o incantesimo del bersaglio." },
    { nome: "Incantesimi di 4° Livello", categoria: "classe", tipo: "Ranger", livello: 13, descrizione: "Sblocchi gli slot di 4° livello (es. Libertà di Movimento, Pelle di Pietra, Evocare Creature del Bosco)." },
    { nome: "Nemico Prescelto Migliorato & Svanire", categoria: "classe", tipo: "Ranger", livello: 14, descrizione: "Aggiungi un terzo tipo di Nemico Prescelto (come da tabella) e puoi usare Nascondersi come Azione Bonus in ogni turno; inoltre non puoi essere tracciato con mezzi non magici se non vuoi." },
    { nome: "Privilegio dell'Archetipo da Ranger (15° Livello)", categoria: "classe", tipo: "Ranger", livello: 15, descrizione: "Cacciatore: Difesa Superiore (Schivata Prodigiosa, Elusione o Schivata Eccellente). Custode delle Bestie: estendi gli incantesimi con gittata 'Te' al compagno entro 9 m. Cacciatore di Mostri: Vantaggio ai TS contro effetti di movimento forzato o trasformazione." },
    { nome: "Incantesimi di 5° Livello", categoria: "classe", tipo: "Ranger", livello: 17, descrizione: "Sblocchi gli slot di 5° livello (es. Volley/Grandine di Frecce, Risveglio, Scrutare)." },
    { nome: "Sensi Selvaggi", categoria: "classe", tipo: "Ranger", livello: 18, descrizione: "Non subisci Svantaggio agli attacchi contro creature invisibili che riesci a percepire e sei consapevole della posizione di creature invisibili entro 9 m (se non sono nascoste)." },
    { nome: "Sterminatore di Nemici", categoria: "classe", tipo: "Ranger", livello: 20, descrizione: "1 volta per turno puoi aggiungere il tuo Modificatore di Saggezza al tiro per colpire o ai danni di un attacco contro un Nemico Prescelto (regola del tuo archivio)." },
    // --- INCANTESIMI COLLEGATI RANGER ---
    { nome: "Marchio del Cacciatore [1° Livello]", categoria: "incantesimo", tipo: "Ranger", livello: 2, descrizione: "Incantesimo (Azione Bonus, 27 m, Concentrazione, 1 ora): marchi 1 creatura infliggendo +1d6 danni extra con i tuoi attacchi d'arma e ottenendo Vantaggio a Percezione e Sopravvivenza per trovarla; se scende a 0 PF puoi riassegnarlo con un'Azione Bonus." },
    { nome: "Assorbire Elementi & Colpo Zephiro [1° Livello]", categoria: "incantesimo", tipo: "Ranger", livello: 2, descrizione: "Incantesimi di 1° livello: Assorbire Elementi (Reazione quando subisci danno da acido, freddo, fuoco, fulmine o tuono: Resistenza al danno + 1d6 extra del tipo al prossimo colpo in mischia) e Colpo Zephiro (Azione Bonus, Concentrazione, 1 min: niente Attacchi di Opportunità + Vantaggio e +1d8 forza al prossimo attacco d'arma)." },

    // --- STREGONE (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Stregone", categoria: "classe", tipo: "Stregone", livello: 1, descrizione: "Dado Vita: 1d6 (6 + Mod. COS al Lv.1). Competenze: pugnali, dardi, fionde, bastoni, balestre leggere; TS Costituzione e Carisma. Punti Stregoneria (PS) pari al livello e slot fino al 9° liv. (inclusi 2 slot di 6° e 7° liv. ai Lv.19–20 come da tua tabella)." },
    { nome: "Incantesimi & Origine Stregonesca", categoria: "classe", tipo: "Stregone", livello: 1, descrizione: "Lanci incantesimi basati su Carisma (CD = 8 + Comp. + Mod. Car; 4 trucchetti e 2 incantesimi conosciuti al 1° liv., con sostituzione di 1 incantesimo a ogni passaggio di livello) e scegli la tua Origine Stregonesca (es. Stirpe Draconica, Magia Selvaggia, Anima Divina o Mente Aberrante)." },
    { nome: "Fonte di Magia (Punti Stregoneria)", categoria: "classe", tipo: "Stregone", livello: 2, descrizione: "Serbatoio di Punti Stregoneria (PS) pari al tuo livello da Stregone, recuperato con Riposo Lungo. Con Azione Bonus puoi fare due scambi: Slot → PS (ottieni PS = livello dello slot bruciato, es. 3° = +3 PS) oppure PS → Slot (crei uno slot spendendo 2/3/5/6/7 PS per il 1°/2°/3°/4°/5° liv.; conviene solo per emergenza, non per fare scorta)." },
    { nome: "Metamagia (2 Opzioni)", categoria: "classe", tipo: "Stregone", livello: 3, descrizione: "Modificatori attivi mentre lanci un incantesimo, pagati in PS: Rapido (2 PS: trasforma un'Azione in Azione Bonus), Gemello (costo = liv. inc. o 1 PS per trucchetto: colpisce un 2° bersaglio singolo), Potenziato (1 PS: ritiri fino a Mod. Car dadi danno), Silenzioso (1 PS: niente componenti vocali/somatiche), Esteso (1 PS: allunga la durata) o Distante (1 PS: raddoppia la gittata)." },
    { nome: "Aumento dei Punteggi di Caratteristica / Talento", categoria: "classe", tipo: "Stregone", livello: 4, descrizione: "Aumenta una caratteristica di +2 o due di +1 (fino a 20), oppure prendi 1 Talento (si ripete ai livelli 8, 12, 16 e 19)." },
    { nome: "Privilegio dell'Origine Stregonesca (6° Livello)", categoria: "classe", tipo: "Stregone", livello: 6, descrizione: "Potenziamento della sottoclasse: Stirpe Draconica (+Mod. Car ai danni del tuo elemento; 1 PS per Resistenza); Magia Selvaggia (Bendare la Fortuna: Reazione, 2 PS, ±1d4 entro 18 m); Anima Divina (Guarigione Potenziata, 1 PS); Mente Aberrante (lancio psichico senza componenti pagando PS)." },
    { nome: "Metamagia (3ª Opzione)", categoria: "classe", tipo: "Stregone", livello: 10, descrizione: "Sblocchi una 3ª opzione di Metamagia (aumentando la flessibilità in combattimento, non i PS massimi) e porti i trucchetti conosciuti a 6." },
    { nome: "Privilegio dell'Origine Stregonesca (14° Livello)", categoria: "classe", tipo: "Stregone", livello: 14, descrizione: "Stirpe Draconica (ali di drago per volare, 1 PS come da regola del tuo archivio); Magia Selvaggia (Caos Controllato: tira 2 volte sulla Tabella Magia Selvaggia e scegli); Anima Divina / Mente Aberrante (volo angelico o Rivelazione in Forma, 1 PS)." },
    { nome: "Metamagia (4ª Opzione)", categoria: "classe", tipo: "Stregone", livello: 17, descrizione: "Sblocchi la 4ª e ultima opzione di Metamagia e accedi agli slot incantesimo di 9° livello." },
    { nome: "Privilegio dell'Origine Stregonesca (18° Livello)", categoria: "classe", tipo: "Stregone", livello: 18, descrizione: "Stirpe Draconica (Presenza Draconica: 5 PS, aura 18 m Affascinato/Spaventato); Magia Selvaggia (Bombardamento Magico: ritira un dado danno 1/turno); Anima Divina / Mente Aberrante (rigenerazione o capacità d'apice dell'origine)." },
    { nome: "Recupero Stregonesco", categoria: "classe", tipo: "Stregone", livello: 20, descrizione: "Con 1 Azione recuperi 4 PS spesi (1 volta per Riposo Lungo, adattamento da tabella del tuo archivio): utile per una raffica extra di Metamagia o uno slot d'emergenza." },
    // --- INCANTESIMI / TRUCCHETTI COLLEGATI STREGONE ---
    { nome: "Trucchetti da Stregone (0 Slot)", categoria: "incantesimo", tipo: "Stregone", livello: 1, descrizione: "Incantesimi a volontà basati su Carisma che non consumano slot e scalano con il livello totale del PG (4 al 1° liv., 5 al 4° liv., 6 al 10° liv.): es. Dardo di Fuoco, Raggio di Gelo, Stretta Folgorante, Prestidigitazione, Mani Magiche o Luci Danzanti." },

    // --- WARLOCK (allineato alla tua tabella progressione 1-20) ---
    { nome: "Regole Warlock", categoria: "classe", tipo: "Warlock", livello: 1, descrizione: "Dado Vita: 1d8 (8 + Mod. COS al Lv.1). Competenze: armature leggere, armi semplici; TS Saggezza e Carisma. Magia del Patto: slot tutti dello stesso livello recuperati con Riposo Breve (fino a 4 slot di 5° liv. e 8 Suppliche Occulte al Lv.20 come da tua tabella)." },
    { nome: "Patronato Ultraterreno & Magia del Patto", categoria: "classe", tipo: "Warlock", livello: 1, descrizione: "Scegli il tuo Patrono (es. L'Immondo, L'Arcifata, Grande Antico, Genio o Predatore Fatato) e lanci su Carisma (CD = 8 + Comp. + Car). Gli slot del Patto sono tutti del livello massimo indicato in tabella e si recuperano con un Riposo Breve." },
    { nome: "Suppliche Occulte", categoria: "classe", tipo: "Warlock", livello: 2, descrizione: "Ottieni 2 Suppliche Occulte al Lv.2 (ulteriori scatti in tabella: 3 al Lv.5, 4 al Lv.7, 5 al Lv.9, 6 al Lv.12, 7 al Lv.15, 8 al Lv.18), modificabili a ogni avanzamento di livello: potenziano Deflagrazione Occulta, concedono visione magica/scura o incantesimi a volontà/rituali." },
    { nome: "Dono del Patto (Lama, Catena o Tomo)", categoria: "classe", tipo: "Warlock", livello: 3, descrizione: "Ottieni un dono del tuo Patrono: Patto della Lama (arma magica evocabile/bandibile), Patto della Catena (famiglio speciale potenziato) o Patto del Tomo (3 trucchetti di qualsiasi classe + rituali)." },
    { nome: "Aumento dei Punteggi di Caratteristica / Talento", categoria: "classe", tipo: "Warlock", livello: 4, descrizione: "+2 a una caratteristica, +1 a due caratteristiche differenti, oppure 1 Talento a scelta (anche ai livelli 8, 12, 16 e 19)." },
    { nome: "Privilegio del Patronato Ultraterreno (6° Livello)", categoria: "classe", tipo: "Warlock", livello: 6, descrizione: "L'Immondo: Fortuna degli Inferi (1/RB, +1d10 a prova o TS). L'Arcifata: Fuga Nebbiosa (1/RB, Reazione per invisibilità e teletrasporto fino a 18 m). Per Grande Antico, Genio o Predatore Fatato consulta la scheda sottoclasse." },
    { nome: "Privilegio del Patronato Ultraterreno (10° Livello)", categoria: "classe", tipo: "Warlock", livello: 10, descrizione: "L'Immondo: Resistenza a 1 tipo di danno scelto a ogni riposo. L'Arcifata: Difesa Mentale (immune ad Affascinato + danni psichici a chi tenta di affascinarti). Per Grande Antico, Genio o Predatore Fatato consulta la scheda sottoclasse." },
    { nome: "Arcanum Mistico (6°–9° Livello)", categoria: "classe", tipo: "Warlock", livello: 11, descrizione: "Ottieni 1 incantesimo di 6° livello lanciabile 1 volta/Riposo Lungo senza usare slot; acquisisci lo stesso meccanismo per il 7° liv. al 13°, l'8° liv. al 15° e il 9° liv. al 17° (vedi tabella progressione)." },
    { nome: "Privilegio del Patronato Ultraterreno (14° Livello)", categoria: "classe", tipo: "Warlock", livello: 14, descrizione: "L'Immondo: Scagliare all'Inferno (1/RL, bandisce temporaneamente il bersaglio al colpo, 10d10 psichici). L'Arcifata: Delirio (1/RL, Affascinato o Spaventato fino a 1 min entro 18 m). Per Grande Antico, Genio o Predatore Fatato consulta la scheda sottoclasse." },
    { nome: "Padronanza Magica", categoria: "classe", tipo: "Warlock", livello: 20, descrizione: "Puoi impiegare 1 minuto a pregare il tuo Patrono per recuperare tutti gli slot incantesimo della Magia del Patto spesi (1 volta per Riposo Lungo, come da tabella)." },
    // --- INCANTESIMI / TRUCCHETTI COLLEGATI WARLOCK ---
    { nome: "Deflagrazione Occulta", categoria: "incantesimo", tipo: "Warlock", livello: 1, descrizione: "Trucchetto firma (0° liv., gittata 36 m, 1 Azione): tiro per colpire a distanza con incantesimo; infligge 1d10 danni da forza (più raggi ai liv. 5/11/17). Potenziabile con Suppliche Occulte (es. Deflagrazione Agonizzante +Mod. Carisma o Deflagrazione Respingente)." },
    { nome: "Trucchetti da Warlock [0 Livello]", categoria: "incantesimo", tipo: "Warlock", livello: 1, descrizione: "Altri trucchetti a volontà basati su Carisma che non consumano slot (es. Prestigio, Tocco Gelido o Mani Magiche)." },

    // ==========================================
    // UMANO & VARIANTE
    // ==========================================
    { nome: "Aumenti di Caratteristica (+1 Tutte — Umano)", categoria: "razza", tipo: "Umano", livello: 1, descrizione: "Tutti i tuoi punteggi di caratteristica aumentano di 1." },
    { nome: "Taglia, Velocità e Linguaggi (Umano)", categoria: "razza", tipo: "Umano", livello: 1, descrizione: "Taglia Media, velocità base 9 m; parli Comune e 1 linguaggio extra a scelta." },
    { nome: "Umano Variante — Aumenti di Caratteristica (+1 ×2)", categoria: "razza", tipo: "Umano", livello: 1, descrizione: "Due punteggi di caratteristica a tua scelta aumentano di 1." },
    { nome: "Umano Variante — Talento Bonus", categoria: "razza", tipo: "Umano", livello: 1, descrizione: "Ottieni 1 Talento a tua scelta al 1° livello." },
    { nome: "Umano Variante — Abilità Bonus", categoria: "razza", tipo: "Umano", livello: 1, descrizione: "Ottieni competenza in 1 abilità a tua scelta." },
    { nome: "Umano Variante — Linguaggio Extra", categoria: "razza", tipo: "Umano", livello: 1, descrizione: "Parli Comune e 1 linguaggio aggiuntivo a tua scelta." },

    // ==========================================
    // ELFO (BASE, ALTO, DEI BOSCHI, SCURO)
    // ==========================================
    { nome: "Scurovisione (18 m — Elfo)", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Vedi nell'oscurità fioca entro 18 m come se fosse luce viva e nell'oscurità come se fosse luce fioca." },
    { nome: "Sensi Acuti (Elfo)", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Ottieni competenza nell'abilità Percezione." },
    { nome: "Ascendenza Fatata (Elfo)", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Hai Vantaggio ai tiri salvezza contro l'essere Affascinato e la magia non può addormentarti." },
    { nome: "Trance (Elfo)", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Non hai bisogno di dormire: mediti profondamente per 4 ore al giorno ottenendo gli stessi benefici di 8 ore di sonno di un Riposo Lungo." },
    { nome: "Taglia, Velocità e Linguaggi (Elfo)", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Taglia Media, velocità base 9 m; parli Comune ed Elfico." },
    { nome: "Elfo Alto — Trucchetto da Mago", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Conosci 1 trucchetto a tua scelta dalla lista del Mago (Intelligenza come caratteristica da incantatore)." },
    { nome: "Elfo Alto — Competenza in Armi & Linguaggio Extra", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Competenza con spada lunga, spada corta, arco lungo e arco corto, più 1 linguaggio aggiuntivo a scelta." },
    { nome: "Elfo dei Boschi — Piede Veloce (10,5 m)", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "La tua velocità base sul terreno aumenta a 10,5 m." },
    { nome: "Elfo dei Boschi — Maschera della Natura", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Puoi tentare di Nasconderti anche quando sei solo leggermente oscurato da fogliame, pioggia battente, neve, nebbia o altri fenomeni naturali." },
    { nome: "Elfo dei Boschi — Competenza in Armi", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Competenza con spada lunga, spada corta, arco lungo e arco corto." },
    { nome: "Elfo Scuro — Scurovisione Superiore (36 m)", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "La tua Scurovisione ha una gittata di 36 m." },
    { nome: "Elfo Scuro — Sensibilità alla Luce Solare", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Svantaggio ai tiri per colpire e alle prove di Percezione basate sulla vista quando tu, il bersaglio o ciò che osservi è alla luce solare diretta." },
    { nome: "Elfo Scuro — Magia dei Drow", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Conosci Luci Danzanti a volontà; al 3° livello lanci Luminescenza 1 volta/Riposo Lungo; al 5° livello lanci Oscurità 1 volta/Riposo Lungo (Carisma)." },
    { nome: "Elfo Scuro — Competenza in Armi", categoria: "razza", tipo: "Elfo", livello: 1, descrizione: "Competenza con stocco, spada corta e balestra a mano." },

    // ==========================================
    // NANO (BASE, DELLE COLLINE, DELLE MONTAGNE)
    // ==========================================
    { nome: "Scurovisione (18 m — Nano)", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "Vedi nell'oscurità fioca entro 18 m come se fosse luce viva e nell'oscurità come in luce fioca." },
    { nome: "Resilienza Nanica", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "Vantaggio ai tiri salvezza contro il veleno e Resistenza ai danni da veleno." },
    { nome: "Competenza in Armi Naniche", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "Competenza con ascia da battaglia, accetta, martello leggero e martello da guerra." },
    { nome: "Competenza in Strumenti da Artigiano (Nano)", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "Competenza con 1 strumento da artigiano a scelta tra strumenti da fabbro, da birraio o da muratore." },
    { nome: "Conoscenza della Pietra", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "Quando effettui una prova di Intelligenza (Storia) legata all'origine di un lavoro in pietra, aggiungi il doppio del Bonus di Competenza." },
    { nome: "Velocità e Resistenza alle Armature Pesanti (Nano)", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "Velocità base 7,5 m, non ridotta dall'indossare armature pesanti; parli Comune e Nanico." },
    { nome: "Nano delle Colline — Tenacia Nanica", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "I tuoi punti ferita massimi aumentano di 1 e aumentano di 1 ogni volta che acquisisci un livello." },
    { nome: "Nano delle Montagne — Addestramento nelle Armature", categoria: "razza", tipo: "Nano", livello: 1, descrizione: "Ottieni competenza nelle armature leggere e medie." },

    // ==========================================
    // HALFLING (BASE, PIEDELESTO, CUORFORTE)
    // ==========================================
    { nome: "Fortunato (Halfling)", categoria: "razza", tipo: "Halfling", livello: 1, descrizione: "Quando ottieni 1 su un d20 per un tiro per colpire, prova di caratteristica o tiro salvezza, puoi ritirare il dado e devi usare il nuovo risultato." },
    { nome: "Coraggioso (Halfling)", categoria: "razza", tipo: "Halfling", livello: 1, descrizione: "Vantaggio ai tiri salvezza contro l'essere Spaventato." },
    { nome: "Agilità Halfling", categoria: "razza", tipo: "Halfling", livello: 1, descrizione: "Puoi attraversare lo spazio di qualsiasi creatura di taglia superiore alla tua." },
    { nome: "Taglia, Velocità e Linguaggi (Halfling)", categoria: "razza", tipo: "Halfling", livello: 1, descrizione: "Taglia Piccola, velocità base 7,5 m; parli Comune e Halfling." },
    { nome: "Halfling Piedelesto — Naturalmente Furtivo", categoria: "razza", tipo: "Halfling", livello: 1, descrizione: "Puoi tentare di Nasconderti anche quando sei oscurato soltanto da una creatura almeno di una taglia superiore alla tua." },
    { nome: "Halfling Cuorforte — Resilienza dei Cuorforte", categoria: "razza", tipo: "Halfling", livello: 1, descrizione: "Vantaggio ai tiri salvezza contro il veleno e Resistenza ai danni da veleno." },

    // ==========================================
    // GNOMO (BASE, DELLE FORESTE, DELLE ROCCE)
    // ==========================================
    { nome: "Scurovisione (18 m — Gnomo)", categoria: "razza", tipo: "Gnomo", livello: 1, descrizione: "Vedi nell'oscurità fioca entro 18 m come se fosse luce viva e nell'oscurità come in luce fioca." },
    { nome: "Astuzia Gnomica", categoria: "razza", tipo: "Gnomo", livello: 1, descrizione: "Vantaggio a tutti i tiri salvezza su Intelligenza, Saggezza e Carisma contro la magia." },
    { nome: "Taglia, Velocità e Linguaggi (Gnomo)", categoria: "razza", tipo: "Gnomo", livello: 1, descrizione: "Taglia Piccola, velocità base 7,5 m; parli Comune e Gnomesco." },
    { nome: "Gnomo delle Foreste — Illusione Minore", categoria: "razza", tipo: "Gnomo", livello: 1, descrizione: "Conosci il trucchetto Illusione Minore (Intelligenza come caratteristica da incantatore)." },
    { nome: "Gnomo delle Foreste — Parlare con le Piccole Bestie", categoria: "razza", tipo: "Gnomo", livello: 1, descrizione: "Tramite suoni e gesti puoi comunicare idee semplici con Bestie di taglia Piccola o inferiore." },
    { nome: "Gnomo delle Rocce — Sapienza dell'Artigiano", categoria: "razza", tipo: "Gnomo", livello: 1, descrizione: "Nelle prove di Intelligenza (Storia) relative a oggetti magici, congegni tecnologici o meccanismi aggiungi il doppio del Bonus di Competenza." },
    { nome: "Gnomo delle Rocce — Strumenti da Inventore", categoria: "razza", tipo: "Gnomo", livello: 1, descrizione: "Competenza con gli strumenti da artigiano (inventore); puoi costruire piccoli marchingegni meccanici con 1 ora e 10 mo di materiali." },

    // ==========================================
    // MEZZELFO
    // ==========================================
    { nome: "Scurovisione (18 m — Mezzelfo)", categoria: "razza", tipo: "Mezzelfo", livello: 1, descrizione: "Vedi nell'oscurità fioca entro 18 m come se fosse luce viva e nell'oscurità come in luce fioca." },
    { nome: "Ascendenza Fatata (Mezzelfo)", categoria: "razza", tipo: "Mezzelfo", livello: 1, descrizione: "Vantaggio ai TS contro Affascinato e la magia non può addormentarti." },
    { nome: "Versatilità delle Abilità (Mezzelfo)", categoria: "razza", tipo: "Mezzelfo", livello: 1, descrizione: "Ottieni competenza in 2 abilità a tua scelta." },
    { nome: "Taglia, Velocità e Linguaggi (Mezzelfo)", categoria: "razza", tipo: "Mezzelfo", livello: 1, descrizione: "Taglia Media, velocità base 9 m; parli Comune, Elfico e 1 linguaggio extra a scelta." },

    // ==========================================
    // MEZZORCO
    // ==========================================
    { nome: "Scurovisione (18 m — Mezzorco)", categoria: "razza", tipo: "Mezzorco", livello: 1, descrizione: "Vedi nell'oscurità fioca entro 18 m come se fosse luce viva e nell'oscurità come in luce fioca." },
    { nome: "Minaccioso (Mezzorco)", categoria: "razza", tipo: "Mezzorco", livello: 1, descrizione: "Ottieni competenza nell'abilità Intimidire." },
    { nome: "Tenacia Implacabile (Mezzorco)", categoria: "razza", tipo: "Mezzorco", livello: 1, descrizione: "1 volta per Riposo Lungo, quando scendi a 0 PF ma non vieni ucciso sul colpo, scendi invece a 1 PF." },
    { nome: "Attacchi Selvaggi (Mezzorco)", categoria: "razza", tipo: "Mezzorco", livello: 1, descrizione: "Quando metti a segno un colpo critico con un attacco con arma da mischia, puoi tirare uno dei dadi di danno dell'arma una volta in più e aggiungerlo al danno extra del critico." },
    { nome: "Taglia, Velocità e Linguaggi (Mezzorco)", categoria: "razza", tipo: "Mezzorco", livello: 1, descrizione: "Taglia Media, velocità base 9 m; parli Comune e Orchesco." },

    // ==========================================
    // TIEFLING (TUTTE LE VARIANTI DELLA FOTO)
    // ==========================================
    { nome: "Scurovisione (18 m — Tiefling)", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Vedi nell'oscurità fioca entro 18 m come se fosse luce viva e nell'oscurità come in luce fioca." },
    { nome: "Resistenza Infernale (Fuoco — Tiefling)", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Ottieni Resistenza ai danni da fuoco." },
    { nome: "Taglia, Velocità e Linguaggi (Tiefling)", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Taglia Media, velocità base 9 m; parli Comune e Infernale." },
    { nome: "Tiefling Standard (Asmodeus)", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Taumaturgia a volontà. 3° liv.: Raggio Rovente (2° liv., 1/Riposo Lungo). 5° liv.: Oscurità (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },
    { nome: "Tiefling Variante — Baalzebul", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Taumaturgia a volontà. 3° liv.: Inganno (1/Riposo Lungo). 5° liv.: Costrizione (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },
    { nome: "Tiefling Variante — Dispater", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Taumaturgia a volontà. 3° liv.: Camuffare Se Stessi (1/Riposo Lungo). 5° liv.: Individuazione dei Pensieri (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },
    { nome: "Tiefling Variante — Fierna", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Amicizia a volontà. 3° liv.: Charme su Persone (1/Riposo Lungo). 5° liv.: Suggestione (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },
    { nome: "Tiefling Variante — Glasya", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Illusione Minore a volontà. 3° liv.: Camuffare Se Stessi (1/Riposo Lungo). 5° liv.: Passare Senza Tracce (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },
    { nome: "Tiefling Variante — Levistus", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Raggio di Gelo a volontà. 3° liv.: Armatura di Agathys (2° liv., 1/Riposo Lungo). 5° liv.: Oscurità (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },
    { nome: "Tiefling Variante — Mammon", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Mani Magiche a volontà. 3° liv.: Servo Inosservato (1/Riposo Lungo). 5° liv.: Scudo (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },
    { nome: "Tiefling Variante — Mephistopheles", categoria: "razza", tipo: "Tiefling", livello: 1, descrizione: "Trucchetto: Fiamma Sacra a volontà. 3° liv.: Mani Brucianti (2° liv., 1/Riposo Lungo). 5° liv.: Sfera Infuocata (1/Riposo Lungo). Caratteristica da incantatore: Carisma." },

    // ==========================================
    // DRAGONIDE (TUTTE LE VARIANTI DELLA FOTO)
    // ==========================================
    { nome: "Arma a Soffio & Resistenza Draconica (Dragonide)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Con 1 Azione emetti un soffio (cono o linea; TS su Costituzione o Destrezza; 1/Riposo Breve o Lungo) e ottieni Resistenza al tipo di danno della tua variante draconica (Livelli 1–5: 2d6, Livelli 6–10: 3d6, Livelli 11–15: 4d6, Livelli 16+: 5d6). Taglia Media, velocità base 9 m; parli Comune e Draconico." },
    { nome: "Dragonide Nero (Acido)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: linea 1,5×9 m (TS Destrezza, danni da acido). Resistenza al danno: Acido." },
    { nome: "Dragonide Blu (Fulmine)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: linea 1,5×9 m (TS Destrezza, danni da fulmine). Resistenza al danno: Fulmine." },
    { nome: "Dragonide Ottone (Fuoco)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: linea 1,5×9 m (TS Destrezza, danni da fuoco). Resistenza al danno: Fuoco." },
    { nome: "Dragonide Bronzo (Fulmine)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: linea 1,5×9 m (TS Destrezza, danni da fulmine). Resistenza al danno: Fulmine." },
    { nome: "Dragonide Rame (Acido)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: linea 1,5×9 m (TS Destrezza, danni da acido). Resistenza al danno: Acido." },
    { nome: "Dragonide Oro (Fuoco)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: cono 4,5 m (TS Costituzione, danni da fuoco). Resistenza al danno: Fuoco." },
    { nome: "Dragonide Verde (Veleno)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: cono 4,5 m (TS Costituzione, danni da veleno). Resistenza al danno: Veleno." },
    { nome: "Dragonide Rosso (Fuoco)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: cono 4,5 m (TS Costituzione, danni da fuoco). Resistenza al danno: Fuoco." },
    { nome: "Dragonide Argento (Freddo)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: cono 4,5 m (TS Costituzione, danni da freddo). Resistenza al danno: Freddo." },
    { nome: "Dragonide Bianco (Freddo)", categoria: "razza", tipo: "Dragonide", livello: 1, descrizione: "Arma a Soffio: cono 4,5 m (TS Costituzione, danni da freddo). Resistenza al danno: Freddo." },

    // ==========================================
    // ORCO
    // ==========================================
    { nome: "Scurovisione (18 m — Orco)", categoria: "razza", tipo: "Orco", livello: 1, descrizione: "Vedi nell'oscurità fioca entro 18 m come se fosse luce viva e nell'oscurità come in luce fioca." },
    { nome: "Aggressivo (Orco)", categoria: "razza", tipo: "Orco", livello: 1, descrizione: "Come Azione Bonus puoi muoverti fino alla tua velocità verso una creatura nemica che puoi vedere." },
    { nome: "Possente (Orco)", categoria: "razza", tipo: "Orco", livello: 1, descrizione: "Consideri la tua taglia superiore di una categoria quando determini la capacità di carico e il peso che puoi spingere, trascinare o sollevare." },
    { nome: "Taglia, Velocità e Linguaggi (Orco)", categoria: "razza", tipo: "Orco", livello: 1, descrizione: "Taglia Media, velocità base 9 m; parli Comune e Orchesco." },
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
        { titolo: "Azione Impetuosa", testo: "Nel tuo turno effettui 1 Azione aggiuntiva oltre all'Azione normale e all'eventuale Azione Bonus (max 1 volta per turno; non dà Azioni Bonus o Reazioni extra). 1 uso per Riposo Breve o Lungo." }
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

const progressioneMagoCompleta = [
    { livello: 1, slot: "Slot: 2 di 1° liv. | 3 Trucchetti", privilegi: [
        { titolo: "Incantesimi & Libro degli Incantesimi", testo: "Caratteristica: Intelligenza (CD TS = 8 + Comp. + Mod. INT; attacco = Comp. + Mod. INT). 3 trucchetti (1d Lv.1, 2d Lv.5, 3d Lv.11, 4d Lv.17), 6 incantesimi di 1° liv. nel libro (+2 per livello da Mago); prepari Mod. INT + livello Mago (min. 1) a Riposo Lungo. Rituali (+10 min, 0 slot) lanciabili dal libro anche senza averli preparati." },
        { titolo: "Recupero Arcano", testo: "1/giorno a fine Riposo Breve recuperi slot spesi con somma livelli ≤ metà livello Mago (arrotondato per eccesso; nessuno di 6° liv.+)." }
    ]},
    { livello: 2, slot: "Slot: 3 di 1° liv. | Sottoclasse Lv.2", privilegi: [
        { titolo: "Tradizione Arcana & Sapienza della Scuola", testo: "Scegli 1 Tradizione Arcana (privilegi ai Lv.2, 6, 10 e 14); costo in mo e tempo per trascrivere nel libro incantesimi della scuola scelta dimezzati." }
    ]},
    { livello: 3, slot: "Slot: 4 di 1°, 2 di 2° liv.", privilegi: [
        { titolo: "Slot di 2° Livello", testo: "Sblocchi gli incantesimi di 2° livello (4 slot di 1° e 2 slot di 2°)." }
    ]},
    { livello: 4, slot: "Slot: 4 di 1°, 3 di 2° liv. | 4 Trucchetti", privilegi: [
        { titolo: "Incremento Caratteristica / Talento & Trucchetti (4)", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) o 1 Talento; conosci 4 trucchetti." }
    ]},
    { livello: 5, slot: "Slot: 4 di 1°, 3 di 2°, 2 di 3° liv.", privilegi: [
        { titolo: "Slot di 3° Livello", testo: "Sblocchi gli incantesimi di 3° livello (2 slot di 3°)." }
    ]},
    { livello: 6, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3° liv. | Sottoclasse Lv.6", privilegi: [
        { titolo: "Privilegio di Tradizione Arcana (6° Livello)", testo: "Sblocchi la seconda capacità della tua Tradizione Arcana." }
    ]},
    { livello: 7, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 1 di 4° liv.", privilegi: [
        { titolo: "Slot di 4° Livello", testo: "Sblocchi gli incantesimi di 4° livello (1 slot di 4°)." }
    ]},
    { livello: 8, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; slot di 4° liv. salgono a 2." }
    ]},
    { livello: 9, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5° liv.", privilegi: [
        { titolo: "Slot di 5° Livello", testo: "Sblocchi gli incantesimi di 5° livello (1 slot di 5°)." }
    ]},
    { livello: 10, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5° liv. | Sottoclasse Lv.10", privilegi: [
        { titolo: "Privilegio di Tradizione Arcana (10° Livello) & Trucchetti (5)", testo: "Sblocchi la terza capacità della Tradizione Arcana; conosci 5 trucchetti e porti a 2 gli slot di 5° liv." }
    ]},
    { livello: 11, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Slot di 6° Livello", testo: "Sblocchi gli incantesimi di 6° livello (1 slot di 6°)." }
    ]},
    { livello: 12, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 13, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv.", privilegi: [
        { titolo: "Slot di 7° Livello", testo: "Sblocchi gli incantesimi di 7° livello (1 slot di 7°)." }
    ]},
    { livello: 14, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7° liv. | Sottoclasse Lv.14", privilegi: [
        { titolo: "Privilegio di Tradizione Arcana (14° Livello)", testo: "Sblocchi la capacità finale di 14° livello della tua Tradizione Arcana." }
    ]},
    { livello: 15, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Slot di 8° Livello", testo: "Sblocchi gli incantesimi di 8° livello (1 slot di 8°)." }
    ]},
    { livello: 16, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 17, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Slot di 9° Livello", testo: "Sblocchi gli incantesimi di 9° livello (1 slot di 9°)." }
    ]},
    { livello: 18, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 1 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Maestria negli Incantesimi", testo: "1 incantesimo di 1° liv. e 1 di 2° liv. dal libro lanciabili al livello base senza slot finché preparati (cambiabili dopo 8h di studio a Riposo Lungo). Slot di 5° liv. salgono a 3." }
    ]},
    { livello: 19, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 1 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento; slot di 6° liv. salgono a 2." }
    ]},
    { livello: 20, slot: "Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 3 di 5°, 2 di 6°, 2 di 7°, 1 di 8°, 1 di 9° liv.", privilegi: [
        { titolo: "Incantesimi Firma", testo: "2 incantesimi di 3° liv. dal libro sempre preparati e lanciabili 1 volta ciascuno al 3° liv. senza slot (ricarica a Riposo Breve o Lungo). Slot di 7° liv. salgono a 2." }
    ]}
];

const progressioneMonacoCompleta = [
    { livello: 1, slot: "Arti Marziali: 1d4 | CA: 10+DES+SAG", privilegi: [
        { titolo: "Difesa Senza Armatura & Arti Marziali", testo: "Senza armatura né scudo: CA = 10 + Mod. DES + Mod. SAG. Arti Marziali: padronanza colpi senz'armi e armi da monaco (armi semplici da mischia non a due mani/pesanti + spade corte); senza armatura/scudo usi DES per colpire/danni, dado 1d4 e 1 colpo senz'armi con Azione Bonus dopo l'azione di Attacco." }
    ]},
    { livello: 2, slot: "Ki: 2 pt. | Movimento: +3 m", privilegi: [
        { titolo: "Ki & Movimento Senza Armatura", testo: "Punti Ki = livello Monaco (ricarica a Riposo Breve o Lungo; CD = 8 + Comp. + Mod. SAG) per Raffica di Colpi (2 colpi senz'armi con Azione Bonus, 1 Ki), Difesa Paziente (Schivata con Azione Bonus, 1 Ki) o Passo del Vento (Disimpegno o Scatto con Azione Bonus + salto x2 nel turno, 1 Ki). Movimento senza armatura/scudo: +3 m." }
    ]},
    { livello: 3, slot: "Ki: 3 pt. | Deviare Proiettili", privilegi: [
        { titolo: "Tradizione Monastica & Deviare Proiettili", testo: "Sottoclasse (privilegi ai Lv.3, 6, 11 e 17). Deviare Proiettili: Reazione riduce danno attacco a distanza di 1d10 + Mod. DES + livello Monaco; se ridotto a 0 e afferrato con 1 mano libera, 1 Ki per rilanciarlo nella stessa Reazione." }
    ]},
    { livello: 4, slot: "Ki: 4 pt. | Caduta Lenta", privilegi: [
        { titolo: "ASI/Talento & Caduta Lenta", testo: "+2 a una caratteristica, +1 a due (max 20) o 1 Talento. Caduta Lenta: Reazione riduce danni da caduta di 5 x livello Monaco." }
    ]},
    { livello: 5, slot: "Ki: 5 pt. | Arti Marziali: 1d6", privilegi: [
        { titolo: "Attacco Extra & Colpo Stordente", testo: "2 attacchi con l'azione di Attacco; dado Arti Marziali sale a 1d6. Colpo Stordente: su colpo in mischia, 1 Ki e TS Costituzione contro CD Ki o bersaglio Stordito fino a fine del tuo prossimo turno." }
    ]},
    { livello: 6, slot: "Ki: 6 pt. | Mov. +4,5 m | Sottoclasse Lv.6", privilegi: [
        { titolo: "Colpi Potenziati dal Ki & Sottoclasse (6° Livello)", testo: "Colpi senz'armi contano come magici per superare resistenze/immunità non magiche; movimento +4,5 m; sblocchi il privilegio di 6° livello." }
    ]},
    { livello: 7, slot: "Ki: 7 pt. | Evasione", privilegi: [
        { titolo: "Evasione & Purezza della Mente", testo: "Evasione: TS Destrezza per dimezzare danni = 0 danno su successo, metà su fallimento (non se Incapacitato). Purezza della Mente: 1 Azione (0 Ki) termina Affascinato o Spaventato." }
    ]},
    { livello: 8, slot: "Ki: 8 pt. | ASI / Talento", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 9, slot: "Ki: 9 pt. | Pareti e Liquidi", privilegi: [
        { titolo: "Miglioramento Movimento Senza Armatura", testo: "Senza armatura né scudo puoi muoverti su pareti verticali e liquidi durante il turno senza cadere (cadi se termini lì senza appoggio)." }
    ]},
    { livello: 10, slot: "Ki: 10 pt. | Mov. +6 m", privilegi: [
        { titolo: "Purezza del Corpo", testo: "Immune a veleno e malattie e non puoi essere Avvelenato; movimento senza armatura/scudo sale a +6 m." }
    ]},
    { livello: 11, slot: "Ki: 11 pt. | Arti Marziali: 1d8 | Sottoclasse Lv.11", privilegi: [
        { titolo: "Sottoclasse (11° Livello) & Arti Marziali (1d8)", testo: "Sblocchi il privilegio di 11° livello della tradizione; dado Arti Marziali sale a 1d8." }
    ]},
    { livello: 12, slot: "Ki: 12 pt. | ASI / Talento", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 13, slot: "Ki: 13 pt. | Lingue Universali", privilegi: [
        { titolo: "Lingua del Sole e della Luna", testo: "Comprendi tutte le lingue parlate e chi capisce almeno una lingua capisce ciò che dici (0 Ki/azioni)." }
    ]},
    { livello: 14, slot: "Ki: 14 pt. | Mov. +7,5 m | Anima Diamantina", privilegi: [
        { titolo: "Anima Diamantina", testo: "Competenza in TUTTI i TS + spendi 1 Ki per ritirare un TS fallito (usi il nuovo risultato); movimento sale a +7,5 m." }
    ]},
    { livello: 15, slot: "Ki: 15 pt. | Corpo Senza Tempo", privilegi: [
        { titolo: "Corpo Senza Tempo", testo: "Nessun invecchiamento magico o naturale e nessun bisogno di cibo o acqua." }
    ]},
    { livello: 16, slot: "Ki: 16 pt. | ASI / Talento", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 17, slot: "Ki: 17 pt. | Arti Marziali: 1d10 | Sottoclasse Lv.17", privilegi: [
        { titolo: "Sottoclasse (17° Livello) & Arti Marziali (1d10)", testo: "Sblocchi il privilegio finale di 17° livello; dado Arti Marziali sale a 1d10." }
    ]},
    { livello: 18, slot: "Ki: 18 pt. | Mov. +9 m | Corpo Vuoto", privilegi: [
        { titolo: "Corpo Vuoto", testo: "1 Azione, 4 Ki: Invisibile + Resistenza a tutti i danni tranne forza per 1 min; 1 Azione, 8 Ki: Proiezione Astrale senza componenti M (solo te). Movimento sale a +9 m." }
    ]},
    { livello: 19, slot: "Ki: 19 pt. | ASI / Talento", privilegi: [
        { titolo: "Incremento Caratteristica / Talento", testo: "+2 a una caratteristica, +1 a due caratteristiche diverse (max 20) oppure 1 Talento." }
    ]},
    { livello: 20, slot: "Ki: 20 pt. (Max) | Sempiterno", privilegi: [
        { titolo: "Sempiterno", testo: "Quando tiri Iniziativa con 0 Punti Ki, recuperi immediatamente 4 Punti Ki." }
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

const zonaRegoleGeneraliMagoHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #66ccff; font-size: 13px;">Regole Generali di Lancio, CD, Libro e Recupero Arcano</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristica da Incantatore:</b> Intelligenza.</li>
            <li><b>CD Tiro Salvezza & Bonus Attacco:</b> CD TS = <b>8 + Bonus di Competenza + Mod. Intelligenza</b>; Bonus di Attacco con incantesimo = <b>Bonus di Competenza + Mod. Intelligenza</b>.</li>
            <li><b>Libro degli Incantesimi & Preparazione:</b> Inizi con <b>6 incantesimi di 1° livello</b> (+2 per livello da Mago; trascrizione di incantesimi trovati pagando oro e tempo). A fine <b>Riposo Lungo</b> prepari <b>Mod. Intelligenza + livello da Mago (min. 1)</b> incantesimi dal libro.</li>
            <li><b>Rituali, Recupero Arcano & Concentrazione:</b> Puoi lanciare come <b>Rituale</b> (+10 min, 0 slot) qualsiasi incantesimo con tag <i>Rituale</i> presente nel libro, <b>anche se non preparato</b>. <i>Recupero Arcano</i> (1/giorno a fine Riposo Breve) recupera slot con somma livelli ≤ <b>metà livello da Mago (arrotondato per eccesso; nessuno di 6° liv.+)</b>. Max 1 incantesimo a <b>Concentrazione</b> attivo alla volta.</li>
        </ul>
    </div>
`;

const zonaRegoleGeneraliMonacoHtml = `
    <div style="background: #181818; border: 1px solid #555; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5; color: #ddd;">
        <div style="margin-bottom: 6px;"><b style="color: #7bed9f; font-size: 13px;">Regole Generali di Arti Marziali, Ki, Difesa e Riposi</b></div>
        <ul style="margin: 0; padding-left: 18px;">
            <li><b>Caratteristiche Principali:</b> Destrezza (colpire/danni con Arti Marziali, CA senza armatura, TS Destrezza e abilità agili) e Saggezza (CA senza armatura e <b>CD del Ki = 8 + Bonus di Competenza + Mod. Saggezza</b>).</li>
            <li><b>Difesa & Movimento Senza Armatura:</b> Senza armatura e senza scudo: CA = <b>10 + Mod. Destrezza + Mod. Saggezza</b> e velocità aumentata di <b>+3 m</b> (+4,5 m Lv.6, +6 m Lv.10, +7,5 m Lv.14, +9 m Lv.18; dal Lv.9 cammini su pareti/liquidi durante il turno, cadendo se termini lì senza appoggio).</li>
            <li><b>Arti Marziali:</b> Colpi senz'armi e armi da monaco (armi semplici da mischia non a due mani/pesanti + spade corte): senza armatura/scudo usi DES per colpire/danni, dado <b>1d4</b> (1d6 Lv.5, 1d8 Lv.11, 1d10 Lv.17) e 1 colpo senz'armi con Azione Bonus dopo l'azione di Attacco.</li>
            <li><b>Punti Ki:</b> Pari al livello da Monaco (2 al Lv.2 fino a 20 al Lv.20); si recuperano tutti a fine <b>Riposo Breve o Riposo Lungo</b> (più 4 Ki immediati tirando Iniziativa a 0 Ki dal Lv.20).</li>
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

const zonaTrucchettiMagoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Intelligenza",
        "Per il Mago, puoi usare un focus arcano (bacchetta, bastone, cristallo, globo o verga) per le componenti <b>M</b> prive di costo in oro né consumo."
    )}
    <p style="margin: 0 0 8px 0; font-size: 12px; color: #ccc; line-height: 1.45;">
        <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni ed effetti scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
    </p>
    <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.5;">
        <li><b>Dardo di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>36 m</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d10 danni da fuoco</b> (scala a 2d10/3d10/4d10) e infiamma oggetti infiammabili non indossati/trasportati.</li>
        <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>18 m</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d8 danni da freddo</b> (scala a 2d8/3d8/4d8) e riduce la velocità di <b>-3 m</b> fino all'inizio del tuo prossimo turno.</li>
        <li><b>Tocco Gelido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>Contatto / 18 m</b> | Effetto: tiro per colpire con incantesimo; <b>1d8 danni necrotici</b> (scala a 2d8/3d8/4d8) e il bersaglio non può recuperare PF fino all'inizio del tuo prossimo turno.</li>
        <li><b>Lame di Rombo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Effetto: <b>1d6 danni sonori</b> (scala con i livelli); se il bersaglio si muove volontariamente nel suo turno subisce <b>+1d8 danni sonori extra</b> (scalando con i livelli).</li>
        <li><b>Spruzzo Acido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>18 m</b> (1 o 2 creature entro 1,5 m) | Effetto: <b>1d6 danni da acido</b> (scala a 2d6/3d6/4d6) su TS Destrezza fallito.</li>
        <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: mano spettrale entro 9 m; con 1 Azione sposta/manipola oggetti fino a 5 kg (10 kg se indicato dal tavolo), apre porte non bloccate o svuota fiale.</li>
        <li><b>Luce:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: luce intensa 6 m + luce fioca 6 m sull'oggetto toccato (TS Destrezza se tenuto da creatura ostile).</li>
        <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Durata: <b>Fino a 1 ora</b> | Effetto: piccoli effetti di utilità (pulire/sporcare, scaldare/raffreddare 0,03 m³, accendere/spegnere fiamme, suoni/odori/piccole illusioni).</li>
        <li><b>Illusione Minore:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Durata: <b>1 minuto</b> | Effetto: suono o immagine statica fino a un cubo di 1,5 m (prova Intelligenza [Indagare] per scoprirla).</li>
        <li><b>Messaggio:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>36 m</b> | Effetto: sussurro a 1 creatura entro 36 m che può sentirti; può risponderti con un bisbiglio udibile solo da te.</li>
        <li><b>Riparare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Gittata: <b>Contatto</b> | Effetto: ripara 1 singola frattura o strappo (fino a 30 cm) in un oggetto toccato.</li>
        <li><b>Protezione dalle Armi:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Durata: <b>1 round (fino a fine prossimo turno)</b> | Effetto: Resistenza a contundenti, perforanti e taglienti da attacchi con armi.</li>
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
                <li><b>Forma dei Draghi / Metamorfosi Vera:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (componente specifica) | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: trasformazione suprema ad alto livello secondo la regola dell'incantesimo scelto (es. metamorfosi durevole o poteri draconici).</li>
                <li><b>Tempesta di Vendetta:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>A vista (fino a 1,6 km)</b> | Durata: <b>Fino a 1 minuto (Concentrazione)</b> | Effetto: tempesta catastrofica ad area amplissima con effetti progressivi round dopo round (tuono, pioggia acida, fulmini, grandine e venti violenti).</li>
            </ul>
        </div>
    </div>
`;

const zonaIncantesimiMagoHtml = `
    ${guidaComponentiRitualiSlotHtml(
        "Intelligenza",
        "Per il Mago, puoi usare un focus arcano (bacchetta, bastone, cristallo, globo o verga) per le componenti <b>M</b> prive di costo in oro né consumo."
    )}
    <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Scudo Magico [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Effetto: quando vieni colpito da un attacco o bersagliato da Dardo Incantato, <b>+5 alla CA</b> fino all'inizio del tuo prossimo turno (incluso contro l'attacco scatenante) e immunità ai danni di Dardo Incantato.</li>
                <li><b>Dardo Incantato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>36 m</b> | Effetto: 3 dardi di energia magica (colpiscono automaticamente senza tiro per colpire): ciascuno infligge <b>1d4 + 1 danni da forza</b>.</li>
                <li><b>Armatura Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>Contatto</b> | Durata: <b>8 ore</b> | Effetto: creatura non corazzata ottiene CA base <b>13 + Mod. Destrezza</b> (termina se indossa un'armatura).</li>
                <li><b>Onda d'Urto:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>Cono di 4,5 m</b> | Effetto: TS Costituzione fallito = <b>2d8 danni sonori</b> + spinta di <b>3 m</b> (metà danni e nessuna spinta se supera il TS).</li>
                <li><b>Mani Brucianti:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>Cono di 4,5 m</b> | Effetto: TS Destrezza fallito = <b>3d6 danni da fuoco</b> (metà danni se supera il TS).</li>
                <li><b>Unto:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>Area 3 m x 3 m</b> | Durata: <b>1 minuto</b> | Effetto: terreno difficile; chi entra o termina il turno fa TS Destrezza o cade <b>A Terra</b>.</li>
                <li><b>Foschia Nebbiosa:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>Sfera raggio 6 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: area <b>pesantemente oscurata</b>.</li>
                <li><b>Caduta Morbida [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (o fino all'atterraggio)</b> | Effetto: fino a 5 creature che cadono scendono a 18 m/round e <b>non subiscono danni da caduta</b>.</li>
                <li><b>Raggio di Indebolimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: attacco a distanza con incantesimo; su colpo il bersaglio infligge <b>metà danni</b> con attacchi basati su Forza (ripete TS Costituzione a fine turno per terminare).</li>
                <li><b>Risata Incontenibile:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = cade <b>A Terra</b> ed è <b>Incapacitato</b> (ripete TS a fine turno e quando subisce danni).</li>
                <li><b>Identificare [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Gittata: <b>Contatto</b> | Effetto: rivela proprietà magiche, incantesimi attivi/sintonia e cariche residue.</li>
                <li><b>Allarme [Rituale]:</b> Tempo: <b>1 minuto / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Gittata: <b>Perimetro 6 m</b> | Durata: <b>8 ore (fino a 24h con rituale)</b> | Effetto: allarme mentale o udibile se una creatura Piccola o più grande entra senza parola d'ordine.</li>
                <li><b>Comprendere Linguaggi [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Durata: <b>1 ora</b> | Effetto: comprendi qualsiasi lingua parlata e leggi qualsiasi scrittura comprensibile.</li>
                <li><b>Disco Fluttuante [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Gittata: <b>Entro 6 m</b> | Durata: <b>1 ora</b> | Effetto: disco di forza (diametro 0,9 m, spessore 2,5 cm) che ti segue e trasporta fino a <b>250 kg</b>.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Passo Misto [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>2° liv.</b> | Effetto: teletrasporto fino a <b>9 m o 18 m</b> (a seconda della regola del tavolo; qui segnato 18 m) in uno spazio libero visibile.</li>
                <li><b>Sfera Infuocata:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>1,5 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: chi termina il turno entro 1,5 m fa TS Destrezza (<b>2d6 danni da fuoco</b>, metà se riesce); con Azione Bonus sposti la sfera fino a 9 m e colpisci chi vi è adiacente.</li>
                <li><b>Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: bersaglio <b>Invisibile</b>; termina prima se attacca o lancia un incantesimo.</li>
                <li><b>Immagine Speculare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Durata: <b>1 minuto (Concentrazione o senza concentrazione secondo edizione)</b> | Effetto: 3 duplicati illusori; quando vieni attaccato, tiri un dado per vedere se il colpo colpisce un duplicato (distruggendolo e annullando il danno).</li>
                <li><b>Oscurità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>Sfera raggio 4,5 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: area <b>pesantemente oscurata</b> (la Scurovisione normale non vede attraverso).</li>
                <li><b>Sfocatura:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: chiunque tiri per colpire contro di te ha <b>Svantaggio</b> (non se non puoi vedere l'attaccante o sei Incapacitato).</li>
                <li><b>Raggio Rovente:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>18 m</b> | Effetto: 3 raggi di fuoco (attacco a distanza con incantesimo ciascuno); ciascun colpo infligge <b>2d6 danni da fuoco</b>.</li>
                <li><b>Suggestione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>9 m</b> | Durata: <b>8 ore (Concentrazione)</b> | Effetto: su TS Saggezza fallito esegue 1-2 frasi ragionevoli e non palesemente autolesioniste.</li>
                <li><b>Blocca Persona:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>18 m (Umanoide)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = <b>Paralizzato</b> (ripete TS a fine turno).</li>
                <li><b>Frantumare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>18 m (sfera raggio 3 m)</b> | Effetto: TS Costituzione fallito = <b>3d8 danni sonori</b> (metà se riesce); oggetti non magici non indossati/trasportati subiscono danno pieno.</li>
                <li><b>Levitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: su TS Costituzione fallito (se ostile), sale/fluttua fino a <b>6 m</b> (spostamento verticale con un'azione).</li>
                <li><b>Vedere Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Durata: <b>1 ora</b> | Effetto: vedi creature/oggetti <b>Invisibili</b> e guardi nel Piano Etereo.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Palla di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>45 m (sfera raggio 6 m)</b> | Effetto: TS Destrezza fallito = <b>8d6 danni da fuoco</b> (metà se riesce).</li>
                <li><b>Fulmine:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>30 m (linea 30 m x 1,5 m)</b> | Effetto: TS Destrezza fallito = <b>8d6 danni da fulmine</b> (metà se riesce).</li>
                <li><b>Controincantesimo [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>3° liv.</b> | Gittata: <b>18 m</b> | Effetto: incantesimo bersaglio di 3° liv. o inferiore fallisce senza effetto; se di 4° liv. o superiore, prova di <b>Intelligenza (CD 10 + livello incantesimo)</b>.</li>
                <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>36 m</b> | Effetto: termina incantesimi di 3° liv. o inferiore; per 4° liv. o superiore, prova di <b>Intelligenza (CD 10 + livello incantesimo)</b> per ciascuno.</li>
                <li><b>Velocità:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>9 m (alleato consenziente)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: velocità raddoppiata, <b>+2 CA</b>, Vantaggio ai TS Destrezza e 1 azione extra per turno (Attacco 1 colpo arma, Scatto, Disimpegna, Nascondi o Usa un Oggetto); al termine il bersaglio è <b>Incapacitato</b> e non può muoversi fino a fine prossimo turno.</li>
                <li><b>Lentezza:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>12 m (fino a 6 creature)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = velocità dimezzata, <b>-2 CA e TS Destrezza</b>, niente Reazioni, solo azione o azione bonus (non entrambi) e 1 solo attacco per turno (ripete TS a fine turno).</li>
                <li><b>Volare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>Contatto</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: velocità di volo <b>18 m</b>.</li>
                <li><b>Forma Gassosa:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: nube nebbiosa con volo 3 m, Resistenza a danni fisici non magici, Vantaggio ai TS FOR/DES/COS e passaggio in spazi stretti senza comprimersi (niente attacchi/incantesimi).</li>
                <li><b>Muro di Vento / Muro di Pietra Minore:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Durata: <b>10 minuti (Concentrazione per Muro di Vento)</b> | Effetto: barriera 15 m x 4,5 m x 0,3 m che blocca/devia attacchi a distanza e spinge/rallenta secondo l'effetto.</li>
                <li><b>Immagine Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Gittata: <b>Cubo di 6 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: illusione visiva, sonora, olfattiva e termica realistica (spostabile con un'azione; TS/prova Intelligenza [Indagare] per scoprirla).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Metamorfosi:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: trasforma 1 creatura in una Bestia con GS ≤ suo livello (o GS bersaglio; TS Saggezza se ostile); ottiene PF della Bestia e torna ai PF normali a 0 PF o fine incantesimo.</li>
                <li><b>Porta Dimensionale:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Gittata: <b>Fino a 150 m</b> | Effetto: ti teletrasporti in una destinazione visibile/descritta portando 1 creatura consenziente entro 1,5 m.</li>
                <li><b>Muro di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: barriera 18 m x 6 m x 0,3 m o anello raggio 6 m; chi entra o termina il turno fa TS Destrezza (<b>5d8 danni da fuoco</b>, metà se riesce).</li>
                <li><b>Sfera Invisibile di Otiluke:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Gittata: <b>Sfera raggio 3 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: su TS Destrezza fallito il bersaglio è intrappolato dentro la sfera indistruttibile.</li>
                <li><b>Tempesta di Ghiaccio:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Gittata: <b>90 m (cilindro raggio 6 m, alto 12 m)</b> | Effetto: TS Destrezza fallito = <b>2d8 danni contundenti + 4d6 danni da freddo</b> (metà se riesce) e area terreno difficile fino a fine prossimo turno.</li>
                <li><b>Pelle di Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: Resistenza a danni contundenti, perforanti e taglienti non magici (richiede polvere di diamante da 100 mo consumata).</li>
                <li><b>Invisibilità Superiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: bersaglio <b>Invisibile</b> e <b>non si interrompe</b> se attacca o lancia incantesimi.</li>
                <li><b>Terreno Allucinatorio:</b> Tempo: <b>10 minuti</b> | Slot: <b>4° liv.</b> | Durata: <b>24 ore</b> | Effetto: altera aspetto visivo e tattile di terreno naturale fino a 45 m x 45 m (o 90 m come da testo).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Muro di Forza:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: barriera invisibile e indistruttibile (10 pannelli da 3 m x 3 m o cupola/parete; rimossa solo da Disintegrazione o Campo Anti-Magia).</li>
                <li><b>Cono di Freddo:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Gittata: <b>Cono di 18 m</b> | Effetto: TS Costituzione fallito = <b>8d8 danni da freddo</b> (metà se riesce); uccisi diventano statue di ghiaccio.</li>
                <li><b>Telecinesi:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: muovi 1 creatura/oggetto fino a 500 kg; con 1 Azione sposti fino a 9 m (creatura fa TS/prova Forza contro la tua CD).</li>
                <li><b>Dominare Persone:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Gittata: <b>18 m (Umanoide)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = <b>Affascinato</b> e segue comandi mentali (ripete TS quando subisce danni).</li>
                <li><b>Modellare Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Gittata: <b>9 m</b> | Effetto: modifica una sezione di pietra fino a 1,5 m cubi (aperture, scale, rampe o blocchi mantenendo l'integrità strutturale).</li>
                <li><b>Teletrasporto di Gruppo / Passo Semipianare:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Effetto: sposta il gruppo o apre un passaggio/varco rapido per mettere in salvo gli alleati secondo la regola del tavolo.</li>
                <li><b>Creazione:</b> Tempo: <b>1 minuto</b> | Slot: <b>5° liv.</b> | Gittata: <b>9 m</b> | Effetto: crea 1 oggetto inanimato vegetale, minerale o metallico non magico (1,5 m cubi; 1 min adamantio, 1h metallo prezioso, 24h pietra/legno/vetro).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Disintegrazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Gittata: <b>18 m</b> | Effetto: TS Destrezza fallito = <b>10d6 + 40 danni da forza</b> (0 danni se supera il TS); se riduce a 0 PF, il bersaglio (e l'equipaggiamento non magico) è <b>polverizzato in cenere</b>.</li>
                <li><b>Catena di Fulmini:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Gittata: <b>45 m</b> | Effetto: 1 bersaglio fa TS Destrezza (<b>10d8 danni da fulmine</b>, metà se riesce) e si dirama fino ad altre 3 creature entro 9 m (TS Destrezza per <b>10d8 danni da fulmine</b> ciascuna, metà se riesce).</li>
                <li><b>Sfera Congelante:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Gittata: <b>90 m (raggio 18 m o 6 m)</b> | Effetto: TS Costituzione fallito = <b>10d6 danni da freddo</b> (metà se riesce) e congela l'acqua nell'area.</li>
                <li><b>Sguardo Pietrificante:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Costituzione; fallimento = <b>Intralciato</b> (3 TS falliti = <b>Pietrificato</b>; 3 TS riusciti = termina; richiede 1 Azione a turno per mantenere).</li>
                <li><b>Muro di Ghiaccio:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: muro 30 m x 3 m x 0,3 m, blocca visuale, 30 PF per sezione da 3 m (vulnerabile al fuoco); chi passa fa TS Destrezza (<b>10d6 danni da freddo</b>, metà se riesce).</li>
                <li><b>Suggestione di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Gittata: <b>18 m (fino a 12 creature)</b> | Durata: <b>24 ore (Concentrazione)</b> | Effetto: TS Saggezza fallito = segue un comando/suggestione comune non palesemente autolesionistico.</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Palla di Fuoco Ritardata:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: <b>12d6 danni da fuoco</b> (TS Destrezza dimezza) e <b>+1d6 danni</b> alla fine di ogni turno di Concentrazione (fino a +10d6 extra / 22d6 totali, o come da regola del tavolo).</li>
                <li><b>Teletrasporto:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Gittata: <b>3 m</b> | Effetto: teletrasporta te e fino a 8 creature consenzienti verso una destinazione conosciuta.</li>
                <li><b>Inversione di Gravità:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Gittata: <b>18 m (cilindro raggio 15 m, alto 30 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: gravità verso l'alto; creature senza appoggio cadono verso l'alto e subiscono danno da caduta in cima (poi ricadono alla fine).</li>
                <li><b>Spada Arcana:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: con Azione Bonus attacco con incantesimo in mischia per <b>3d10 danni da forza</b> e spostamento fino a 6 m.</li>
                <li><b>Gabbia di Forza:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Durata: <b>1 ora (senza Concentrazione)</b> | Effetto: cubo indistruttibile (3 m o 6 m di lato) che intrappola creature senza TS (sbarre o pareti solide).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Campo Anti-Magia:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Gittata: <b>Sfera raggio 3 m centrata su di te</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: nessun incantesimo lanciabile all'interno, effetti e oggetti magici soppressi (salvo esclusioni), creature evocate non possono entrarvi/esistervi.</li>
                <li><b>Labirinto:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: spedisce il bersaglio in un labirinto extradimensionale <b>senza TS</b>; fuga con 1 Azione e prova <b>Intelligenza CD 20</b> (o scadenza durata).</li>
                <li><b>Dominare Mostri:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: come Dominare Persone ma su <b>qualsiasi tipo di creatura</b> (ripete TS Saggezza quando subisce danni).</li>
                <li><b>Esplosione Solare:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Gittata: <b>45 m (raggio 18 m)</b> | Effetto: TS Costituzione fallito = <b>12d6 danni radianti</b> + <b>Accecato per 1 minuto</b> (metà danni e niente Cecità se riesce).</li>
            </ul>
        </div>

        <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
            <b style="color: #66ccff; font-size: 13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
                <li><b>Desiderio (Wish):</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Effetto: 1) duplica qualsiasi incantesimo di 8° liv. o inferiore senza componenti; 2) effetto equivalente (cure complete, resistenza permanente a 1 danno, oggetti/ricchezze nei limiti); 3) effetto più ampio a discrezione del DM (con rischio di perdere Desiderio e contraccolpo).</li>
                <li><b>Sciame Meteorico:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Gittata: <b>Entro 1,6 km (4 meteore, esplosione raggio 12 m ciascuna)</b> | Effetto: TS Destrezza fallito = <b>20d6 danni da fuoco + 20d6 danni contundenti</b> (40d6 totali per meteora; metà danni se riesce).</li>
                <li><b>Arresto Temporale:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Effetto: <b>1d4 + 1 turni consecutivi</b> con tempo fermo per le altre creature (termina subito se agisci in modo che influenzi direttamente un'altra creatura o ti allontani oltre 300 m).</li>
                <li><b>Metamorfosi Suprema / Muro di Forza Impenetrabile:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Durata: <b>Fino a 1 ora (Concentrazione) o permanente secondo regola</b> | Effetto: trasforma 1 creatura o oggetto non magico in un'altra creatura o oggetto (TS Saggezza se ostile).</li>
                <li><b>Parola del Potere: Uccidere:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Gittata: <b>18 m</b> | Effetto: 1 creatura visibile con <b>100 PF o meno</b> muore all'istante senza TS; con <b>101 PF o più</b> non subisce alcun effetto.</li>
            </ul>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiArteficeHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #d68fff; font-size: 13px;">Vantaggi & Meccaniche Chiave dell'Artefice (0 slot incantesimo)</b>
        <ul style="margin: 6px 0 18px; padding: 0;">
            <li><b>Magia degli Strumenti (Lv. 1+):</b> 1 Azione + strumenti competenti (0 slot, 0 costi): incanta 1 oggetto Minuscolo (max Mod. INT, min. 1; 8h) per luce (1,5 m), suono/messaggio (6 s, fino a 3 m), odore/suono a 3 m o immagine/testo statico.</li>
            <li><b>Infusioni Oggetti (Lv. 2+):</b> a fine Riposo Lungo infondi oggetti non magici (0 slot): 4 / 2 attivi al Lv.2 (bonus +1), 6 / 3 al Lv.6, 8 / 4 al Lv.10 (bonus +2), 10 / 5 al Lv.14, 12 / 6 al Lv.18. Un solo schema per oggetto; ciascuno schema infondibile 1 volta per Riposo Lungo.</li>
            <li><b>Genio del Flash (Lv. 7+):</b> Reazione: +Mod. INT (min. +1) a una prova di caratteristica o TS tuo o di una creatura visibile entro 9 m (usi = Mod. INT, min. 1, per Riposo Lungo).</li>
            <li><b>Oggetto Infonde-Incantesimi (Lv. 11+):</b> a fine Riposo Lungo immagazzini 1 incantesimo da Artefice di 1° o 2° liv. (tempo 1 Azione) in 1 arma o focus (2 x Mod. INT cariche, min. 2; 1 Azione per attivarlo, 0 slot).</li>
            <li><b>Anima dell'Artificio (Lv. 20+):</b> +1 a tutti i TS per ogni oggetto magico sintonizzato (max +6) e Reazione per terminare 1 infusione attiva scendendo a 1 PF anziché 0.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">1. Alchimista</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Elisir Sperimentale:</b> a fine Riposo Lungo crei 1 elisir gratis (1d6 tira per l'effetto; poi 1 slot di qualsiasi liv. per elisir extra, 1/slot, 0 azioni/slot al lancio).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Alchimia Magistrale:</b> +Mod. INT ai danni (1 lancio/turno) di incantesimi da Artefice con danno acido, fuoco, necrotico o veleno, o alle cure di <i>Parola Guaritrice</i>/<i>Cura Ferite</i>/elisir curativo.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Elisir Rinvigorenti:</b> +Mod. INT PF temporanei dagli elisir + rimozione condizioni/aumento velocità/volo (10 min).</p>
            <p style="margin: 0;"><b>Lv. 15 — Maestro Chimico:</b> Resistenza a danni acido, necrotico e veleno + immunità alla condizione Avvelenato; lancia <i>Guarigione Maggiore</i> e <i>Guarigione</i> 1 volta/Riposo Lungo senza slot.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">2. Artigliere</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Cannone Arcano:</b> 1 Azione (0 slot) crea 1 Cannone Arcano Piccola (1h; 1/Riposo Lungo gratis, poi 1 slot di qualsiasi liv. per crearne uno o riattivarlo; 1 Azione Bonus per sparare): <i>Lanciafiamme</i> (cono 4,5 m, 2d8 fuoco, TS DES dimezza), <i>Balista</i> (attacco a distanza, 2d8 forza) o <i>Protettore</i> (cono 3 m, 1d8 + Mod. INT PF temp.).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Focus d'Attacco Arcano:</b> +1d8 danni (1 bersaglio/lancio) con incantesimi da Artefice usando bacchetta, bastone o verga come focus.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Cannone Esplosivo:</b> danni del cannone +1d8 + 1 Azione per farlo esplodere (raggio 6 m, 3d8 forza, TS DES dimezza).</p>
            <p style="margin: 0;"><b>Lv. 15 — Fortezza d'Artiglieria:</b> fino a 2 Cannoni Arcani attivi contemporaneamente + Mezza Copertura (+2 CA e TS DES) a te e alleati entro 3 m.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">3. Mastro di Ferri (Battle Smith)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Difensore d'Acciaio:</b> compagno Costrutto (1h o a fine Riposo Lungo; 1 slot per ricrearlo se distrutto; Azione Bonus per comandarlo): agisce subito dopo il tuo turno, attacco con Mod. INT o DES, Reazione per imporre Svantaggio contro 1 creatura entro 1,5 m; usa Mod. INT per colpire e danni con armi magiche.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Attacco Extra:</b> 2 attacchi con l'Azione di Attacco.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Colpo Arcano:</b> su colpo con arma magica o Difensore d'Acciaio, +2d6 danni forza o +2d6 cure (usi = Mod. INT, min. 1, per Riposo Lungo).</p>
            <p style="margin: 0;"><b>Lv. 15 — Difensore Perfezionato:</b> +2d6 extra su Colpo Arcano + Difensore d'Acciaio ottiene +2 CA e Reazione per ridurre di 1d8 + Mod. INT i danni subiti da una creatura entro 9 m.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">4. Armaiolo (Armorer)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Armatura Arcana:</b> armatura come focus arcano, ignora requisiti di Forza, non dà Svantaggio a Furtività e può essere indossata/rimossa con 1 Azione. <i>Guardiano</i>: Guanti a Tonfo (1d8 tuono + Svantaggio contro altri fino a fine prossimo turno) e Campo Protettivo (Azione Bonus, PF temp. = livello Artefice, usi = Mod. INT per Riposo Lungo). <i>Infiltratore</i>: Lanciatore Fulmineo (1d6 fulmine, +3 m velocità a fine turno) e Passi Silenziosi (+5 Furtività).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 5 — Attacco Extra:</b> 2 attacchi con l'Azione di Attacco.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Modifiche dell'Armatura:</b> +2 infusioni extra riservate solo all'Armatura Arcana (casco, busto, guanti, stivali).</p>
            <p style="margin: 0;"><b>Lv. 15 — Armatura Perfezionata:</b> <i>Guardiano</i> attira con Reazione creature Grandi o inferiori fino a 9 m e fa 1 attacco; <i>Infiltratore</i> infligge +1d6 fulmine extra e dà Vantaggio a colpire con Lanciatore Fulmineo (creatura colpita ha Svantaggio contro di te).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBarbaroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ff7675; font-size: 13px;">Vantaggi & Meccaniche Chiave del Barbaro (0 slot incantesimo)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Ira (Lv. 1+):</b> Azione Bonus (0 slot): Vantaggio prove/TS Forza, +2 danni in mischia con Forza (+3 Lv.9, +4 Lv.16), Resistenza contundenti/perforanti/taglienti (fino a 10 round; no incantesimi/Concentrazione). Usi/Riposo Lungo: 2 (Lv.1), 3 (Lv.3), 4 (Lv.6), 5 (Lv.12), 6 (Lv.17), infiniti (Lv.20).</li>
            <li><b>Difesa Senza Armatura (Lv. 1+):</b> senza armatura CA = 10 + Mod. DES + Mod. COS (scudo ammesso).</li>
            <li><b>Attacco Irruento (Lv. 2+):</b> Vantaggio ai tiri per colpire in mischia con Forza in questo turno; chi ti attacca ha Vantaggio fino all'inizio del tuo prossimo turno.</li>
            <li><b>Percezione del Pericolo (Lv. 2+):</b> Vantaggio ai TS Destrezza contro minacce visibili (non se Accecato, Assordato o Incapacitato).</li>
            <li><b>Attacco Extra (Lv. 5+):</b> 2 attacchi con l'Azione di Attacco. <b>Movimento Veloce (Lv. 5+):</b> +3 m velocità senza armatura pesante.</li>
            <li><b>Istinto Ferino & Balzo Istintivo (Lv. 7+):</b> Vantaggio all'Iniziativa; se Sorpreso agisci nel 1° round se la 1ª azione è entrare in Ira; entrando in Ira puoi muoverti fino a metà velocità.</li>
            <li><b>Critico Brutale (Lv. 9+):</b> +1 dado base arma sui Colpi Critici in mischia (2 dadi Lv.13, 3 dadi Lv.17). <b>Ira Persistente (Lv. 15+):</b> dura tutti i 10 round senza attaccare o subire danni.</li>
            <li><b>Potenza Indomabile (Lv. 18+):</b> se il totale di una prova di Forza è inferiore al tuo punteggio di Forza, usi il punteggio di Forza.</li>
            <li><b>Campione Primordiale (Lv. 20+):</b> Forza e Costituzione +4 ciascuno (max 24, +2 mod., +2 colpire/danni mischia Forza, +2 CA senza armatura, +40 PF max) e usi d'Ira infiniti.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">1. Cammino del Berserker</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Frenesia:</b> mentre sei in Ira puoi compiere 1 attacco con arma da mischia come Azione Bonus in ciascuno dei tuoi turni successivi; al termine dell'Ira subisci 1 livello di Affaticamento.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Mente Impervia:</b> non puoi essere Affascinato o Spaventato mentre sei in Ira (se lo eri già, l'effetto è sospeso durante l'Ira).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Presenza Intimidatoria:</b> 1 Azione (0 slot) per spaventare 1 creatura visibile entro 9 m (TS Saggezza contro 8 + Comp. + Mod. CAR; 1 min o finché non si allontana oltre 18 m; con Azione nei turni successivi estendi la durata).</p>
            <p style="margin: 0;"><b>Lv. 14 — Ritorsione:</b> quando una creatura entro 1,5 m da te ti danneggia con un attacco, puoi usare la tua Reazione per effettuare 1 attacco con arma da mischia contro di lei.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">2. Cammino del Guerriero Totemico</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Ricerca Spirituale & Spirito Totemico:</b> <i>Parlare con gli Animali</i> e <i>Senso della Natura</i> come Rituali. Totem (1°): <i>Orso</i> (Resistenza a tutti i danni tranne psichici in Ira), <i>Aquila</i> (avversari hanno Svantaggio vs te se non Incapacitati/non vedono; Scatto con Azione Bonus in Ira), <i>Lupo</i> (alleati entro 3 m hanno Vantaggio in mischia contro nemici entro 1,5 m da te in Ira).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Aspetto della Bestia:</b> <i>Orso</i> (capacità di trasporto x2 + Vantaggio prove Forza per spingere/tirare/sollevare/rompere), <i>Aquila</i> (vista fino a 1,6 km + no Svantaggio a Percezione in luce fioca), <i>Lupo</i> (tracciare a ritmo rapido + Furtività a ritmo rapido).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Camminatore Spirituale:</b> lanci <i>Comunione con la Natura</i> come Rituale.</p>
            <p style="margin: 0;"><b>Lv. 14 — Sintonia Totemica:</b> in Ira: <i>Orso</i> (nemici entro 1,5 m hanno Svantaggio contro bersagli diversi da te), <i>Aquila</i> (velocità di volo pari alla velocità a piedi; cadi se termini il turno in aria), <i>Lupo</i> (Azione Bonus dopo colpo in mischia con Forza per TS Forza o cadere Prono).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">3. Cammino dello Zelota</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Furia Divina & Guerriero degli Dei:</b> 1° colpo in mischia riuscito per turno in Ira infligge +1d6 + metà livello Barbaro danni necrotici o radianti; resuscitarTi non richiede componenti materiali.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Fanatismo Concentrato:</b> 1 volta per Ira, se fallisci un TS puoi ritirarlo usando il nuovo risultato.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Presenza Zelante:</b> Azione Bonus (1/Riposo Lungo) per infondere fino a 10 alleati entro 18 m: ottengono Vantaggio a tiri per colpire e TS fino all'inizio del tuo prossimo turno.</p>
            <p style="margin: 0;"><b>Lv. 14 — Rabbia Oltre la Morte:</b> mentre sei in Ira non muori a 0 PF; resti in piedi e agisci finché l'Ira non termina (se termini l'Ira a 0 PF muori se non hai PF).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">4. Cammino della Magia Selvaggia</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Consapevolezza Magica & Furia Selvaggia:</b> 1 Azione (Mod. COS usi/Riposo Lungo) per percepire incantesimi/oggetti magici entro 18 m. Entrando in Ira tira 1d8 per un effetto magico casuale (1–8: esplosione necrotica 1d12, teletrasporto Azione Bonus 9 m, luce/maledizione irradiante, arma magica forza/leggera, ritorsione 1d6 forza, scudo +1 CA ad alleati, piante terreno difficile, 1d12 fulmine con Reazione).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Magia Bolente:</b> Azione Bonus (Mod. COS usi/Riposo Lungo) per recuperare 1 slot speso o dare +1d3 a 1 prova/TS di 1 creatura entro 9 m.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Ritorsione Naturale:</b> Reazione quando subisci danni/fallisci un TS in Ira per tirare di nuovo su Furia Selvaggia.</p>
            <p style="margin: 0;"><b>Lv. 14 — Controllo delle Maree:</b> quando tiri su Furia Selvaggia puoi tirare 2d4 e scegliere uno dei due effetti.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiBardoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #d68fff; font-size: 13px;">Vantaggi & Meccaniche Chiave del Bardo (0 slot incantesimo)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Ispirazione Bardica (Lv. 1+):</b> Azione Bonus (0 slot), 1 creatura diversa da te entro 18 m che può sentirti; dura 10 min: aggiunge 1d6 (Lv.1), 1d8 (Lv.5), 1d10 (Lv.10), 1d12 (Lv.15) a 1 prova, tiro per colpire o TS dopo il d20 (prima dell'esito). Usi = Mod. CAR (min. 1) per Riposo Lungo (anche Riposo Breve dal Lv.5).</li>
            <li><b>Tuttofare (Lv. 2+) & Competenza (Lv. 3, 10):</b> +metà Bonus di Competenza (arrotondata per difetto) alle prove senza già Bonus di Competenza (inclusa Iniziativa); raddoppi il Bonus di Competenza su 2 abilità/strumenti al Lv.3 e su altre 2 al Lv.10.</li>
            <li><b>Canto di Riposo (Lv. 2+):</b> a Riposo Breve, +1d6 PF extra (Lv.2), +1d8 (Lv.9), +1d10 (Lv.13), +1d12 (Lv.17) quando spendete Dadi Vita (0 slot).</li>
            <li><b>Controastuzia (Lv. 6+) & Segreti Magici (Lv. 10, 14, 17):</b> Vantaggio ai TS contro Spaventato/Affascinato entro 9 m (0 slot); impari 2 incantesimi da qualsiasi lista ai livelli 10, 14 e 17 (lancabili con i tuoi slot incantesimo).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">1. Collegio della Sapienza (Lore)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Bonus Competenza & Parole Taglienti:</b> +3 abilità competenti a scelta; quando una creatura visibile entro 18 m effettua un tiro per colpire, una prova di caratteristica o un tiro per i danni, puoi usare la tua Reazione e spendere 1 uso di Ispirazione Bardica (0 slot) per sottrarre il dado dal tiro (dopo aver visto il dado, prima dell'esito).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Segreti Magici Aggiuntivi:</b> impari 2 incantesimi a tua scelta da qualsiasi lista di classe (che puoi lanciare con i tuoi slot incantesimo).</p>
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
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Armature, Stile & Fioriture di Lama:</b> armature medie e scimitarra; scegli Duellare (+2 danni arma a una mano) o Due Armi (+Mod. CAR ai danni dell'arma secondaria). Con l'azione di Attacco la velocità aumenta di +3 m e puoi spendere 1 Ispirazione su colpo per Fioritura Difensiva (+dado a CA e danni), Fioritura Mobile (+dado danni, spinta 1,5 m + movimento con Reazione) o Fioritura Tagliente (+dado danni a creature adiacenti).</p>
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
            <p style="margin: 0;"><b>Lv. 14 — Conoscenza dell'Ombra:</b> 1 volta per Riposo Lungo (1 minuto, 1 Azione), assumi una forma d'ombra incorporea con Resistenza ai danni contundenti, perforanti e taglienti non magici e puoi passare spazi stretti.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiChiericoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #66ccff; font-size: 13px;">Vantaggi & Meccaniche Chiave del Chierico (0 slot incantesimo)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Incantesimi di Dominio (Lv. 1, 3, 5, 7, 9):</b> sempre preparati e non contano nel limite giornaliero di preparazione.</li>
            <li><b>Incanalare Divinità (Lv. 2+):</b> 1 uso (Lv.2), 2 usi (Lv.6), 3 usi (Lv.18) a Riposo Breve o Lungo; include <i>Scacciare Non Morti</i>, il potere del Dominio e <i>Recuperare Potere Divino</i> (Azione Bonus, 1 uso, recupera 1 slot di livello ≤ metà Bonus di Competenza arrotondato per eccesso, max 5° liv.).</li>
            <li><b>Distruggere Non Morti (Lv. 5+):</b> distrugge istantaneamente Non Morti che falliscono il TS contro <i>Scacciare Non Morti</i> se GS ≤ 1/2 (Lv.5), 1 (Lv.8), 2 (Lv.11), 3 (Lv.14), 4 (Lv.17).</li>
            <li><b>Colpo Divino / Incantesimi Potenti (Lv. 8+):</b> +1d8 danni extra 1 volta/turno con arma (+2d8 Lv.14) oppure +Mod. SAG ai danni dei trucchetti da Chierico (1 volta/bersaglio per lancio/turno).</li>
            <li><b>Intervento Divino (Lv. 10+):</b> 1 Azione, 1d100 ≤ livello Chierico per intervento divino (7 giorni di attesa se riesce, Riposo Lungo se fallisce; successo automatico senza tiro al Lv.20, sempre max 1 successo ogni 7 giorni).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">1. Dominio della Vita</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 1 — Discepolo della Vita:</b> incantesimi curativi di 1° livello o superiore curano +2 + livello dello slot incantesimo PF extra (oltre al tiro base).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Preservare Vita (Incanalare Divinità):</b> 1 Azione, riserva curativa pari a 5 x livello Chierico distribuita tra creature entro 9 m (max metà PF massimi per creatura; no non morti/costrutti).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Guaritore Benedetto:</b> quando lanci un incantesimo curativo di 1° liv. o superiore su un'altra creatura, recuperi anche tu 2 + livello dello slot PF.</p>
            <p style="margin: 0;"><b>Lv. 8 & 17 — Colpo Divino & Guarigione Suprema:</b> +1d8 danni radianti 1 volta/turno con arma (+2d8 al Lv.14); al Lv.17 curi sempre il massimo possibile con i dadi di cura degli incantesimi.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">2. Dominio della Luce</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 1 — Bagliore Protettivo:</b> Reazione (Mod. SAG usi/Riposo Lungo) quando una creatura entro 9 m che vedi ti attacca: Svantaggio al tiro per colpire (non se Accecato/Incapacitato).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Radianza dell'Alba (Incanalare Divinità):</b> 1 Azione, dissipa oscurità magica in raggio 9 m; nemici nell'area fanno TS Costituzione o subiscono 2d10 + livello Chierico danni radianti (metà se riescono).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Bagliore Migliorato:</b> puoi usare <i>Bagliore Protettivo</i> quando una creatura visibile entro 9 m attacca un'altra creatura (non solo te).</p>
            <p style="margin: 0;"><b>Lv. 8 & 17 — Incantesimi Potenti & Corona di Luce:</b> +Mod. SAG ai danni dei trucchetti (Lv.8); al Lv.17 (1 Azione, 1/Riposo Lungo, 1 min) luce solare brillante 18 m + fioca 18 m e nemici hanno Svantaggio vs TS contro incantesimi che infliggono danni da fuoco o radianti.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">3. Dominio della Guerra</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 1 — Sacerdote della Guerra:</b> quando usi l'Azione di Attacco puoi fare 1 attacco con arma con Azione Bonus (Mod. SAG usi/Riposo Lungo).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Colpo Guidato (Incanalare Divinità):</b> quando effettui un tiro per colpire puoi aggiungere +10 al tiro (dopo aver visto il d20, prima che l'esito sia annunciato).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Benedizione del Dio della Guerra:</b> puoi usare <i>Colpo Guidato</i> quando un'altra creatura visibile entro 9 m effettua un tiro per colpire.</p>
            <p style="margin: 0;"><b>Lv. 8 & 17 — Colpo Divino & Avatar della Battaglia:</b> +1d8 danni extra del tipo dell'arma 1 volta/turno (+2d8 al Lv.14); al Lv.17 ottieni Resistenza ai danni contundenti, perforanti e taglienti da armi non magiche.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">4. Dominio dell'Inganno</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 1 — Benedizione del Trickster:</b> 1 Azione (fino a Riposo Lungo o finché non usi di nuovo su te/altri) per dare a 1 creatura toccata (incluso te) Vantaggio alle prove di Destrezza (Furtività).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Duplicazione Spettrale (Incanalare Divinità):</b> 1 Azione, crea 1 duplicato illusorio per 1 min (Concentrazione); con Azione Bonus muovi il duplicato fino a 9 m e lanci incantesimi come se fossi nella sua posizione (Vantaggio se tu e duplicato siete entro 1,5 m dal bersaglio).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Mantello dell'Inganno:</b> Azione Bonus (1/Riposo Breve o Lungo) per diventare Invisibile fino alla fine del tuo prossimo turno (termina se attacchi o lanci un incantesimo).</p>
            <p style="margin: 0;"><b>Lv. 8 & 17 — Colpo Divino & Duplicazione Migliorata:</b> +1d8 danni da veleno 1 volta/turno con arma (+2d8 al Lv.14); al Lv.17 crei fino a 4 duplicati con <i>Duplicazione Spettrale</i> e puoi muoverli tutti con Azione Bonus.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">5. Dominio della Tempesta</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 1 — Ira della Tempesta:</b> Reazione (Mod. SAG usi/Riposo Lungo) quando una creatura entro 1,5 m che vedi ti colpisce: TS Destrezza o subisce 2d8 danni da fulmine o tuono (metà se riesce; +1d8 per livello di slot speso se usato con incantesimo di ritorsione).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Colpo Distruttivo (Incanalare Divinità):</b> quando tiri danni da fulmine o tuono, invece di tirare i dadi puoi infliggere il danno massimo.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Colpo Tonante:</b> quando infliggi danni da fulmine a una creatura Grande o inferiore con un incantesimo, puoi spingerla fino a 3 m lontano da te.</p>
            <p style="margin: 0;"><b>Lv. 8 & 17 — Colpo Divino & Nato dalla Tempesta:</b> +1d8 danni da tuono 1 volta/turno con arma (+2d8 al Lv.14); al Lv.17 ottieni velocità di volo permanente pari alla velocità a piedi quando non sei sottoterra o al chiuso.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">6. Dominio della Conoscenza</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 1 — Benedizione della Conoscenza:</b> impari 2 lingue e ottieni competenza (con Bonus di Competenza raddoppiato) in 2 abilità a scelta tra Arcana, Storia, Natura o Religione.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Conoscenza delle Ere (Incanalare Divinità):</b> 1 Azione, per 10 min ottieni competenza in 1 abilità o strumento a tua scelta.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Lettura dei Pensieri (Incanalare Divinità):</b> 1 Azione, leggi i pensieri superficiali di 1 creatura entro 18 m (TS Saggezza; puoi lanciare <i>Suggestione</i> senza slot su di lei, 1/Riposo Breve o Lungo).</p>
            <p style="margin: 0;"><b>Lv. 8 & 17 — Incantesimi Potenti & Visioni Sapienti:</b> +Mod. SAG ai danni dei trucchetti (Lv.8); al Lv.17 ottieni vista/percezione intuitiva su luoghi e creature come <i>Vista del Vero</i>/presagi speciali secondo il privilegio.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiDruidoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #7bed9f; font-size: 13px;">Vantaggi & Meccaniche Chiave del Druido (0 slot incantesimo per Forma Selvatica)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Forma Selvatica (Lv. 2+):</b> 1 Azione (0 slot), 2 usi / Riposo Breve o Lungo, durata = metà livello Druido ore (arrotondato per difetto, min. 1 ora). Base Lv.2: GS ≤ 1/4, niente volo/nuoto. Dal Lv.4: GS ≤ 1/2 + nuoto. Dal Lv.8: GS ≤ 1 + volo e nuoto.</li>
            <li><b>Compagno Selvaggio (Lv. 2+, opzione Tasha):</b> 1 uso di Forma Selvatica per lanciare <i>Evoca Famiglio</i> (Folletto, senza M, durata = metà livello Druido ore, min. 1).</li>
            <li><b>Senza Età & Incantesimi della Natura (Lv. 18+):</b> invecchi 1 anno fisico ogni 10 anni; lanci incantesimi da Druido in Forma Selvatica (V e S in forma bestia; no M salvo privilegi/oggetti).</li>
            <li><b>Arcidruido (Lv. 20+):</b> Forma Selvatica ILLIMITATA (0 costi); ignori V, S e componenti M prive di costo/consumo sia in forma normale sia in Forma Selvatica.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">1. Circolo della Luna</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Forma Selvatica di Combattimento & Forme Potenti:</b> usi Forma Selvatica con <b>Azione Bonus</b> (0 slot) e con Azione Bonus puoi spendere 1 slot incantesimo per recuperare <b>1d8 PF per livello dello slot</b>; trasformazione fino a <b>GS 1</b> (poi GS = metà livello Druido dal Lv.6).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Colpi Primordiali:</b> attacchi in Forma Selvatica contano come magici per superare resistenze e immunità ai danni non magici.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Forma Elementale:</b> spendi 2 usi di Forma Selvatica insieme per trasformarti in un Elementale dell'Aria, della Terra, del Fuoco o dell'Acqua.</p>
            <p style="margin: 0;"><b>Lv. 14 — Mille Forme:</b> lanci <i>Mutare Forma</i> a volontà (0 slot).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">2. Circolo della Terra</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Trucchetto Bonus & Recupero Naturale:</b> impari 1 trucchetto extra da Druido; durante un Riposo Breve puoi recuperare slot incantesimo (1 volta/Riposo Lungo, somma livelli ≤ metà livello Druido arrotondato per eccesso, nessuno di 6° liv.+).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3, 5, 7, 9 — Incantesimi del Circolo:</b> ottieni sempre preparati gli incantesimi tematici del tuo ambiente (Artico, Costa, Deserto, Foresta, Montagna, Palude o Prateria).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Camminare nella Boscaglia:</b> ti muovi su terreno difficile non magico senza costi extra e attraversi piante non magiche senza subire danni/impedimenti (Vantaggio ai TS contro piante create magicamente).</p>
            <p style="margin: 0;"><b>Lv. 10 & 14 — Guardiano della Natura & Santuario della Natura:</b> Lv.10: 1 Azione (0 slot) per aura di 9 m (1 min Concentrazione) con <i>Corteccia</i> (+10 PF temp. a inizio turno) o <i>Roveto</i> (terreno difficile per nemici); Lv.14: immune a malattie e veleno + non puoi essere Affascinato o Spaventato da Elementali o Folletti.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">3. Circolo delle Spore</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Alone di Spore & Entità Simbiotica:</b> Reazione (3 m) per 1d4 danni necrotici (TS Costituzione nega; scala a 1d6 Lv.6, 1d8 Lv.10, 1d10 Lv.14). Con 1 uso di Forma Selvatica attivi <i>Entità Simbiotica</i> (10 min o fino a fine PF temp.): 4 x livello Druido PF temp., +1d6 danni necrotici con armi e <i>Alone di Spore</i> infligge doppio danno.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Servo Fungino:</b> se una creatura Piccola o Media muore entro 3 m da te, Reazione per rianimarla con 1 PF (1h; attacco/movimento con Azione Bonus, 1d4 + Mod. SAG veleno/necrotico).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Spore Infette:</b> con Azione Bonus lanci spore fino a 9 m (1 min): TS Costituzione o 2d4 danni necrotici a inizio turno (scala a 2d6 al Lv.14).</p>
            <p style="margin: 0;"><b>Lv. 14 — Corpo delle Spore:</b> non puoi essere Accecato, Assordato, Avvelenato o Spaventato; immunità ai colpi critici (salvo se Incapacitato).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">4. Circolo delle Stelle</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Carta Astrale & Forma Stellare:</b> lanci <i>Guida</i> senza slot e <i>Dardo Guidato</i> gratis (Mod. SAG usi/Riposo Lungo). Spendi 1 uso di Forma Selvatica per <i>Forma Stellare</i> (10 min, Azione Bonus): <i>Arciere</i> (Azione Bonus attacco a distanza 1d8 + Mod. SAG radiante), <i>Calice</i> (+1d8 + Mod. SAG cure quando lanci incantesimo curativo) o <i>Drago</i> (min. 10 su d20 per prove INT/SAG e Concentrazione).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Presagi Cosmici:</b> a fine Riposo Lungo tiri 1 dado (es. 1d6): con numero pari <i>Sciagura</i> (Reazione, -dado a tiro creatura entro 9 m) o dispari <i>Fortuna</i> (Reazione, +dado a tiro creatura entro 9 m).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Costellazioni Lucenti:</b> dadi di <i>Arciere</i> e <i>Calice</i> salgono a 2d8 + Mod. SAG; <i>Drago</i> ti concede velocità di volo 6 m (fluttui/voli).</p>
            <p style="margin: 0;"><b>Lv. 14 — Piena Stellare:</b> <i>Forma Stellare</i> ti conferisce Resistenza ai danni contundenti, perforanti e taglienti non magici.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiEvocatoreHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ff9900; font-size: 13px;">Vantaggi & Meccaniche Chiave dell'Evocatore (0 slot incantesimo per Evocazione)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Rito di Soggiogamento (Lv. 1+):</b> 1 Azione su creatura non-umanoide entro 18 m con ≤ metà PF max e GS consentito; 1d20 + Mod. SAG (≤10 fallisce; 11–14: 2d6; 15–19/20 non nat.: 2d8; 20 nat.: 2d12). Dadi ≥ PF attuali = entra in riserva (max 3 soggiogamenti/giorno a Riposo Lungo; max 9 in riserva; rilascio con Azione Bonus, o a Riposo Breve/Lungo per estrarre l'Anima).</li>
            <li><b>Evocazione del Servo (Lv. 1+):</b> 1 Azione (o Azione Bonus 1/Riposo Breve o Lungo dal Lv.7), PF = 1d10 + Mod. SAG (2d6 + Mod. SAG dal Lv.9), immune a condizioni/effetti di stato e controllo/manipolazione nemica; a 0 PF è distrutta fino a Riposo Lungo. Max 1 evocazione attiva salvo sottoclasse.</li>
            <li><b>Legame Mentale (Lv. 2+) & Comunione Telepatica Legata (Lv. 18+):</b> telepatia 180 m (illimitata sullo stesso piano al Lv.18) e visione/udito tramite l'evocazione.</li>
            <li><b>Soggiogamento Inesorabile (Lv. 11+) & Sostentamento Magico (Lv. 15+):</b> d20 1–4 naturale vale 11 naturale al Lv.11; 1/Riposo Lungo evocazione a 0 PF resta a 1 PF con 2 x Livello di Evocazione PF temp. al Lv.15.</li>
            <li><b>Signore Supremo delle Evocazioni (Lv. 20+):</b> 1 creatura spettrale di Liv.1–2 a inizio scontro se riserva vuota + Forma Unificata (1/Riposo Lungo, 1 Azione, 1 min).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">1. Via del Sacrificio Arcano</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Patto di Sangue:</b> sacrifichi un servo evocato per ottenere PF temporanei (2 x livello di evocazione) e bonus +1 (o +2) ai tiri per colpire/danni per 1 minuto.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Transferimento Vitale:</b> con Reazione trasferisci danni subiti su un servo evocato entro 9 m.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Esplosione d'Anima:</b> quando un servo muore o viene sacrificato, esplode in un raggio di 3 m infliggendo danni necrotici/forza (TS Costituzione dimezza).</p>
            <p style="margin: 0;"><b>Lv. 14 — Mietitore d'Anime:</b> recuperi PF e riduci il costo/difficoltà di soggiogamento quando sconfiggi una creatura soggiogata o legata.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">2. Via del Rungitore d'Anime</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Risonanza dell'Anima:</b> le creature evocate ottengono danni extra psichici o necrotici e possono spaventare/disorientare con un grido spettrale.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Grido Spettrale:</b> 1 Azione (o con il servo) per un'onda d'urto psichica/sonora su TS Saggezza o Costituzione.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Legame d'Ombra:</b> il servo può muoversi/agire attraverso ombre o luce fioca e ottenere Resistenza ai danni non magici.</p>
            <p style="margin: 0;"><b>Lv. 14 — Sinfonia delle Anime:</b> potenzia attacchi e TS delle evocazioni attive e infligge danni psichici ai nemici vicini.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">3. Via del Dominatore di Branchi</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Branco Coordinato:</b> puoi mantenere fino a 2 evocazioni attive contemporaneamente (con limiti di GS/livello della sottoclasse) e coordinarne gli attacchi.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Tattiche del Branco:</b> i servi ottengono Vantaggio quando un alleato o un altro servo è entro 1,5 m dal bersaglio.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Istinto del Capobranco:</b> +velocità e +iniziativa/mobilità per te e per le creature evocate.</p>
            <p style="margin: 0;"><b>Lv. 14 — Furia del Branco:</b> gli attacchi del branco infliggono danni extra e mantengono alta pressione sul bersaglio.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiGuerrieroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #66ccff; font-size: 13px;">Vantaggi & Meccaniche Chiave del Guerriero (0 slot incantesimo base)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Stile di Combattimento (Lv. 1+):</b> 1 stile permanente (Tiro con l'Arco, Difesa, Duellare, Armi Grandi, Protezione, Due Armi, Guerriero Cieco, Intercettazione o Tecnica Superiore).</li>
            <li><b>Recuperare Energie (Lv. 1+):</b> Azione Bonus, recupera 1d10 + livello Guerriero PF (1 uso / Riposo Breve o Lungo).</li>
            <li><b>Azione Impetuosa (Lv. 2+):</b> 1 Azione extra nel turno (1 uso / Riposo Breve o Lungo; 2 usi dal Lv.17; max 1 volta/turno).</li>
            <li><b>Attacco Extra (Lv. 5, 11, 20):</b> 2 attacchi (Lv.5), 3 attacchi (Lv.11) e 4 attacchi (Lv.20) per Azione di Attacco.</li>
            <li><b>Indomabile (Lv. 9+):</b> ritira un TS fallito (1 uso Lv.9, 2 Lv.13, 3 Lv.17 per Riposo Lungo).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">1. Campione</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Critico Migliorato:</b> i tuoi attacchi con arma mettono a segno un Colpo Critico con un 19 o 20 sul d20.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 7 — Atleta Straordinario:</b> +metà Bonus di Competenza (arrotondato per difetto) alle prove di Forza, Destrezza e Costituzione non già competenti; salto in lungo +0,3 m x Mod. FOR.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Stile di Combattimento Aggiuntivo:</b> scegli un secondo Stile di Combattimento.</p>
            <p style="margin: 0;"><b>Lv. 15 & 18 — Critico Superiore & Guaritore:</b> Colpo Critico su 18–20 (Lv.15); all'inizio di ciascun tuo turno recuperi 5 + Mod. COS PF se hai ≤ metà PF max e non sei a 0 PF (Lv.18).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">2. Maestro della Battaglia</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Superiorità in Combattimento:</b> 4 dadi di superiorità 1d8 (5 al Lv.7, 6 al Lv.15; ricarica a Riposo Breve o Lungo) e 3 manovre (5 Lv.7, 7 Lv.10, 9 Lv.15) su CD = 8 + Comp. + Mod. FOR o DES (es. <i>Attacco Sbilanciante</i>, <i>Parata</i>, <i>Manovra di Precisione</i>, <i>Riposta</i>, <i>Attacco Disarmante</i>).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 7 — Conosci il Tuo Nemico:</b> osservando/interagendo 1 min scopri dati comparativi su FOR/DES/COS/CA/PF/livelli di classe rispetto a te.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Superiorità Migliorata:</b> i dadi di superiorità salgono a 1d10.</p>
            <p style="margin: 0;"><b>Lv. 15 & 18 — Implacabile & Superiorità Suprema:</b> se tiri Iniziativa con 0 dadi di superiorità recuperi 1 dado (Lv.15); dadi a 1d12 (Lv.18).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Cavaliere Mistico</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Incantesimi (INT) & Arma Vincolata:</b> incantatore preparato/conosciuto basato su Intelligenza (CD = 8 + Comp. + Mod. INT; attacco = Comp. + Mod. INT; slot di 1/3 di progressione; rituali Lv.1+); rituale 1h per vincolare fino a 2 armi (non puoi essere disarmato a meno che non sei Incapacitato).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 7 — Magia di Guerra:</b> quando usi l'Azione per lanciare un trucchetto, puoi effettuare 1 attacco con arma come Azione Bonus.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Colpo Mistico:</b> quando colpisci una creatura con un attacco con arma, il bersaglio ha Svantaggio al prossimo TS contro un incantesimo che lanci prima della fine del tuo prossimo turno.</p>
            <p style="margin: 0;"><b>Lv. 15 & 18 — Teletrasporto Arcano & Magia di Guerra Migliorata:</b> teletrasporto fino a 9 m quando usi Azione Impetuosa (Lv.15); attacco con arma come Azione Bonus quando usi l'Azione per lanciare qualsiasi incantesimo da Cavaliere Mistico (Lv.18).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">4. Cavaliere Rune</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Incidere Rune:</b> conosci 2 rune (3 Lv.7, 4 Lv.10, 5 Lv.15) su oggetti indossati/impugnati (1/Riposo Breve o Lungo per effetto attivo; es. <i>Fuoco</i>, <i>Gelo</i>, <i>Pietra</i>, <i>Tempesta</i>, <i>Nuvola</i>, <i>Collina</i>).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Crescita del Gigante:</b> Azione Bonus (Mod. COS usi/Riposo Lungo) per taglia Grande per 1 min, Vantaggio prove/TS Forza e +1d6 danni extra 1 volta/turno con arma o colpo senz'armi.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 7 — Scudo delle Rune:</b> Reazione (Mod. COS usi/Riposo Lungo) per costringere un attaccante entro 18 m a ripetere il tiro per colpire o, se colpisce un altro bersaglio entro 18 m, fargli subire quei danni.</p>
            <p style="margin: 0;"><b>Lv. 10, 15 & 18 — Crescita Migliorata, Maestro delle Rune & Taglia Enorme:</b> dado 1d8 (Lv.10), 2 usi/Riposo Breve o Lungo per runa (Lv.15) e taglia Enorme (Lv.18).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">5. Guerriero Psionico</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Energia Psionica:</b> dadi di energia psionica 1d6 (2 x Bonus di Competenza usi / Riposo Lungo; 1/Riposo Breve gratis) per <i>Colpo Psionico</i> (+1d6 forza), <i>Colpo Protettivo</i> (Reazione riduce danno di 1d6 + Mod. INT) o <i>Balzo Psionico</i> (Azione Bonus +6 m volo fino a fine turno).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 7 — Telecinesi Psionica:</b> lancia <i>Telecinesi</i> senza componenti (usa Mod. INT per prove/CD; 1/Riposo Lungo o 1 dado psionico).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Guardiano della Mente:</b> immunità a Affascinato e Spaventato + 1 Azione Bonus per recuperare 1 dado psionico (1/Riposo Lungo).</p>
            <p style="margin: 0;"><b>Lv. 15 & 18 — Padronanza Psionica:</b> 1/Riposo Lungo lanci <i>Telecinesi</i> senza slot; al Lv.18 i dadi di energia psionica salgono a 1d12.</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiLadroHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #ffcc00; font-size: 13px;">Vantaggi & Meccaniche Chiave del Ladro (0 slot incantesimo base)</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Attacco Furtivo (Lv. 1+):</b> 1 volta/turno su colpo con arma <i>Accortezza</i> o a distanza con Vantaggio o alleato del bersaglio (non Incapacitato) entro 1,5 m, e nessuno Svantaggio: 1d6 al Lv.1 fino a 10d6 al Lv.19.</li>
            <li><b>Competenza (Lv. 1, 6) & Gergo dei Ladri (Lv. 1):</b> raddoppi il Bonus di Competenza su 2 abilità/strumenti al Lv.1 e su altre 2 al Lv.6.</li>
            <li><b>Azione Scaltrissima (Lv. 2+):</b> Azione Bonus per <i>Scattare</i>, <i>Disimpegnarti</i> o <i>Nasconderti</i>.</li>
            <li><b>Schivata Evasiva (Lv. 5+) & Eludere la Mente (Lv. 7+):</b> TS Destrezza per dimezzare danni = 0 su successo / metà su fallimento; Reazione per dimezzare 1 attacco visto.</li>
            <li><b>Abilità Affinata (Lv. 11+), Cieco Sesto Senso (Lv. 14+), Mente Sdruccievole (Lv. 15+), Elusivo (Lv. 18+) & Colpo di Fortuna (Lv. 20+):</b> d20 ≤ 9 vale 10 su prove competenti; percezione entro 3 m se senti; TS Saggezza competente; niente Vantaggio contro di te (se non Incapacitato); 1 successo automatico / Riposo Breve o Lungo.</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">1. Ladro (Thief)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Mano Veloce & Secondo Storia:</b> usi <i>Azione Scaltrissima</i> per <i>Destrezza di Mano</i>, disinnescare trappole/aprire serrature con strumenti da ladro o <i>Usare un Oggetto</i>; scalare non costa movimento extra e salto in lungo +0,3 m x Mod. DES.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Furtività Suprema:</b> Vantaggio alle prove di Destrezza (Furtività) se ti muovi a non più di metà velocità nel turno.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 13 — Usare Oggetto Magico:</b> ignori tutti i requisiti di classe, razza e livello per usare/sintonizzarti con oggetti magici.</p>
            <p style="margin: 0;"><b>Lv. 17 — Riflessi del Ladro:</b> nel 1° round di ogni combattimento effettui 2 turni completi (su due iniziative distinte; non agisci nello stesso turno in cui agisci come Sorpreso).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">2. Assassino</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Competenze & Assassinio:</b> kit da camuffamento e kit da avvelenatore; Vantaggio ai tiri per colpire contro creature che non hanno ancora agito nel combattimento, e qualsiasi colpo che colpisce una creatura <b>Sorpresa</b> è un <b>Colpo Critico</b> automatico.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Esperto d'Infiltrazione:</b> crei false identità convincenti in 7 giorni e 25 mo.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 13 — Impostore:</b> imiti perfettamente il discorso, la scrittura e il comportamento di una persona osservata per almeno 3 ore.</p>
            <p style="margin: 0;"><b>Lv. 17 — Colpo Letale:</b> quando colpisci una creatura Sorpresa, deve superare un TS Costituzione (CD = 8 + Comp. + Mod. DES) o subire il <b>doppio dei danni</b> dell'attacco.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">3. Imbroglione Arcano (Arcane Trickster)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Incantesimi (INT) & Mano Magica Astuta:</b> incantatore basato su Intelligenza (CD = 8 + Comp. + Mod. INT; attacco = Comp. + Mod. INT; 1/3 slot, principalmente Illusione/Ammaliamento); <i>Mano Magica</i> è invisibile e attivabile/spostabile con Azione Bonus.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Imboscata Magica:</b> se sei Nascosto quando lanci un incantesimo, il bersaglio ha Svantaggio al TS contro quell'incantesimo.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 13 — Inganno Versatile:</b> con Azione Bonus usi <i>Mano Magica</i> per distrarre una creatura entro 1,5 m, ottenendo Vantaggio ai tiri per colpire contro di lei in quel turno.</p>
            <p style="margin: 0;"><b>Lv. 17 — Ladro di Incantesimi:</b> con Reazione rubi la conoscenza di 1 incantesimo di 1°–4° livello lanciato da una creatura entro 9 m (TS INT della creatura; 1/Riposo Lungo, 8h per lanciarlo con slot della tabella).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">4. Scout</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Schermagliatore & Sopravvissuto:</b> Reazione per muoverti fino a metà velocità senza provocare attacchi di opportunità quando un nemico termina il turno entro 1,5 m da te; competenza (e raddoppio) in Natura e Sopravvivenza.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Mobilità Superiore:</b> velocità a piedi +3 m (+4,5 m in arrampicata e nuoto).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 13 — Imboscata del Maestro:</b> Vantaggio all'Iniziativa + tu e alleati entro 9 m che non sono Incapacitati avete Vantaggio ai tiri per colpire nel 1° round se non eravate Sorpresi.</p>
            <p style="margin: 0;"><b>Lv. 17 — Colpo Letale Multiplo:</b> quando usi l'Azione di Attacco nel tuo turno puoi fare 1 attacco aggiuntivo contro una creatura diversa usando una diversa arma o attacco (1 volta/turno).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">5. Inquisitore</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Orecchio per l'Inganno, Occhio per il Dettaglio & Intuizione Perspicace:</b> d20 ≤ 7 vale 8 su Intuizione per capire bugie; Azione Bonus per percezione/indagine rapida; Azione Bonus + Saggezza (Intuizione) vs Carisma (Inganno) per attivare Attacco Furtivo senza Vantaggio o alleato (1 min).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 9 — Occhio Infallibile:</b> con 1 Azione (e movimento ≤ metà velocità) individui illusioni, mutaforma o magia attiva su 1 creatura entro 9 m (usi = Mod. SAG, min. 1, per Riposo Lungo).</p>
            <p style="margin: 0;"><b>Lv. 13 & 17 — Colpo Penetrante & Occhio del Maestro:</b> +3d6 danni Attacco Furtivo contro il bersaglio di <i>Intuizione Perspicace</i> (Lv.13); Vantaggio ai tiri per colpire contro quel bersaglio (Lv.17).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiMagoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #66ccff; font-size: 13px;">Vantaggi & Meccaniche Chiave del Mago</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>CD TS & Bonus Attacco (Lv. 1+):</b> CD = 8 + Bonus di Competenza + Mod. Intelligenza; Bonus Attacco = Bonus di Competenza + Mod. Intelligenza.</li>
            <li><b>Libro, Preparazione & Rituali (Lv. 1+):</b> inizi con 6 incantesimi di 1° liv. (+2 per livello Mago); prepari Mod. INT + livello Mago (min. 1) a Riposo Lungo; lanci come Rituale (+10 min, 0 slot) incantesimi del libro con tag <i>Rituale</i> anche se non preparati.</li>
            <li><b>Recupero Arcano (Lv. 1+):</b> 1/giorno a fine Riposo Breve recuperi slot spesi con somma livelli ≤ metà livello Mago (arrotondato per eccesso; nessuno di 6° liv.+).</li>
            <li><b>Sapienza della Scuola (Lv. 2+):</b> costo in mo e tempo per trascrivere nel libro incantesimi della scuola scelta dimezzati.</li>
            <li><b>Maestria negli Incantesimi (Lv. 18+) & Incantesimi Firma (Lv. 20+):</b> 1 incantesimo di 1° liv. e 1 di 2° liv. al livello base senza slot finché preparati (cambiabili dopo 8h di studio a Riposo Lungo); 2 incantesimi di 3° liv. sempre preparati e lanciabili 1 volta ciascuno al 3° liv. senza slot (ricarica a Riposo Breve o Lungo).</li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff7675;">1. Scuola di Invocazione</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Plasmare Incantesimi:</b> su incantesimo di Invocazione che colpisce altre creature visibili, scegli fino a <b>1 + livello dello slot</b> creature: superano automaticamente il TS (se previsto) e subiscono <b>0 danni</b>.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Potente Trucchetto:</b> su TS riuscito contro un tuo trucchetto con danni, la creatura subisce comunque <b>metà danno</b> (nessun altro effetto).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Invocazione Potenziata:</b> +Mod. Intelligenza a <b>1 tiro per i danni</b> di qualsiasi incantesimo da Mago di Invocazione (1 volta per lancio).</p>
            <p style="margin: 0;"><b>Lv. 14 — Sovraccarico:</b> su incantesimo da Mago di 1°–5° liv. che infligge danni, puoi infliggere il <b>danno massimo</b>. Usarlo una 2ª volta o più prima di un Riposo Lungo infligge <b>2d12 danni necrotici per livello dello slot</b> (ignora resistenze/immunità; +1d12 a ogni uso successivo nello stesso riposo lungo).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">2. Scuola di Abiurazione</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Guardia Arcana:</b> guardia con <b>2 x livello Mago + Mod. INT PF</b> (fino a 0 PF o Riposo Lungo); assorbe danni per prima e recupera <b>2 x livello slot PF</b> quando lanci un incantesimo di Abiurazione di 1° liv.+.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Proiezione della Guardia:</b> Reazione quando una creatura visibile entro 9 m subisce danni per farli assorbire dalla tua Guardia Arcana.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Abiurazione Avanzata:</b> +Bonus di Competenza alle prove di caratteristica di incantesimi di Abiurazione (es. <i>Controincantesimo</i> o <i>Dissolvi Magie</i> contro livello superiore).</p>
            <p style="margin: 0;"><b>Lv. 14 — Resistenza Arcana:</b> Vantaggio ai TS contro incantesimi + Resistenza ai danni degli incantesimi (qualsiasi tipo).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">3. Scuola di Necromanzia</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Raccolto Tetro:</b> 1/turno, uccidendo 1+ creature con incantesimo di 1° liv.+, recuperi <b>2 x livello slot PF</b> (<b>3 x livello slot</b> se di Necromanzia; no costrutti/non morti).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Servitore Non Morto:</b> impari <i>Animare Morti</i>, animi +1 creatura extra e i non morti creati/controllati hanno <b>+Livello Mago PF massimi</b> e +Bonus di Competenza ai danni con arma.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Corruzione Necrotica:</b> Resistenza ai danni necrotici e PF massimi non riducibili.</p>
            <p style="margin: 0;"><b>Lv. 14 — Comandare Non Morti:</b> 1 Azione su 1 Non Morto entro 18 m; TS Carisma o sotto il tuo controllo (INT 12+ ripete ogni ora; INT 8+ Vantaggio).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">4. Scuola di Illusione</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Illusione Migliorata:</b> impari <i>Illusione Minore</i> (ignori componenti S e M; durata raddoppiata, 1 min o come previsto).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Illusione Malleabile:</b> 1 Azione (0 slot) per modificare aspetto o suono di un'Illusione attiva entro 36 m.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Illusione Illusoria:</b> su Illusione di 1° liv.+, rendi <b>1 oggetto non magico inanimato</b> dell'illusione <b>reale per 1 minuto</b> (0 slot extra; non infligge danni diretti né ferisce creature).</p>
            <p style="margin: 0;"><b>Lv. 14 — Realtà Illusoria:</b> su Illusione di 1° liv.+, rendi <b>1 elemento non magico</b> dell'illusione <b>reale per 1 minuto</b> (anche in modo più ampio/flessibile a discrezione del DM per effetti non letali).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">5. Scuola di Trasmutazione</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Alchimia Minore:</b> 1 Azione per trasformare proprietà fisiche di 10 cm³ di materiale non magico in un altro materiale non magico (1 ora).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Pietra del Trasmutatore:</b> a Riposo Breve/Lungo crei 1 pietra (1 alla volta): +3 m velocità, TS Costituzione competente, Scurovisione 18 m o Resistenza a 1 danno (acido, freddo, fuoco, fulmine o tuono).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Mutamorfosi:</b> impari <i>Metamorfosi</i>; 1/Riposo Breve o Lungo ti trasformi in Bestia GS ≤ 1 senza slot.</p>
            <p style="margin: 0;"><b>Lv. 14 — Maestro Trasmutatore:</b> 1 Azione (consuma la Pietra): trasforma oggetto non magico (es. fino a 1.500 mo), rimuove maledizioni/malattie/veleni e cura tutti i PF a 1 creatura toccata, oppure lancia <i>Rianimare i Morti</i> senza materiali/slot (1/Riposo Lungo).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">6. Scuola di Divinazione</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Presagi (Portent):</b> a fine Riposo Lungo tiri <b>2d20</b> (<b>3d20</b> dal Lv.14) e annoti i risultati; 1 volta/turno sostituisci un tiro per colpire, prova di caratteristica o TS tuo o di una creatura visibile (prima del tiro/esito; 1 uso per dado).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Divinazione Esperta:</b> lanciando un incantesimo di Divinazione di 2° liv.+ con slot, recuperi 1 slot speso di livello inferiore (max 5° liv.).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Terzo Occhio:</b> Azione Bonus (1/Riposo Breve o Lungo), 1 visione/senso potenziato per 1 ora (Scurovisione 18 m, Visione Eterea 18 m, Comprendere Linguaggi o Vista del Vero 3 m).</p>
            <p style="margin: 0;"><b>Lv. 14 — Presagi Maggiori:</b> tiri <b>3d20</b> anziché 2d20 per <i>Presagi</i> a fine Riposo Lungo.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ff9900;">7. Scuola di Ammaliamento</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Sguardo Ipnotico:</b> 1 Azione su 1 creatura entro 1,5 m; TS Saggezza o <b>Affascinata</b> fino a fine prossimo turno (velocità 0, incapacitata, no attacchi/interazioni con altri; termina su danni, distanza > 1,5 m senza vista/udito o nuova azione; mantenibile con Azione).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Fascino Istintivo:</b> Reazione quando una creatura entro 18 m ti attacca; TS Saggezza o cambia bersaglio / manca se non ci sono bersagli validi (riutilizzabile dopo Riposo Lungo o su successo TS; 1 volta/24h per creatura).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Modificare Memorie:</b> su Ammaliamento di 1° liv.+ che Affascina, la creatura <b>non ricorda</b> di essere stata Affascinata da te (e puoi alterare brevemente il ricordo).</p>
            <p style="margin: 0;"><b>Lv. 14 — Incantesimi Multipli:</b> su Ammaliamento di 1° liv.+ a 1 solo bersaglio, bersagli <b>1 creatura aggiuntiva</b> entro gittata (stesso slot, niente componenti extra).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">8. Scuola di Evocazione</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Evocazione Minore / Rapida:</b> 1 Azione per creare/manifestare un oggetto non magico semplice o effetto minore (fino a 1 m / 0,9 m, senza danni diretti, 1 ora).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Trasposizione Benigna:</b> 1 Azione (1/Riposo Lungo; si ricarica anche lanciando un incantesimo di Evocazione di 1° liv.+), teletrasporto fino a 9 m o scambio con alleato consenziente Piccola/Media entro 9 m.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Evocazione Protetta:</b> creature evocate con Evocazione ottengono +Mod. Costituzione PF temporanei (o protezione della scuola) e non perdi Concentrazione su Evocazione per i danni subiti.</p>
            <p style="margin: 0;"><b>Lv. 14 — Evocazione Potenziata:</b> creature evocate con Evocazione ottengono +30 PF temporanei (o bonus previsto) e attacchi magici contro resistenze/immunità.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">9. Lama Arcana (Bladesinging)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 2 — Competenze & Cantar di Lama:</b> armature leggere, 1 arma mischia a 1 mano e Destrezza (Acrobazia); Azione Bonus (usi = Bonus Competenza / Riposo Lungo, 1 min; termina con armatura media/pesante, scudo o attacco a due mani/su arma a due mani): <b>+Mod. INT alla CA</b>, <b>+3 m velocità</b>, Vantaggio Acrobazia e <b>+Mod. INT ai TS Costituzione per Concentrazione</b>.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Attacco Extra (Con Trucchetto):</b> 2 attacchi con Azione di Attacco e puoi lanciare 1 trucchetto al posto di 1 attacco.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 10 — Difesa Canta-Lama:</b> durante <i>Cantar di Lama</i>, Reazione e 1 slot incantesimo riducono danni di <b>5 x livello dello slot</b>.</p>
            <p style="margin: 0;"><b>Lv. 14 — Canzone della Vittoria:</b> durante <i>Cantar di Lama</i>, +Mod. INT ai danni di ogni attacco con arma da mischia (1 volta/colpo).</p>
        </div>
    </div>
`;

const zonaSottoclassiEVantaggiMonacoHtml = `
    <div style="background: #1a1a1a; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px; line-height: 1.5;">
        <b style="color: #7bed9f; font-size: 13px;">Vantaggi & Meccaniche Chiave del Monaco</b>
        <ul style="margin: 6px 0 0 18px; padding: 0;">
            <li><b>Difesa Senza Armatura (Lv. 1+) & Arti Marziali (Lv. 1+):</b> CA = 10 + Mod. DES + Mod. SAG (senza armatura/scudo); dado 1d4 (1d6 Lv.5, 1d8 Lv.11, 1d10 Lv.17), DES su colpire/danni e 1 colpo senz'armi con Azione Bonus dopo l'azione di Attacco.</li>
            <li><b>Ki (Lv. 2+):</b> punti pari al livello Monaco (ricarica a Riposo Breve o Lungo; CD = 8 + Comp. + Mod. SAG) per <i>Raffica di Colpi</i> (2 colpi senz'armi con Azione Bonus, 1 Ki), <i>Difesa Paziente</i> (Schivata con Azione Bonus, 1 Ki) o <i>Passo del Vento</i> (Disimpegno o Scatto con Azione Bonus + salto x2 nel turno, 1 Ki).</li>
            <li><b>Movimento Senza Armatura (Lv. 2+):</b> +3 m (+4,5 m Lv.6, +6 m Lv.10, +7,5 m Lv.14, +9 m Lv.18); dal Lv.9 su pareti verticali e liquidi durante il turno (cadi se termini lì senza appoggio).</li>
            <li><b>Deviare Proiettili (Lv. 3+) & Caduta Lenta (Lv. 4+):</b> Reazione riduce danno proiettile di 1d10 + Mod. DES + livello Monaco (se ridotto a 0 e afferrato con 1 mano libera, 1 Ki per rilanciarlo nella stessa Reazione); caduta ridotta di 5 x livello Monaco.</li>
            <li><b>Attacco Extra (Lv. 5+), Colpo Stordente (Lv. 5+), Colpi Ki (Lv. 6+), Evasione (Lv. 7+), Purezza della Mente (Lv. 7+), Purezza del Corpo (Lv. 10+), Lingua Sole e Luna (Lv. 13+), Anima Diamantina (Lv. 14+), Corpo Senza Tempo (Lv. 15+), Corpo Vuoto (Lv. 18+) & Sempiterno (Lv. 20+).</b></li>
        </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; font-size: 12px; line-height: 1.45;">
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #7bed9f;">1. Via del Palmo Arcano (Open Hand)</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Tecniche del Palmo Arcano:</b> colpendo con <i>Raffica di Colpi</i> (Azione Bonus), applica 1 effetto (0 Ki extra): TS Destrezza o <b>A Terra</b>; TS Forza o spinta fino a <b>4,5 m</b> lontano; oppure niente Reazioni fino a fine turno.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Integrità Fisica:</b> 1 Azione (1/Riposo Lungo), recupera <b>3 x Livello Monaco PF</b>.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 11 — Tranquillità:</b> a fine Riposo Lungo, effetto di <i>Santuario</i> (finché non attacchi/usi effetto ostile o finisci il prossimo Riposo Lungo; CD basata su Saggezza/Ki).</p>
            <p style="margin: 0;"><b>Lv. 17 — Palmo Vibrante:</b> su colpo senz'armi, 3 Ki per vibrazioni letali (dura giorni = Livello Monaco; 1 creatura alla volta); 1 Azione per far vibrare: TS Costituzione fallito = <b>10d10 danni necrotici</b> (2d10 extra se supera il TS; muore se ridotta a 0 PF / secondo regola del privilegio).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #d68fff;">2. Via dell'Ombra</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Arti dell'Ombra:</b> 2 Ki per lanciare <i>Oscurità</i>, <i>Passare Senza Traccia</i>, <i>Scurovisione</i> o <i>Silenzio</i> (senza componenti materiali) + trucchetto <i>Illusione Minore</i>.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Passo dell'Ombra:</b> in luce fioca o oscurità, Azione Bonus per teletrasporto fino a <b>18 m</b> in spazio libero visibile in luce fioca/oscurità + Vantaggio al 1° attacco in mischia entro fine turno.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 11 — Mantello delle Ombre:</b> in luce fioca o oscurità, 1 Azione per diventare <b>Invisibile</b> (finché non attacchi, lanci incantesimi o entri in luce intensa).</p>
            <p style="margin: 0;"><b>Lv. 17 — Opportunista:</b> Reazione per 1 attacco in mischia contro una creatura entro 1,5 m colpita da un'altra creatura.</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #ffcc00;">3. Via del Kensei</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Armi Kensei & Parata con la Spada:</b> armi Kensei (mischia/distanza senza proprietà pesante/speciale, incluse spade lunghe/non semplici secondo regola Kensei; contano come armi da monaco); attacco Kensei in mischia senza aver usato Azione Bonus = <b>+2 CA</b> fino a inizio prossimo turno (impugnando arma Kensei e non incapacitato); 1 Ki con Azione Bonus per +1d4 danni Kensei (1d6 Lv.6, 1d8 Lv.11, 1d10 Lv.17) o attacco a distanza con arma/arco Kensei.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Armi Magiche Kensei:</b> attacchi con armi Kensei superano resistenze/immunità non magiche.</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 11 — Colpo Preciso Kensei:</b> 1/turno, su attacco con arma Kensei, fino a 3 Ki per <b>+1d4 per Ki speso</b> al tiro per colpire o ai danni.</p>
            <p style="margin: 0;"><b>Lv. 17 — Colpo Infallibile:</b> se manchi con attacco arma monaco/Kensei, 1 Ki per trasformarlo in colpo a segno (1/turno).</p>
        </div>
        <div style="background: #232323; border: 1px solid #444; border-radius: 6px; padding: 10px;">
            <h5 style="margin: 0 0 6px 0; color: #66ccff;">4. Via della Mente Vuota / Quattro Elementi</h5>
            <p style="margin: 0 0 6px 0;"><b>Lv. 3 — Disciplina degli Elementi / Mente Vuota:</b> spendendo Punti Ki (es. 2 Ki) attivi tecniche/incantesimi elementali o controllo/mobilità (es. Raffica di Vento, Colpo di Pietra, Pugno di Fuoco, Onda Tonante, usando la CD del Ki).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 6 — Padronanza Elementale / Calma Interiore:</b> ulteriori tecniche/effetti elementali o difesa mentale (es. Falciata di Vento, Pugno delle Cinque Tempeste o gestione danni elementali con Ki).</p>
            <p style="margin: 0 0 6px 0;"><b>Lv. 11 — Forma Elementale Avanzata:</b> tecniche elementali superiori (es. Volo, Muro di Vento, Muro di Pietra con costo in Ki).</p>
            <p style="margin: 0;"><b>Lv. 17 — Apice Elementale / Colpo Perfetto:</b> tecniche elementali finali ad alto costo in Ki (es. Tempesta di Fuoco o effetti ad area equivalenti).</p>
        </div>
    </div>
`;

const zonaProgressioneGenericaHtml = (classe) => `
    <p style="margin: 0 0 10px 0; font-size: 12px; color: #ccc;">
        Schede di avanzamento per <b>${classe}</b> dal 1° al 20° livello (clicca su un livello per espandere o comprimere i dettagli).
    </p>
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px;">
        ${Array.from({ length: 20 }, (_, i) => i + 1).map(lvl => `
            <details style="background: #222; border: 1px solid #444; border-radius: 6px; padding: 8px 10px;">
                <summary style="cursor: pointer; font-weight: bold; color: #ffcc00; font-size: 13px;">
                    Livello ${lvl}
                </summary>
                <div style="margin-top: 6px; font-size: 12px; color: #ddd; line-height: 1.4;">
                    Privilegi e risorse sbloccati al livello ${lvl} per la classe <b>${classe}</b>.
                </div>
            </details>
        `).join("")}
    </div>
`;

const zonaProgressioneDettagliataHtml = (classe, datiProgressione, etichettaRisorsa = "Risorsa") => `
    <p style="margin: 0 0 10px 0; font-size: 12px; color: #ccc;">
        Progressione completa di <b>${classe}</b> dal 1° al 20° livello: risorse/slot, privilegi e tiri salvezza/CD (clicca su un livello per espandere o comprimere).
    </p>
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 8px;">
        ${datiProgressione.map(item => `
            <details style="background: #222; border: 1px solid #444; border-radius: 6px; padding: 8px 10px;">
                <summary style="cursor: pointer; font-weight: bold; color: #ffcc00; font-size: 13px;">
                    Livello ${item.livello} <span style="font-weight: normal; color: #9ecfff; font-size: 11px;">(${item.slot})</span>
                </summary>
                <div style="margin-top: 8px; font-size: 12px; color: #ddd; line-height: 1.45; display: flex; flex-direction: column; gap: 6px;">
                    <div style="font-size: 11px; color: #aaa;"><b>${etichettaRisorsa}:</b> ${item.slot}</div>
                    ${item.privilegi.map(p => `
                        <div style="background: #191919; border-left: 3px solid #66ccff; padding: 6px 8px; border-radius: 3px;">
                            <div style="font-weight: bold; color: #fff; margin-bottom: 2px;">${p.titolo}</div>
                            <div>${p.testo}</div>
                        </div>
                    `).join("")}
                </div>
            </details>
        `).join("")}
    </div>
`;

const SEZIONI_CLASSE_CUSTOM = {
    "Artefice": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Intelligenza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Incantesimi / Infusione:</b> 8 + Bonus di Competenza + Mod. Intelligenza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere e medie, scudi; armi semplici e armi da fuoco (se previste); TS in Costituzione e Intelligenza; Strumenti da ladro, strumenti di Armaiolo o Tinkering + 1 kit artigianale.</p>
                <p style="margin:0 0 8px 0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> Incantatore preparato basato su Intelligenza con <b>Infusioni degli Oggetti</b> (potenziamenti temporanei a armi, armature e focus) e <b>Flash of Genius</b> (reazione per aggiungere Mod. Intelligenza a prove/TS).</p>
            
                <div style="margin:8px 0 10px 0; padding:6px 8px; border-left:2px solid #ff9900; background:rgba(255,153,0,0.06);">
                    <p style="margin:0 0 4px 0;"><b style="color:#ff9900;">Regola della Sintonia (Attunement):</b></p>
                    <p style="margin:0 0 4px 0;">Legame mentale/magico richiesto per attivare i poteri di alcuni oggetti magici o infusioni (non basta indossarli o impugnarli).</p>
                    <ul style="margin:0; padding-left:16px;">
                        <li><b>Come si fa:</b> richiede un <b>Riposo Breve</b> concentrandosi sull'oggetto.</li>
                        <li><b>Limite base:</b> massimo <b>3 oggetti sintonizzati</b> contemporaneamente (aumentabili con i privilegi dell'Artefice ai liv. 14 e 18).</li>
                        <li><b>Quando si rompe:</b> se ti allontani dall'oggetto per più di 24 ore l'oggetto viene distrutto.</li>
                        <li><b>Nella tabella:</b> <b>No</b> = funziona subito senza occupare slot; <b>Sì</b> = occupa 1 slot (al liv. 20 dà <b>+1 a tutti i TS per ogni oggetto sintonizzato</b>, max +6); <b>Varia</b> = dipende dall'oggetto replicato.</li>
                    </ul>
                </div>
            
                <p style="margin:8px 0 4px 0;"><b style="color:#ff9900;">Tabella Infusioni dell'Artefice:</b></p>
                <div style="overflow-x:auto;">
                    <table style="width:100%; border-collapse:collapse; font-size:11px; color:#ddd;">
                        <thead>
                            <tr style="border-bottom:1px solid #555; color:#ffcc00; text-align:left;">
                                <th style="padding:4px 6px;">Schema</th>
                                <th style="padding:4px 6px;">Liv.</th>
                                <th style="padding:4px 6px;">Bersaglio</th>
                                <th style="padding:4px 6px;">Sintonia</th>
                                <th style="padding:4px 6px;">Effetto</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Arma di Ritorno</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Arma da lancio</td><td style="padding:4px 6px;">No</td><td style="padding:4px 6px;">Torna in mano; +1 (+2 al liv. 10).</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Arma Magica</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Arma</td><td style="padding:4px 6px;">No</td><td style="padding:4px 6px;">+1 a colpire e danni (+2 al liv. 10).</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Armatura Magica</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Armatura/Scudo</td><td style="padding:4px 6px;">No</td><td style="padding:4px 6px;">+1 CA (+2 al liv. 10).</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Borsa Conservante</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Contenitore</td><td style="padding:4px 6px;">No</td><td style="padding:4px 6px;">Capacità e limiti da Borsa Conservante.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Capocorda di Riserva</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Oggetto</td><td style="padding:4px 6px;">No</td><td style="padding:4px 6px;">Corda/ancora riutilizzabile (adattamento tavolo).</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Difesa / Scudo Mentale</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Armatura</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Reazione per ridurre danni o proteggere concentrazione.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Goccia di Luce</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Fonte di luce/focus</td><td style="padding:4px 6px;">No</td><td style="padding:4px 6px;">Luce brillante 9 m / fioca 9 m sopprimibile.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Occhio della Macchina</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Oggetto/focus</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Scurovisione 18 m o estende quella esistente.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Replicare Oggetto (Comuni)</td><td style="padding:4px 6px;">2°</td><td style="padding:4px 6px;">Oggetto</td><td style="padding:4px 6px;">Varia</td><td style="padding:4px 6px;">Replica oggetto Comune (es. Pozione di Guarigione).</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Stivali Sentiero Tortuoso</td><td style="padding:4px 6px;">6°</td><td style="padding:4px 6px;">Stivali</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Bonus azione: teletrasporto 4,5 m.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Elmo Consapevolezza</td><td style="padding:4px 6px;">6°</td><td style="padding:4px 6px;">Elmo</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Niente sorprese; no vantaggio da invisibilità/furtività.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Mantello Alpinista/Pipistrello</td><td style="padding:4px 6px;">6°</td><td style="padding:4px 6px;">Mantello</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Scalata/volo o bonus secondo tabella.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Scudo Ripugnante</td><td style="padding:4px 6px;">6°</td><td style="padding:4px 6px;">Scudo</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">4 cariche: reazione 2d6 forza + spinta 4,5 m.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Arma Radiosa</td><td style="padding:4px 6px;">6°</td><td style="padding:4px 6px;">Arma</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">+1 colpire/danni, luce, reazione per accecare.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Manto della Resistenza</td><td style="padding:4px 6px;">6°</td><td style="padding:4px 6px;">Armatura</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Resistenza a un tipo di danno scelto.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Replicare Oggetto (Non Comuni)</td><td style="padding:4px 6px;">6°</td><td style="padding:4px 6px;">Oggetto</td><td style="padding:4px 6px;">Varia</td><td style="padding:4px 6px;">Replica oggetto Non Comune approvato dal DM.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Anello Rigenerazione/Protezione</td><td style="padding:4px 6px;">10°</td><td style="padding:4px 6px;">Anello</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Replica/adatta un anello di fascia media.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Calzari della Velocità</td><td style="padding:4px 6px;">10°</td><td style="padding:4px 6px;">Stivali</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Velocità x2; svantaggio attacchi opportunità.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Guanti del Ladro</td><td style="padding:4px 6px;">10°</td><td style="padding:4px 6px;">Guanti</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Vantaggio a serrature e trappole.</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Bracciali Difesa Arcana</td><td style="padding:4px 6px;">14°</td><td style="padding:4px 6px;">Bracciali</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">+2 CA senza armatura (o adattamento classe).</td></tr>
                            <tr style="border-bottom:1px solid #333;"><td style="padding:4px 6px;">Gemme Immortalità / Pietra</td><td style="padding:4px 6px;">14°</td><td style="padding:4px 6px;">Gemma/focus</td><td style="padding:4px 6px;">Sì</td><td style="padding:4px 6px;">Riduzione danni o TS extra secondo array.</td></tr>
                            <tr><td style="padding:4px 6px;">Replicare Oggetto (Rari)</td><td style="padding:4px 6px;">14°</td><td style="padding:4px 6px;">Oggetto</td><td style="padding:4px 6px;">Varia</td><td style="padding:4px 6px;">Replica oggetto Raro approvato dal DM.</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>`

        },
{
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<div style="font-size:12px; color:#ccc; line-height:1.45;">
                <p style="margin:0 0 8px 0;">
                    <b style="color:#ff9900;">Trucchetti Conosciuti:</b> <b>2</b> al 1° liv. → <b>3</b> al 10° liv. → <b>4</b> al 14° liv. (restano 4 fino al 20° liv.). Puoi sostituire 1 trucchetto conosciuto ogni volta che sali di livello da Artefice.
                </p>
                <table style="width:100%; border-collapse:collapse; font-size:11.5px; color:#ddd; margin:0 0 8px 0;">
                    <thead>
                        <tr style="background:#262626; color:#ff9900; text-align:left;">
                            <th style="padding:4px 6px; border:1px solid #444;">Liv. Artefice</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Trucchetti Conosciuti</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Scala Danni / Dadi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">1°–4°</td><td style="padding:4px 6px; border:1px solid #333;">2</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">5°–9°</td><td style="padding:4px 6px; border:1px solid #333;">2</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">10°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">11°–13°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">14°–16°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">17°–20°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">4 dadi</td></tr>
                    </tbody>
                </table>
                <p style="margin:0 0 8px 0;">
                    Caratteristica: <b>Intelligenza</b> (CD TS = 8 + Bonus di Competenza + Mod. INT; tiro per colpire = Bonus di Competenza + Mod. INT). Richiede strumenti da ladro o strumenti artigianali con cui hai competenza (focus arcano) per le componenti <b>M</b> prive di costo in oro né consumo.
                </p>
                <p style="margin:0 0 8px 0; color:#ddd;">
                    <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni ed effetti scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
                </p>
                <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.5; color:#ddd;">
                    <li><b>Riparare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (due magneti) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripara 1 singola frattura o strappo (fino a 30 cm) in un oggetto o costrutto toccato.</li>
                    <li><b>Fiamma Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>1d8 danni radianti</b> (scala a 2d8/3d8/4d8), ignorando copertura parziale e di tre quarti.</li>
                    <li><b>Dardo di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d10 danni da fuoco</b> (scala a 2d10/3d10/4d10) e infiamma oggetti infiammabili non indossati.</li>
                    <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d8 danni da freddo</b> (scala a 2d8/3d8/4d8) e riduce la velocità di <b>-3 m</b> fino all'inizio del tuo prossimo turno.</li>
                    <li><b>Spruzzo Acido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (1 o 2 creature entro 1,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: <b>1d6 danni da acido</b> (scala a 2d6/3d6/4d6) su TS Destrezza fallito.</li>
                    <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a una prova di caratteristica a sua scelta.</li>
                    <li><b>Resistenza:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (mantello in miniatura) | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a un tiro salvezza a sua scelta.</li>
                    <li><b>Luce:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, M</b> (lucciola o muschio fosforescente) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: luce intensa 6 m + luce fioca 6 m sull'oggetto toccato (TS Destrezza se ostile).</li>
                    <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: mano spettrale entro 9 m; sposta/manipola oggetti fino a 5 kg, apre porte non bloccate o svuota fiale.</li>
                    <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>Fino a 1 ora</b> | Effetto: piccoli effetti di utilità (pulire/sporcare, scaldare/raffreddare, accendere/spegnere fiamme, suoni, odori).</li>
                    <li><b>Frastornare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Intelligenza fallito = <b>1d6 danni psichici</b> (scala a 2d6/3d6/4d6) e sottrae <b>1d4</b> al prossimo tiro per colpire del bersaglio.</li>
                    <li><b>Folgore / Lame di Rombo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (arma da mischia del valore di almeno 1 pc) | Gittata: <b>Contatto / 1,5 m</b> | Durata: <b>Istantanea / 1 round</b> | Effetto: attacco in mischia con arma; infligge danno extra scalabile (elettrico o sonoro) se il bersaglio si muove o resta adiacente.</li>
                    <li><b>Fardello / Sparizione Rapida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: piccolo effetto tecnico/sensoriale o marcatura leggera secondo regola del tavolo.</li>
                </ul>
            </div>`
        },
        
        {
            id: "incantesimi",
            titolo: "Incantesimi (1°–5° Liv.)",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Preparazione:</b> Mod. Intelligenza + metà del livello dell'Artefice (arrotondato per difetto, min. 1), cambiabili dopo un Riposo Lungo.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Slot (Mezzo Incantatore):</b> Progressione fino al 5° livello di incantesimo (1°–2° liv. nei primi livelli, 3° al 9°, 4° al 13°, 5° al 17°).</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ff7675;">Focus Arcano:</b> Richiede strumenti da ladro o strumenti artigianali con cui hai competenza per lanciare gli incantesimi della classe (salvo componenti materiali con costo o consumate).</p>
                <div style="display:flex; flex-direction:column; gap:10px; font-size:12px; line-height:1.45;">
                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>1d8 + Mod. Intelligenza PF</b>.</li>
                            <li><b>Assorbire Elementi [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Componenti: <b>S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 round</b> | Effetto: Resistenza a 1 tipo di danno elementale subito (acido, freddo, fuoco, fulmine, tuono) fino all'inizio del tuo prossimo turno + <b>1d6</b> danno extra al primo colpo in mischia successivo.</li>
                            <li><b>Scudo della Fede [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (piccola pergamena con testo sacro) | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: <b>+2 CA</b> a una creatura.</li>
                            <li><b>Dardo Incantato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: 3 dardi di forza automatici da <b>1d4 + 1</b> ciascuno.</li>
                            <li><b>Unto:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (cotenna di maiale o burro) | Gittata: <b>18 m (Area 3 m x 3 m)</b> | Durata: <b>1 minuto</b> | Effetto: terreno difficile; TS Destrezza fallito = <b>A Terra</b>.</li>
                            <li><b>Camuffare Sé Stessi:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 ora</b> | Effetto: altera l'aspetto visivo di te e dell'equipaggiamento.</li>
                            <li><b>Allarme [Rituale]:</b> Tempo: <b>1 minuto / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (campanello minuscolo e filo d'argento) | Gittata: <b>9 m</b> | Durata: <b>8 ore</b> | Effetto: avviso mentale o sonoro se una creatura entra nel perimetro.</li>
                            <li><b>Identificare [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (perla da 100 mo e piuma di gufo) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rivela proprietà magiche, incantesimi attivi e cariche.</li>
                            <li><b>Dardo Guidato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>1 round</b> | Effetto: attacco a distanza con incantesimo per <b>4d6 danni radianti</b>; il prossimo attacco contro il bersaglio ha <b>Vantaggio</b>.</li>
                            <li><b>Ritirata Rapida [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: puoi usare <b>Scattare</b> come Azione Bonus in ogni turno.</li>
                            <li><b>Caduta Gentile [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, M</b> (piccola piuma o lanugine) | Gittata: <b>18 m</b> | Durata: <b>1 minuto</b> | Effetto: riduce a 0 i danni da caduta fino a 5 creature.</li>
                            <li><b>Fuoco Fatato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: delinea creature in area (TS Destrezza), concedendo <b>Vantaggio</b> agli attacchi contro di esse.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove 1 malattia o 1 condizione (Accecato, Assordato, Paralizzato, Avvelenato).</li>
                            <li><b>Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (ciglio avvolto in gomma arabica) | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: bersaglio <b>Invisibile</b> finché non attacca o lancia incantesimi.</li>
                            <li><b>Raggio Rovente:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: 3 attacchi a distanza con incantesimo da <b>2d6 danni da fuoco</b> ciascuno.</li>
                            <li><b>Arma Magica [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: arma non magica diventa magica con <b>+1</b> a tiro per colpire e danni.</li>
                            <li><b>Scassinare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: sblocca 1 oggetto chiuso/bloccato (produce un colpo udibile a 90 m).</li>
                            <li><b>Levitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (anello d'oro piccolo o coppa d'oro) | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: solleva/fluttua 1 creatura o oggetto fino a 6 m.</li>
                            <li><b>Vedere Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (spolverata di talco e argento) | Gittata: <b>Incantatore</b> | Durata: <b>1 ora</b> | Effetto: vedi creature/oggetti invisibili e nel Piano Etereo.</li>
                            <li><b>Riposo Cordonato [Rituale]:</b> Tempo: <b>10 minuti / +10 min Rituale</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (8 rametti o sassolini) | Gittata: <b>Contatto</b> | Durata: <b>8 ore</b> | Effetto: sorveglia un'area fino a 4 ingressi e avvisa se qualcuno entra.</li>
                            <li><b>Aura di Vita:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore (raggio 9 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: con Azione Bonus curi <b>2d6 PF</b> a una creatura entro 9 m.</li>
                            <li><b>Ragnatela:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (ragnatela minuscola) | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: cubo di 6 m di ragnatele; TS Destrezza fallito = <b>Trattenuto</b>.</li>
                            <li><b>Riscaldare il Metallo:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (pezzo di ferro e fiamma) | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: <b>2d8 danni da fuoco</b> a chi tocca l'oggetto e Svantaggio su attacchi/prove se non lo molla.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: termina incantesimi di 3° liv. o inferiore; prova INT per superiori.</li>
                            <li><b>Revivificare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (diamanti da 300 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: riporta in vita una creatura morta da non più di 1 minuto con 1 PF.</li>
                            <li><b>Velocità:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (scheggia di radice di liquirizia) | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: velocità x2, <b>+2 CA</b>, Vantaggio TS Destrezza e 1 azione extra.</li>
                            <li><b>Glifo di Interdizione:</b> Tempo: <b>1 ora</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (incenso e polvere di diamante da 200 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Finché non innescato o dissolto</b> | Effetto: trappola magica o incantesimo immagazzinato su superficie/oggetto.</li>
                            <li><b>Volare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (penna d'ala di uccello) | Gittata: <b>Contatto</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: velocità di volo <b>18 m</b>.</li>
                            <li><b>Protezione dall'Energia:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: Resistenza a 1 tipo di danno elementale scelto.</li>
                            <li><b>Respirare nell'Acqua [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (cannuccia o canna cava) | Gittata: <b>9 m</b> | Durata: <b>24 ore</b> | Effetto: fino a 10 creature respirano sott'acqua.</li>
                            <li><b>Piccolo Capanno di Leomund [Rituale]:</b> Tempo: <b>1 minuto / +10 min Rituale</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (emisfero di cristallo o vetro) | Gittata: <b>Incantatore (raggio 3 m)</b> | Durata: <b>8 ore</b> | Effetto: cupola protettiva che blocca attacchi e incantesimi dall'esterno.</li>
                            <li><b>Lampeggiare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 minuto</b> | Effetto: a fine turno puoi passare nel Piano Etereo (ti rende immune a molti attacchi/effetti).</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (cinghia di cuoio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: ignora terreno difficile, paralisi e costrizioni magiche; nuoto senza penalità.</li>
                            <li><b>Pelle di Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 100 mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: Resistenza a danni fisici non magici.</li>
                            <li><b>Segugio Fedele di Mordenkainen:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (fischietto d'argento, pezzetto d'osso e filo) | Gittata: <b>9 m</b> | Durata: <b>8 ore</b> | Effetto: segugio invisibile che avvisa e attacca creature ostili entro 9 m.</li>
                            <li><b>Fabbricare:</b> Tempo: <b>10 minuti</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: converte materie prime in un oggetto non magico (arma, armatura, attrezzo).</li>
                            <li><b>Individuazione della Creatura:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (pelo di segugio) | Gittata: <b>Incantatore</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: percepisci direzione e distanza di creature specifiche entro 300 m.</li>
                            <li><b>Evocare Costrutto:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (scrigno ornamentale da 200 mo) | Gittata: <b>27 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: evoca uno spirito costrutto (Argilla, Metallo o Pietra) che combatte ai tuoi ordini.</li>
                            <li><b>Sfera Elastica di Otiluke:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (emisfero di cristallo o vetro) | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: intrappola una creatura in una sfera di forza (TS Destrezza).</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Ristorare Superiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 100 mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove Affascinato, Pietrificato, Maledizione, riduzione caratteristica o max PF.</li>
                            <li><b>Animare Oggetti:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: anima fino a 10 oggetti non magici che combattono ai tuoi ordini.</li>
                            <li><b>Cerchio di Teletrasporto:</b> Tempo: <b>1 minuto</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, M</b> (gessi e inchiostri rari da 50 mo, consumati) | Gittata: <b>3 m</b> | Durata: <b>1 round</b> | Effetto: apre un portale verso un cerchio permanente conosciuto.</li>
                            <li><b>Creazione:</b> Tempo: <b>1 minuto</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (piccola replica del materiale da creare) | Gittata: <b>9 m</b> | Durata: <b>Speciale (1 min–24 ore)</b> | Effetto: crea un oggetto inanimato vegetale, minerale o metallico non magico.</li>
                            <li><b>Muro di Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (blocchetto di granito) | Gittata: <b>36 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: crea una barriera di pietra solida e modellabile.</li>
                            <li><b>Abilità / Competenza:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>24 ore</b> | Effetto: concede competenza in 1 abilità o strumento a una creatura.</li>
                        </ul>
                    </div>
                </div>
            </div>`
        },


        {
            id: "vantaggi",
            titolo: "Specializzazioni & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Alchimista (Supporto / Pozioni):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Competenze con Strumenti da Alchimista, incantesimi di specializzazione e creazione di <i>Elisir Sperimentali</i> a Riposo Lungo (o spendendo slot incantesimo).</li>
                        <li><b>Liv. 5:</b> <i>Esperto Alchimista</i> — aggiungi il Mod. Intelligenza a un tiro di cura o di danno da acido, fuoco, necrotico o veleno lanciato usando gli Strumenti da Alchimista.</li>
                        <li><b>Liv. 9:</b> <i>Reagenti Rigeneranti</i> — chi beve un tuo elisir ottiene <b>2d6 + Mod. Intelligenza PF temporanei</b>; inoltre puoi lanciare <i>Ristorare Inferiore</i> senza slot (usi = Mod. Intelligenza per Riposo Lungo).</li>
                        <li><b>Liv. 15:</b> <i>Maestria Chimica</i> — Resistenza a danni da acido e veleno, immunità alla condizione Avvelenato e possibilità di lanciare <i>Ristorare Superiore</i> e <i>Guarigione</i> 1 volta per Riposo Lungo senza slot né componenti materiali.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Armaiolo (Armatura / Tank):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Competenza in armature pesanti e Strumenti da Fabbro; crei un'<i>Armatura Arcana</i> (ignora requisiti di Forza, funge da focus) scegliendo il modello <i>Guardiano</i> o <i>Infiltratore</i>.</li>
                        <li><b>Liv. 5:</b> <i>Attacco Extra</i> (2 attacchi con l'azione Attacco).</li>
                        <li><b>Liv. 9:</b> <i>Modifiche dell'Armatura</i> — la tua armatura si divide in parti infuse separatamente (petto, stivali, elmo, arma speciale) e ottieni <b>+2 Infusioni extra</b> utilizzabili solo su di essa.</li>
                        <li><b>Liv. 15:</b> <i>Armatura Perfezionata</i> — potenziamento del modello scelto (attrazione/svantaggio con <i>Guardiano</i> o lampo/svantaggio e danni extra con <i>Infiltratore</i>).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">3. Artigliere (Danno a Distanza / Supporto):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Competenza in Strumenti da Intagliatore e creazione di un <i>Cannone Eldritch</i> (Lanciafiamme, Balista di Forza o Protettore) attivabile con Azione Bonus.</li>
                        <li><b>Liv. 5:</b> <i>Arma da Fuoco Arcana</i> — incidi sigilli su una bacchetta, verga o bastone (diventa focus) aggiungendo <b>+1d8</b> al tiro per i danni degli incantesimi lanciati attraverso di essa.</li>
                        <li><b>Liv. 9:</b> <i>Cannone Esplosivo</i> — i danni e i PF temporanei del cannone aumentano di <b>+1d8</b>; con un'Azione puoi farlo detonare entro 18 m (TS Destrezza, <b>3d8 danni da forza</b>, metà se riesce).</li>
                        <li><b>Liv. 15:</b> <i>Cannone Fortificato</i> — puoi avere <b>2 cannoni attivi</b> contemporaneamente (attivati con la stessa Azione Bonus) e ottieni <b>mezza copertura (+2 CA e TS Destrezza)</b> entro 3 m da essi.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">4. Fabbro di Battaglia (Mischia / Costrutto):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Competenza in armi da guerra e Strumenti da Fabbro; usi <b>Intelligenza</b> al posto di Forza/Destrezza con le armi magiche e crei un <i>Difensore d'Acciaio</i> compagno (controllabile con Azione Bonus).</li>
                        <li><b>Liv. 5:</b> <i>Attacco Extra</i> (2 attacchi con l'azione Attacco).</li>
                        <li><b>Liv. 9:</b> <i>Scossa Arcana</i> — quando colpisci con un'arma magica o il tuo Difensore colpisce, puoi infliggere <b>+2d6 danni da forza</b> oppure curare <b>+2d6 PF</b> a una creatura entro 9 m (usi = Mod. Intelligenza per Riposo Lungo).</li>
                        <li><b>Liv. 15:</b> <i>Difensore Migliorato</i> — la Scossa Arcana sale a <b>4d6</b>, il Difensore ottiene <b>+2 alla CA</b> e la sua reazione <i>Deviare Attacco</i> infligge <b>1d4 + Mod. Intelligenza danni da forza</b> all'attaccante.</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Slot Incantesimo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Incantesimi, Recupero Magico</td><td style="padding:5px; border:1px solid #333;">2 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Infusione degli Oggetti</td><td style="padding:5px; border:1px solid #333;">2 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Specializzazione dell'Artefice</td><td style="padding:5px; border:1px solid #333;">3 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">3 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Specializzazione</td><td style="padding:5px; border:1px solid #333;">4 (1°), 2 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Competenza Strumenti</td><td style="padding:5px; border:1px solid #333;">4 (1°), 2 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Flash of Genius</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Specializzazione</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 2 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Maestro delle Infusioni</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 2 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Oggetto Immagazzinato</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 1 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Creazione Magica</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 1 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Specializzazione</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 2 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 2 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 1 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Anima dell'Artificio</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 1 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Maestro degli Oggetti Magici</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°)</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Barbaro": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d12 per livello (12 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Forza (con Costituzione e Destrezza).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Manovre / Ira:</b> 8 + Bonus di Competenza + Mod. Forza (ove applicabile).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere e medie, scudi; armi semplici e da guerra; TS in Forza e Costituzione; Difesa Senza Armatura (CA = 10 + Des + Cos).</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> <b>Ira</b> (Azione Bonus: vantaggio su prove/TS di Forza, bonus danni in mischia, resistenza ai danni contundenti, perforanti e taglienti non magici; non puoi lanciare o mantenere concentrazione su incantesimi).</p>
            </div>`
        },
        {
            id: "vantaggi",
            titolo: "Cammini & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Cammino del Berserker:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Frenesia</i> — durante l'Ira puoi effettuare un attacco in mischia con un'arma come Azione Bonus in ogni turno; al termine dell'Ira subisci 1 livello di Indebolimento/Fatica.</li>
                        <li><b>Liv. 6:</b> <i>Mente Indomita</i> — non puoi essere Affascinato o Spaventato mentre sei in Ira (se lo eri già, l'effetto si sopprime durante l'Ira).</li>
                        <li><b>Liv. 10:</b> <i>Presenza Intimidatoria</i> — con 1 Azione spaventi una creatura entro 9 m (TS Saggezza; se fallisce è Spaventata fino alla fine del tuo prossimo turno, estendibile con Azione nei turni successivi).</li>
                        <li><b>Liv. 14:</b> <i>Ritorsione</i> — quando subisci danni da una creatura entro 1,5 m, puoi usare la Reazione per effettuare un attacco in mischia con un'arma contro di essa.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Cammino del Totem (Spirito Totemico):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Spirito Totemico</i> — scegli Orso (Resistenza a tutti i danni tranne psichici in Ira), Aquila (attacchi di opportunità contro di te hanno Svantaggio; Scatto come Azione Bonus) o Lupo (alleati entro 3 m hanno Vantaggio in mischia contro i tuoi bersagli).</li>
                        <li><b>Liv. 6:</b> <i>Aspetto della Bestia</i> — benefici passivi fuori dal combattimento (es. capacità di trasporto raddoppiata con Orso, vista a 1,6 km con Aquila,追踪/fiuto e movimento furtivo con Lupo).</li>
                        <li><b>Liv. 10:</b> <i>Cammino Spirituale</i> — puoi lanciare <i>Comunione con la Natura</i> come Rituale.</li>
                        <li><b>Liv. 14:</b> <i>Attunement Totemico</i> — effetto in Ira basato sull'animale (Orso: svantaggio contro nemici entro 1,5 m che non ti bersagliano; Aquila: volo fino alla tua velocità; Lupo: Azione Bonus per buttare Prono una creatura Grande o inferiore).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">3. Cammino dello Zelota:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Furia Divina</i> — 1 volta per turno in Ira, il primo colpo a segno infligge <b>+1d6 + metà livello del Barbaro</b> danni radianti o necrotici extra.</li>
                        <li><b>Liv. 6:</b> <i>Fanatico della Fede</i> — se fallisci un tiro salvezza durante l'Ira, puoi ripeterlo una volta (1 volta per Ira).</li>
                        <li><b>Liv. 10:</b> <i>Presenza Zelota</i> — con Azione Bonus dai grido di battaglia a fino a 10 alleati entro 18 m (Vantaggio ai tiri per colpire e TS fino all'inizio del tuo prossimo turno; 1/RL).</li>
                        <li><b>Liv. 14:</b> <i>Ira Oltre la Morte</i> — scendere a 0 PF non ti fa cadere privo di sensi finché l'Ira è attiva; devi comunque fare i TS contro morte, ma muori solo se fallisci a Ira terminata (o se hai ancora 0 PF quando finisce).</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Ira</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Ira, Difesa Senza Armatura</td><td style="padding:5px; border:1px solid #333;">2/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Attacco Irruento, Senso del Pericolo</td><td style="padding:5px; border:1px solid #333;">2/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Cammino Primordiale</td><td style="padding:5px; border:1px solid #333;">3/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">3/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Attacco Extra, Movimento Veloce</td><td style="padding:5px; border:1px solid #333;">3/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Cammino</td><td style="padding:5px; border:1px solid #333;">4/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Istinto Ferale</td><td style="padding:5px; border:1px solid #333;">4/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4/RL (+2)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Critico Brutale (1 dado)</td><td style="padding:5px; border:1px solid #333;">4/RL (+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Cammino</td><td style="padding:5px; border:1px solid #333;">4/RL (+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Furia Implacabile</td><td style="padding:5px; border:1px solid #333;">4/RL (+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">5/RL (+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Critico Brutale (2 dadi)</td><td style="padding:5px; border:1px solid #333;">5/RL (+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Cammino</td><td style="padding:5px; border:1px solid #333;">5/RL (+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Ira Persistente</td><td style="padding:5px; border:1px solid #333;">5/RL (+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">5/RL (+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Critico Brutale (3 dadi)</td><td style="padding:5px; border:1px solid #333;">6/RL (+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Forza Indomita</td><td style="padding:5px; border:1px solid #333;">6/RL (+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">6/RL (+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Campione Primordiale (+4 For & Cos)</td><td style="padding:5px; border:1px solid #333;">Illimitate (+4)</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Bardo": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Incantesimi:</b> 8 + Bonus di Competenza + Mod. Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere; armi semplici, balestre a mano, spade lunghe, spade corte, stocchi; TS in Destrezza e Carisma; 3 abilità qualsiasi + 3 strumenti musicali.</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> <b>Ispirazione Bardica</b> (dado bonus per prove, tiri per colpire o TS degli alleati), <b>Jack of All Trades</b>, <b>Canzone di Riposo</b> e <b>Segreti Magici</b>.</p>
            </div>`
        },
{
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<div style="font-size:12px; color:#ccc; line-height:1.45;">
                <p style="margin:0 0 8px 0;">
                    <b style="color:#ff9900;">Trucchetti Conosciuti:</b> <b>2</b> al 1° liv. → <b>3</b> al 4° liv. → <b>4</b> al 10° liv. (restano 4 fino al 20° liv.). Puoi sostituire 1 trucchetto conosciuto ogni volta che sali di livello da Bardo.
                </p>
                <table style="width:100%; border-collapse:collapse; font-size:11.5px; color:#ddd; margin:0 0 8px 0;">
                    <thead>
                        <tr style="background:#262626; color:#ff9900; text-align:left;">
                            <th style="padding:4px 6px; border:1px solid #444;">Liv. Bardo</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Trucchetti Conosciuti</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Scala Danni / Dadi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">1°–3°</td><td style="padding:4px 6px; border:1px solid #333;">2</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">4°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">5°–9°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">10°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">11°–16°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">17°–20°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">4 dadi</td></tr>
                    </tbody>
                </table>
                <p style="margin:0 0 8px 0;">
                    Caratteristica: <b>Carisma</b> (CD TS = 8 + Bonus di Competenza + Mod. CAR; tiro per colpire = Bonus di Competenza + Mod. CAR). Puoi usare uno strumento musicale (o focus arcano) per le componenti <b>M</b> prive di costo in oro né consumo.
                </p>
                <p style="margin:0 0 8px 0; color:#ddd;">
                    <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni ed effetti scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
                </p>
                <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.5; color:#ddd;">
                    <li><b>Beffa Crudele:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Saggezza fallito = <b>1d4 danni psichici</b> (scala a 2d4/3d4/4d4) e <b>Svantaggio</b> al prossimo tiro per colpire del bersaglio entro la fine del suo prossimo turno.</li>
                    <li><b>Illusione Minore:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (lana di pecora) | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: suono o immagine statica fino a un cubo di 1,5 m (prova Intelligenza [Indagare] per scoprirla).</li>
                    <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>Fino a 1 ora</b> | Effetto: piccoli effetti di utilità (pulire/sporcare, scaldare/raffreddare, accendere/spegnere fiamme, suoni, odori).</li>
                    <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: mano spettrale entro 9 m; sposta/manipola oggetti fino a 5 kg, apre porte non bloccate o svuota fiale.</li>
                    <li><b>Messaggio:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (corto pezzo di filo di rame) | Gittata: <b>36 m</b> | Durata: <b>1 round</b> | Effetto: sussurro a 1 creatura entro 36 m che può sentirti; può risponderti con un bisbiglio udibile solo da te.</li>
                    <li><b>Luce:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, M</b> (lucciola o muschio fosforescente) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: luce intensa 6 m + luce fioca 6 m sull'oggetto toccato (TS Destrezza se ostile).</li>
                    <li><b>Riparare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (due magneti) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripara 1 singola frattura o strappo (fino a 30 cm) in un oggetto toccato.</li>
                    <li><b>Amicizia:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (piccola quantità di trucco applicato sul viso) | Gittata: <b>Incantatore</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: Vantaggio sulle prove di Carisma verso 1 creatura non ostile; al termine la creatura può accorgersi di essere stata manipolata.</li>
                    <li><b>Fiamma Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>1d8 danni radianti</b> (scala a 2d8/3d8/4d8), ignorando copertura parziale e di tre quarti.</li>
                    <li><b>Frastornare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Intelligenza fallito = <b>1d6 danni psichici</b> (scala a 2d6/3d6/4d6) e sottrae <b>1d4</b> al prossimo tiro per colpire del bersaglio.</li>
                    <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a una prova di caratteristica a sua scelta.</li>
                    <li><b>Lame di Rombo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (arma da mischia del valore di almeno 1 pc) | Gittata: <b>Incantatore (raggio 1,5 m)</b> | Durata: <b>1 round</b> | Effetto: attacco con arma in mischia; se il bersaglio si muove volontariamente entro il turno subisce <b>1d8 danni da tuono</b> (scala a 2d8/3d8/4d8).</li>
                </ul>
            </div>`
        },

        {
            id: "incantesimi",
            titolo: "Incantesimi (1°–9° Liv.)",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Incantesimi Conosciuti:</b> <b>4</b> al 1° liv., fino a <b>22</b> al 20° liv. (più eventuali incantesimi di altre classi tramite <i>Segreti Magici</i> ai livelli 10, 14 e 18); puoi sostituirne 1 a ogni passaggio di livello.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Slot (Incantatore Pieno):</b> Progressione completa fino al 9° livello; puoi lanciare come <b>Rituale</b> (+10 min) gli incantesimi con tag Rituale che conosci.</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ff7675;">Caratteristica:</b> Carisma (CD TS = 8 + Bonus di Competenza + Mod. CAR; tiro per colpire = Bonus di Competenza + Mod. CAR).</p>
                <div style="display:flex; flex-direction:column; gap:10px; font-size:12px; line-height:1.45;">
                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Parola Guaritrice [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>1d4 + Mod. Carisma PF</b> a una creatura visibile.</li>
                            <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>1d8 + Mod. Carisma PF</b>.</li>
                            <li><b>Risata Incontenibile di Tasha:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (piccole crostate e una piuma agitata) | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: controllo mentale (<b>A Terra</b> e <b>Incapacitato</b> su TS Saggezza fallito).</li>
                            <li><b>Fuoco Fatato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m (cubo 6 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Destrezza fallito = contorno luminoso e <b>Vantaggio</b> ai tiri per colpire contro i bersagli.</li>
                            <li><b>Onda d'Urto:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Cono di 4,5 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>2d8 danni sonori</b> + spinta di <b>3 m</b> (metà danni e nessuna spinta se riesce).</li>
                            <li><b>Caduta Morbida [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, M</b> (piccola piuma o lanugine) | Gittata: <b>18 m</b> | Durata: <b>1 minuto</b> | Effetto: fino a 5 creature non subiscono danni da caduta.</li>
                            <li><b>Identificare [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (perla da 100 mo e piuma di gufo) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rivela proprietà magiche e incantesimi attivi.</li>
                            <li><b>Comprendere Linguaggi [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (fuliggine e sale) | Gittata: <b>Incantatore</b> | Durata: <b>1 ora</b> | Effetto: comprendi qualsiasi lingua parlata e leggi scritture comprensibili.</li>
                            <li><b>Dissonanze Sussurrate:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Saggezza fallito = <b>3d6 danni psichici</b> e il bersaglio deve usare la Reazione per allontanarsi.</li>
                            <li><b>Eroismo:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: immunità a <i>Spaventato</i> e <b>Mod. Carisma PF temporanei</b> a inizio di ogni turno.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Passo Velato [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore</b> | Durata: <b>Istantanea</b> | Effetto: teletrasporto fino a <b>9 m</b> in uno spazio libero visibile.</li>
                            <li><b>Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (ciglio avvolto in gomma arabica) | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: bersaglio <b>Invisibile</b> finché non attacca o lancia incantesimi.</li>
                            <li><b>Blocca Persona:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (piccolo pezzo di ferro dritto) | Gittata: <b>18 m (Umanoide)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = <b>Paralizzato</b> (ripete TS a fine turno).</li>
                            <li><b>Suggestione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, M</b> (lingua di serpente o favo/olio) | Gittata: <b>9 m</b> | Durata: <b>8 ore (Concentrazione)</b> | Effetto: TS Saggezza fallito = segue 1–2 frasi ragionevoli non autolesioniste.</li>
                            <li><b>Frantumare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (scheggia di mica) | Gittata: <b>18 m (sfera raggio 3 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>3d8 danni sonori</b> (metà se riesce).</li>
                            <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove 1 malattia o 1 condizione (Accecato, Assordato, Paralizzato, Avvelenato).</li>
                            <li><b>Calmare Emozioni:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera raggio 6 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: sopprime Affascinato/Spaventato o neutralizza ostilità nell'area.</li>
                            <li><b>Frantuma Mente:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Saggezza fallito = <b>2d6 danni psichici</b> e niente Reazioni fino al prossimo turno.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: termina incantesimi di 3° liv. o inferiore; prova CAR per superiori.</li>
                            <li><b>Trama Ipnotica:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>S, M</b> (bastoncino d'incenso o fiala di colore) | Gittata: <b>36 m (cubo 9 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = <b>Affascinato</b> e <b>Incapacitato</b> (velocità 0).</li>
                            <li><b>Parola Guaritrice di Massa [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>3° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: fino a 6 creature recuperano <b>1d4 + Mod. Carisma PF</b>.</li>
                            <li><b>Glifo di Interdizione:</b> Tempo: <b>1 ora</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (incenso e polvere di diamante da 200 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Finché non innescato o dissolto</b> | Effetto: trappola magica o incantesimo immagazzinato.</li>
                            <li><b>Immagine Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (lana di pecora) | Gittata: <b>36 m (cubo 6 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: illusione multisensoriale realistica.</li>
                            <li><b>Piccolo Capanno di Leomund [Rituale]:</b> Tempo: <b>1 minuto / +10 min Rituale</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (emisfero di cristallo o vetro) | Gittata: <b>Incantatore (raggio 3 m)</b> | Durata: <b>8 ore</b> | Effetto: cupola protettiva per il gruppo.</li>
                            <li><b>Linguaggi:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, M</b> (modellino di zigurrat in argilla) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: la creatura comprende e parla qualsiasi lingua.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Polimorfismo:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (bruco) | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: trasforma 1 creatura in una Bestia (TS Saggezza se ostile).</li>
                            <li><b>Porta Dimensionale:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Fino a 150 m</b> | Durata: <b>Istantanea</b> | Effetto: teletrasporto tuo + 1 creatura consenziente entro 1,5 m.</li>
                            <li><b>Invisibilità Superiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: bersaglio <b>Invisibile</b> anche durante attacchi/incantesimi.</li>
                            <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (cinghia di cuoio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: ignora terreno difficile, paralisi e costrizioni magiche.</li>
                            <li><b>Confusione:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (3 gusci di noce) | Gittata: <b>27 m (sfera raggio 3 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = comportamento erratico e niente Reazioni.</li>
                            <li><b>Compulsione:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = sposta le creature in una direzione scelta con Azione Bonus.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Dominare Persone:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (Umanoide)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = <b>Affascinato</b> e controllato.</li>
                            <li><b>Ristorare Superiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 100 mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove Affascinato, Pietrificato, Maledizione o cali ai max PF.</li>
                            <li><b>Animare Oggetti:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: anima fino a 10 oggetti non magici.</li>
                            <li><b>Cerchio di Teletrasporto:</b> Tempo: <b>1 minuto</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, M</b> (gessi e inchiostri rari da 50 mo, consumati) | Gittata: <b>3 m</b> | Durata: <b>1 round</b> | Effetto: portale verso un cerchio permanente conosciuto.</li>
                            <li><b>Scrutare:</b> Tempo: <b>10 minuti</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (focus da 1.000 mo, es. specchio o sfera di cristallo) | Gittata: <b>Illimitata (stesso piano)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: osserva a distanza un bersaglio o luogo.</li>
                            <li><b>Sinapsi Statica:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>27 m (sfera raggio 6 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Intelligenza fallito = <b>5d6 danni psichici</b> e penalità 1d6 a tiri/concentrazione.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Suggestione di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, M</b> (lingua di serpente o favo/olio) | Gittata: <b>18 m (fino a 12 creature)</b> | Durata: <b>24 ore</b> | Effetto: comando/suggestione comune su TS Saggezza fallito.</li>
                            <li><b>Guarigione:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>70 PF</b> e rimuove Cecità, Sordità e malattie.</li>
                            <li><b>Danza Irresistibile di Otto:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio è costretto a danzare (svantaggio DES/attacchi, vantaggio contro di lui).</li>
                            <li><b>Eroi:</b> Tempo: <b>10 minuti</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (calice ingioiellato da 1.000 mo, consumato) | Gittata: <b>3 m</b> | Durata: <b>24 ore</b> | Effetto: immunità a Spaventato/veleno e <b>+2d10 PF temporanei</b> ogni 10 min.</li>
                            <li><b>Trova il Sentiero:</b> Tempo: <b>1 minuto</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (strumento di divinazione) | Gittata: <b>Incantatore</b> | Durata: <b>1 giorno (Concentrazione)</b> | Effetto: determina il percorso più diretto verso una destinazione nota.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Teletrasporto:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V</b> | Gittata: <b>3 m</b> | Durata: <b>Istantanea</b> | Effetto: sposta te e fino a 8 creature consenzienti.</li>
                            <li><b>Resurrezione:</b> Tempo: <b>1 ora</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (diamante da 1.000 mo, consumato) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: riporta in vita una creatura morta fino a 1 secolo.</li>
                            <li><b>Miraggio Arcano:</b> Tempo: <b>10 minuti</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Vista</b> | Durata: <b>10 giorni</b> | Effetto: altera visivamente e tattilmente un'area fino a 1,5 km².</li>
                            <li><b>Spada di Mordenkainen:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (spadina d'argento da 250 mo) | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: evoca una spada di forza per attacchi a distanza/mischia da <b>3d10</b>.</li>
                            <li><b>Etereo:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>8 ore</b> | Effetto: passa nel Piano Etereo con te e fino a 3 creature consenzienti.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Dominare Mostri:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: controllo mentale su qualsiasi tipo di creatura.</li>
                            <li><b>Vuoto Mentale:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>24 ore</b> | Effetto: immunità a danni psichici e percezione magica.</li>
                            <li><b>Parola del Potere: Stordire:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: <b>Stordito</b> se il bersaglio ha <b>150 PF o meno</b>.</li>
                            <li><b>Gabbia di Forza:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 1.500 mo, consumata) | Gittata: <b>30 m</b> | Durata: <b>1 ora</b> | Effetto: intrappola un'area in una gabbia o scatola indistruttibile.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Parola del Potere: Guarire:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina tutti i PF a 1 creatura e rimuove Affascinato, Spaventato, Paralizzato, Stordito o Prono.</li>
                            <li><b>Lungimiranza:</b> Tempo: <b>1 minuto</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (piuma di colibrì) | Gittata: <b>Contatto</b> | Durata: <b>8 ore</b> | Effetto: Vantaggio a tiri per colpire, prove e TS; svantaggio contro di te.</li>
                            <li><b>Polimorfismo Vero:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (goccia di mercurio, gomma arabica e fumo) | Gittata: <b>9 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: trasforma creatura in creatura o oggetto in creatura (fino a GS/livello consentito).</li>
                            <li><b>Parola del Potere: Uccidere:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: uccide all'istante una creatura con <b>100 PF o meno</b>.</li>
                        </ul>
                    </div>
                </div>
            </div>`
        },


        {
            id: "vantaggi",
            titolo: "Collegi & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Collegio della Sapienza:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Bonus Proficiencies</i> (3 abilità a scelta) e <i>Parole di Taglio</i> (Reazione spendendo 1 dado Ispirazione Bardica per sottrarre il risultato a tiro per colpire, prova di caratteristica o danni di una creatura entro 18 m).</li>
                        <li><b>Liv. 6:</b> <i>Segreti Magici Aggiuntivi</i> — apprendi 2 incantesimi di qualsiasi lista (contano come incantesimi da Bardo).</li>
                        <li><b>Liv. 14:</b> <i>Competenza Impareggiabile</i> — quando fai una prova di caratteristica con cui non hai competenza, puoi aggiungere 1 dado Ispirazione Bardica al totale.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Collegio del Valore:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Competenza in armature medie, scudi e armi da guerra; <i>Ispirazione in Combattimento</i> (un alleato può aggiungere il dado al danno o alla CA in Reazione).</li>
                        <li><b>Liv. 6:</b> <i>Attacco Extra</i> (2 attacchi con l'azione Attacco).</li>
                        <li><b>Liv. 14:</b> <i>Battaglia Magica</i> — quando usi l'azione per lanciare un incantesimo da Bardo, puoi effettuare 1 attacco con un'arma come Azione Bonus.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">3. Collegio delle Spade:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Competenza in armature medie e scimitarra; scegli uno Stile di Combattimento (Duellante o Combattimento con Due Armi) e sblocchi le <i>Fioriture delle Lame</i> alimentate da Ispirazione Bardica.</li>
                        <li><b>Liv. 6:</b> <i>Attacco Extra</i> (2 attacchi con l'azione Attacco).</li>
                        <li><b>Liv. 14:</b> <i>Maestria delle Fioriture</i> — puoi usare le Fioriture delle Lame 1 volta per turno senza spendere un dado Ispirazione Bardica (tirando un <b>d6</b> al posto del dado standard).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">4. Collegio dell'Eloquenza:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Argento sulla Lingua</i> (minimo 10 sul d20 nelle prove di Persuasione e Inganno) e <i>Parole Inquietanti</i> (Azione Bonus, 1 dado Ispirazione per sottrarre il risultato al prossimo TS di 1 creatura entro 18 m).</li>
                        <li><b>Liv. 6:</b> <i>Infezione di Ispirazione</i> — se un alleato usa il tuo dado Ispirazione e fallisce comunque, lo conserva; inoltre <i>Parole di Energia</i> permette di riassegnare un dado non speso a un altro alleato.</li>
                        <li><b>Liv. 14:</b> <i>Contagio Ispirazionale</i> — quando un alleato supera una prova, un TS o un attacco grazie alla tua Ispirazione, puoi dare un dado Ispirazione (senza consumare i tuoi usi, fino a Mod. Carisma per Riposo Lungo) a un'altra creatura entro 18 m.</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Slot Incantesimo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Incantesimi, Ispirazione Bardica (d6)</td><td style="padding:5px; border:1px solid #333;">2 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Jack of All Trades, Canzone di Riposo (d6)</td><td style="padding:5px; border:1px solid #333;">3 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Collegio Bardico, Maestria</td><td style="padding:5px; border:1px solid #333;">4 (1°), 2 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Ispirazione (d8), Fonte di Ispirazione</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 2 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Controfascino, Privilegio Collegio</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 1 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 2 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Canzone di Riposo (d8)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 1 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Ispirazione (d10), Maestria, Segreti Magici</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Canzone di Riposo (d10)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Segreti Magici, Privilegio Collegio</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Ispirazione (d12)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Canzone di Riposo (d12)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Segreti Magici</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Ispirazione Superiore</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 2 (7°), 1 (8°), 1 (9°)</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Chierico": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Incantesimi:</b> 8 + Bonus di Competenza + Mod. Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere e medie, scudi (pesanti secondo Dominio); armi semplici; TS in Saggezza e Carisma; 2 abilità tra Intuizione, Medicina, Persuasione, Religione e Storia.</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> <b>Canalizzare Divinità</b> (Scacciare Non Morti o poteri di Dominio), <b>Intervento Divino</b> e incantesimi di Dominio sempre preparati.</p>
            </div>`
        },
{
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<div style="font-size:12px; color:#ccc; line-height:1.45;">
                <p style="margin:0 0 8px 0;">
                    <b style="color:#ff9900;">Trucchetti Conosciuti:</b> <b>3</b> al 1° liv. → <b>4</b> al 4° liv. → <b>5</b> al 10° liv. (restano 5 fino al 20° liv.). Non ci sono sostituzioni standard a ogni livello (salvo regole opzionali del tavolo).
                </p>
                <table style="width:100%; border-collapse:collapse; font-size:11.5px; color:#ddd; margin:0 0 8px 0;">
                    <thead>
                        <tr style="background:#262626; color:#ff9900; text-align:left;">
                            <th style="padding:4px 6px; border:1px solid #444;">Liv. Chierico</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Trucchetti Conosciuti</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Scala Danni / Dadi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">1°–3°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">4°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">5°–9°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">10°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">11°–16°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">17°–20°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">4 dadi</td></tr>
                    </tbody>
                </table>
                <p style="margin:0 0 8px 0;">
                    Caratteristica: <b>Saggezza</b> (CD TS = 8 + Bonus di Competenza + Mod. SAG; tiro per colpire = Bonus di Competenza + Mod. SAG). Puoi usare un simbolo sacro (amuleto, reliquiario o emblema) per le componenti <b>M</b> prive di costo in oro né consumo.
                </p>
                <p style="margin:0 0 8px 0; color:#ddd;">
                    <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni ed effetti scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
                </p>
                <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.5; color:#ddd;">
                    <li><b>Fiamma Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>1d8 danni radianti</b> (scala a 2d8/3d8/4d8), ignorando copertura parziale e di tre quarti.</li>
                    <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a una prova di caratteristica a sua scelta.</li>
                    <li><b>Resistenza:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (mantello in miniatura) | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a un tiro salvezza a sua scelta.</li>
                    <li><b>Taumaturgia:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: prodigi minori (voce amplificata, fiamme alterate, tremiti innocui, porte che si aprono/chiudono, occhi mutati).</li>
                    <li><b>Rintocco dei Morti:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Saggezza fallito = <b>1d8 danni necrotici</b> (<b>1d12</b> se il bersaglio ha già perso PF; scala a 2d8/2d12, 3d8/3d12, 4d8/4d12).</li>
                    <li><b>Luce:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, M</b> (lucciola o muschio fosforescente) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: luce intensa 6 m + luce fioca 6 m sull'oggetto toccato (TS Destrezza se ostile).</li>
                    <li><b>Stabilizzare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: una creatura morente a 0 PF diventa <b>Stabile</b> senza bisogno di TS contro morte.</li>
                    <li><b>Parola Radiosa:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore (raggio 1,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>1d6 danni radianti</b> (scala a 2d6/3d6/4d6) su creature entro 1,5 m.</li>
                </ul>
            </div>`
        },

        {
            id: "incantesimi",
            titolo: "Incantesimi (1°–9° Liv.)",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Preparazione:</b> Mod. Saggezza + livello del Chierico (min. 1), modificabile a ogni Riposo Lungo (più gli incantesimi di Dominio sempre preparati).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Rituali:</b> Puoi lanciare come <b>Rituale</b> (+10 min, 0 slot) qualsiasi incantesimo con tag Rituale preparato.</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ff7675;">Slot (Incantatore Pieno):</b> Progressione fino al 9° livello; caratteristica <b>Saggezza</b> (CD TS = 8 + Bonus di Competenza + Mod. SAG; tiro per colpire = Bonus di Competenza + Mod. SAG).</p>
                <div style="display:flex; flex-direction:column; gap:10px; font-size:12px; line-height:1.45;">
                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>1d8 + Mod. Saggezza PF</b>.</li>
                            <li><b>Parola Guaritrice [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>1d4 + Mod. Saggezza PF</b> a una creatura visibile.</li>
                            <li><b>Dardo Guidato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>1 round</b> | Effetto: attacco a distanza con incantesimo per <b>4d6 danni radianti</b>; il prossimo attacco contro il bersaglio ha <b>Vantaggio</b>.</li>
                            <li><b>Benedizione:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (spruzzata d'acqua santa) | Gittata: <b>9 m (fino a 3 creature)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: i bersagli aggiungono <b>1d4</b> a tiri per colpire e TS.</li>
                            <li><b>Anatema:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (goccia di sangue) | Gittata: <b>9 m (fino a 3 creature)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Carisma fallito = sottraggono <b>1d4</b> a tiri per colpire e TS.</li>
                            <li><b>Scudo della Fede [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (piccola pergamena con testo sacro) | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: <b>+2 CA</b> a una creatura.</li>
                            <li><b>Santuario [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (piccolo specchio d'argento) | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: chi attacca/bersaglia il bersaglio deve superare un TS Saggezza o cambiare bersaglio/perdere l'attacco (termina se il bersaglio attacca o lancia incantesimi offensivi).</li>
                            <li><b>Individuazione del Male e del Bene:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: percepisci aberrazioni, celestiali, elementali, fatati, immondi e non morti entro 9 m.</li>
                            <li><b>Creare o Distruggere Acqua:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (goccia d'acqua per creare / granello di sabbia per distruggere) | Gittata: <b>9 m</b> | Durata: <b>Istantanea</b> | Effetto: crea o distrugge fino a 38 litri d'acqua (o nebbia/condensa).</li>
                            <li><b>Comando:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>1 round</b> | Effetto: TS Saggezza fallito = il bersaglio esegue una parola d'ordine (es. <i>Fermati</i>, <i>A terra</i>, <i>Fuggi</i>).</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Arma Spirituale [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto</b> | Effetto: arma spettrale che attacca con incantesimo in mischia per <b>1d8 + Mod. Saggezza danni da forza</b> (con Azione Bonus nei turni successivi).</li>
                            <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove 1 malattia o 1 condizione (Accecato, Assordato, Paralizzato, Avvelenato).</li>
                            <li><b>Preghiera di Guarigione:</b> Tempo: <b>10 minuti</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>Istantanea</b> | Effetto: fino a 6 creature recuperano <b>2d8 + Mod. Saggezza PF</b>.</li>
                            <li><b>Silenzio [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m (sfera raggio 6 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: nessun suono entra o esce; immunità a danni sonori e incantesimi con componente Verbale.</li>
                            <li><b>Protezione dal Veleno:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: neutralizza veleni attivi e conferisce Vantaggio ai TS contro il veleno.</li>
                            <li><b>Calmare Emozioni:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera raggio 6 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: sopprime Affascinato/Spaventato o calma ostilità nell'area.</li>
                            <li><b>Localizza Oggetto:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (rametto biforcuto) | Gittata: <b>Incantatore</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: percepisci la direzione di un oggetto noto o del tipo più vicino entro 300 m.</li>
                            <li><b>Vincolo di Interdizione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (anelli di platino da 50 mo ciascuno per bersaglio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: bersaglio ottiene <b>+1 CA</b>, +1 ai TS e Resistenza a tutti i danni; tu subisci lo stesso danno.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Spiriti Guardiani:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (simbolo sacro) | Gittata: <b>Incantatore (raggio 4,5 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: area di terreno difficile per i nemici; chi entra o inizia il turno fa TS Saggezza (<b>3d8 danni radianti o necrotici</b>, metà se riesce).</li>
                            <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: termina incantesimi di 3° liv. o inferiore; prova SAG per superiori.</li>
                            <li><b>Revivificare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (diamanti da 300 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: riporta in vita una creatura morta da non più di 1 minuto con 1 PF.</li>
                            <li><b>Rimuovi Maledizione:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: termina tutte le maledizioni su una creatura o oggetto toccato.</li>
                            <li><b>Faro di Speranza:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: Vantaggio ai TS Saggezza e TS contro morte; cure massimizzate.</li>
                            <li><b>Glifo di Interdizione:</b> Tempo: <b>1 ora</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (incenso e polvere di diamante da 200 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Finché non innescato o dissolto</b> | Effetto: trappola magica o incantesimo immagazzinato.</li>
                            <li><b>Luce Diurna:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera raggio 18 m)</b> | Durata: <b>1 ora</b> | Effetto: luce solare intensa che disperde oscurità magica di 3° liv. o inferiore.</li>
                            <li><b>Interdizione alla Morte:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>8 ore</b> | Effetto: la prima volta che il bersaglio scende a 0 PF torna invece a 1 PF.</li>
                            <li><b>Parlare con i Morti:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (incenso bruciato) | Gittata: <b>3 m</b> | Durata: <b>10 minuti</b> | Effetto: poni fino a 5 domande a un cadavere con bocca e non sia un non morto (non può conoscere eventi successivi alla morte o creature ostili senza TS).</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Guardiano della Fede:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>8 ore</b> | Effetto: guardiano spettrale infligge <b>20 danni radianti</b> (TS Destrezza dimezza) alla prima creatura ostile che si avvicina (fino a 80 danni totali).</li>
                            <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (cinghia di cuoio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: ignora terreno difficile, paralisi e costrizioni magiche.</li>
                            <li><b>Bandire:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (oggetto sgradevole per il bersaglio) | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Carisma fallito = spedisce il bersaglio in un semipiano innocuo (permanente se nativo di un altro piano).</li>
                            <li><b>Divinazione [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (incenso e offerte da 25 mo, consumati) | Gittata: <b>Incantatore</b> | Durata: <b>Istantanea</b> | Effetto: risposta veritiera su un evento futuro legato a un piano/azione.</li>
                            <li><b>Aura di Vita:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore (raggio 9 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: con Azione Bonus curi <b>2d6 PF</b> a una creatura entro 9 m.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Colonna di Fiamma:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (pizzico di zolfo) | Gittata: <b>18 m (cilindro raggio 3 m, alto 12 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>4d6 danni da fuoco + 4d6 danni radianti</b> (metà se riesce).</li>
                            <li><b>Ristorare Superiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 100 mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove Affascinato, Pietrificato, Maledizione o cali ai max PF.</li>
                            <li><b>Guarigione di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: fino a 6 creature recuperano <b>3d8 + Mod. Saggezza PF</b> e rimuovono condizioni.</li>
                            <li><b>Piaga degli Insetti:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (bocca di locusta, granello di zucchero e macchia di grasso) | Gittata: <b>90 m (sfera raggio 6 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: terreno difficile, oscuramento leggero e <b>4d10 danni perforanti</b> (TS Costituzione dimezza).</li>
                            <li><b>Scrutare:</b> Tempo: <b>10 minuti</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (focus da 1.000 mo, es. specchio o sfera di cristallo) | Gittata: <b>Illimitata (stesso piano)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: osserva a distanza un bersaglio o luogo.</li>
                            <li><b>Alzare i Morti:</b> Tempo: <b>1 ora</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (diamante da 500 mo, consumato) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: riporta in vita una creatura morta da non più di 10 giorni con 1 PF.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Guarigione:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>70 PF</b> e rimuove Cecità, Sordità e malattie.</li>
                            <li><b>Banchetto degli Eroi:</b> Tempo: <b>10 minuti</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (calice ingioiellato da 1.000 mo, consumato) | Gittata: <b>9 m</b> | Durata: <b>24 ore</b> | Effetto: immunità a Spaventato/veleno, Vantaggio ai TS Saggezza e <b>+2d10 PF massimi</b> per 24 ore.</li>
                            <li><b>Barriera di Lame:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: muro di lame rotanti (<b>6d10 danni taglienti</b>, TS Destrezza dimezza).</li>
                            <li><b>Interdizione Planare:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (polvere d'argento, ferro, legno e pietra da 1.000 mo, consumati) | Gittata: <b>Incantatore</b> | Durata: <b>24 ore</b> | Effetto: blocca teletrasporto/viaggi planari non autorizzati nell'area.</li>
                            <li><b>Raggio di Luce Solare:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (lente d'ingrandimento) | Gittata: <b>Incantatore (linea 18 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: <b>6d8 danni radianti</b> e <i>Accecato</i> su TS Costituzione fallito; fascio riattivabile con Azione.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Resurrezione:</b> Tempo: <b>1 ora</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (diamante da 1.000 mo, consumato) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: riporta in vita una creatura morta fino a 1 secolo.</li>
                            <li><b>Tempesta di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>45 m</b> | Durata: <b>Istantanea</b> | Effetto: aree da 3 m cubi (fino a 10 cubi) infliggono <b>7d10 danni da fuoco</b> (TS Destrezza dimezza).</li>
                            <li><b>Simbolo:</b> Tempo: <b>1 minuto</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamanti e opali da 1.000 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Finché non innescato o dissolto</b> | Effetto: glifo protettivo/offensivo con effetto a scelta (morte, discordia, paura, dolore, sonno, stordimento).</li>
                            <li><b>Spostamento Planare:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (asta biforcuta d'oro da 250 mo) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: trasporta te e fino a 8 creature consenzienti verso un altro piano di esistenza.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Aura Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (reliquiario da 1.000 mo) | Gittata: <b>Incantatore (raggio 9 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: Vantaggio ai TS per gli alleati entro 9 m, svantaggio contro di loro e accecamento/conseguenze per chi colpisce in mischia.</li>
                            <li><b>Terremoto:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (manciata di terra, rocce e argilla) | Gittata: <b>36 m (raggio 30 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: fessure, crolli strutturali e TS Destrezza/Concentrazione compromessi.</li>
                            <li><b>Controllare Meteo:</b> Tempo: <b>10 minuti</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (incenso bruciato e terra/acqua) | Gittata: <b>Incantatore (raggio 7,5 km)</b> | Durata: <b>8 ore (Concentrazione)</b> | Effetto: altera precipitazioni, temperatura e vento.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Guarigione di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina tutti i PF a fino a 6 creature e rimuove condizioni gravi.</li>
                            <li><b>Resurrezione Vera:</b> Tempo: <b>1 ora</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (diamanti da 25.000 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: riporta in vita una creatura morta fino a 200 anni anche senza corpo.</li>
                            <li><b>Portale:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (anello d'oro da 5.000 mo) | Gittata: <b>36 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: apre un portale dimensionale verso un luogo preciso su un altro piano.</li>
                            <li><b>Parola Divina:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>9° liv.</b> | Componenti: <b>V</b> | Gittata: <b>9 m</b> | Durata: <b>Istantanea</b> | Effetto: effetti graduati in base ai PF (assordato, accecato, stordito o ucciso se 20 PF o meno).</li>
                        </ul>
                    </div>
                </div>
            </div>`
        },



        {
            id: "vantaggi",
            titolo: "Domini & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Dominio della Vita:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> Competenza in armature pesanti; <i>Discepolo della Vita</i> (gli incantesimi di cura di 1° liv. o superiore ripristinano <b>+2 + livello incantesimo PF</b> extra).</li>
                        <li><b>Liv. 6:</b> <i>Guaritore Benedetto</i> — quando lanci un incantesimo di cura su un altro alleato, recuperi anche tu <b>2 + livello incantesimo PF</b>.</li>
                        <li><b>Liv. 8:</b> <i>Colpo Divino</i> — 1 volta per turno aggiungi <b>+1d8 danni radianti</b> a un colpo d'arma andato a segno (sale a <b>+2d8</b> al Liv. 14).</li>
                        <li><b>Liv. 17:</b> <i>Guarigione Suprema</i> — quando dovresti tirare i dadi per curare con un incantesimo, ottieni sempre il valore massimo possibile.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Dominio della Luce:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <i>Bagliore Protettivo</i> — Reazione per imporre Svantaggio al tiro per colpire di una creatura entro 9 m (usi = Mod. Saggezza per Riposo Lungo).</li>
                        <li><b>Liv. 6:</b> <i>Bagliore Migliorato</i> — puoi usare <i>Bagliore Protettivo</i> anche quando la creatura attacca un alleato e sblocchi <i>Radianza dell'Alba</i> (Canalizzare Divinità ad area con danni radianti).</li>
                        <li><b>Liv. 8:</b> <i>Potenza Incantesimi</i> — aggiungi il Mod. Saggezza ai danni di qualsiasi trucchetto da Chierico.</li>
                        <li><b>Liv. 17:</b> <i>Corona di Luce</i> — Azione per emanare luce solare per 1 minuto, imponendo Svantaggio ai TS contro incantesimi che infliggono danni da fuoco o radianti.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">3. Dominio della Tempesta:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> Competenza in armi da guerra e armature pesanti; <i>Ira della Tempesta</i> (Reazione per infliggere <b>2d8 danni da fulmine o tuono</b> a chi ti colpisce entro 1,5 m; usi = Mod. Saggezza).</li>
                        <li><b>Liv. 6:</b> <i>Colpo di Fulmine</i> — quando infliggi danni da fulmine con un incantesimo di 1° liv. o superiore, puoi spingere una creatura Grande o inferiore fino a <b>3 m</b>.</li>
                        <li><b>Liv. 8:</b> <i>Colpo Divino</i> — 1 volta per turno aggiungi <b>+1d8 danni tuono</b> a un colpo d'arma (sale a <b>+2d8</b> al Liv. 14).</li>
                        <li><b>Liv. 17:</b> <i>Nato dalla Tempesta</i> — ottieni velocità di volo pari alla velocità di movimento in aree all'aperto (o dove non sei al chiuso).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">4. Dominio della Guerra:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> Competenza in armi da guerra e armature pesanti; <i>Sacerdote della Guerra</i> (attacco con arma come Azione Bonus; usi = Mod. Saggezza).</li>
                        <li><b>Liv. 6:</b> <i>Colpo Mirato</i> (Canalizzare Divinità) — <b>+10</b> a un tiro per colpire tuo o di un alleato entro 9 m.</li>
                        <li><b>Liv. 8:</b> <i>Colpo Divino</i> — 1 volta per turno aggiungi <b>+1d8 danni dell'arma</b> (sale a <b>+2d8</b> al Liv. 14).</li>
                        <li><b>Liv. 17:</b> <i>Avatar della Battaglia</i> — Resistenza a danni contundenti, perforanti e taglienti da armi non magiche.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#55efc4;">5. Dominio della Pace:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <i>Legame Protettivo</i> — colleghi fino a un numero di creature pari al Bonus di Competenza (1/turno aggiungono <b>1d4</b> a un tiro per colpire, prova o TS).</li>
                        <li><b>Liv. 6:</b> <i>Movimento Protettivo</i> — la tua velocità aumenta di <b>3 m</b> e in Reazione puoi muoverti fino alla tua velocità senza provocare AdO per proteggere un alleato legato.</li>
                        <li><b>Liv. 8:</b> <i>Potenza Incantesimi</i> — aggiungi il Mod. Saggezza ai danni dei trucchetti da Chierico.</li>
                        <li><b>Liv. 17:</b> <i>Espansione del Legame</i> — quando un alleato legato subisce danni, un altro alleato legato può usare la Reazione per assorbirli al posto suo (con Resistenza).</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Slot Incantesimo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Incantesimi, Dominio Divino</td><td style="padding:5px; border:1px solid #333;">2 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Canalizzare Divinità (1/RB)</td><td style="padding:5px; border:1px solid #333;">3 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 2 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Distruggere Non Morti (GS 1/2)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 2 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Canalizzare Divinità (2/RB), Dominio</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 1 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">ASI / Talento, Dominio, GS 1</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 2 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 1 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Intervento Divino</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Distruggere Non Morti (GS 2)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Distruggere Non Morti (GS 3)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Dominio, GS 4</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Canalizzare Divinità (3/RB)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Intervento Divino Automatico</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 2 (7°), 1 (8°), 1 (9°)</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Druido": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Incantesimi:</b> 8 + Bonus di Competenza + Mod. Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere e medie non metalliche, scudi non metallici; armi naturali/semplici da lista; TS in Intelligenza e Saggezza; Druidico.</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> <b>Forma Selvatica</b> (trasformazione in bestie con GS e movimenti dedicati), controllo del territorio, concentrazione e <b>Corpo Senza Tempo</b>.</p>
            </div>`
        },
{
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<div style="font-size:12px; color:#ccc; line-height:1.45;">
                <p style="margin:0 0 8px 0;">
                    <b style="color:#ff9900;">Trucchetti Conosciuti:</b> <b>2</b> al 1° liv. → <b>3</b> al 4° liv. → <b>4</b> al 10° liv. (restano 4 fino al 20° liv.). Non ci sono sostituzioni standard a ogni livello (salvo regole opzionali del tavolo).
                </p>
                <table style="width:100%; border-collapse:collapse; font-size:11.5px; color:#ddd; margin:0 0 8px 0;">
                    <thead>
                        <tr style="background:#262626; color:#ff9900; text-align:left;">
                            <th style="padding:4px 6px; border:1px solid #444;">Liv. Druido</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Trucchetti Conosciuti</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Scala Danni / Dadi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">1°–3°</td><td style="padding:4px 6px; border:1px solid #333;">2</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">4°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">5°–9°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">10°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">11°–16°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">17°–20°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">4 dadi</td></tr>
                    </tbody>
                </table>
                <p style="margin:0 0 8px 0;">
                    Caratteristica: <b>Saggezza</b> (CD TS = 8 + Bonus di Competenza + Mod. SAG; tiro per colpire = Bonus di Competenza + Mod. SAG). Puoi usare un focus druidico (ramo, verga, bastone o totem naturale) per le componenti <b>M</b> prive di costo in oro né consumo.
                </p>
                <p style="margin:0 0 8px 0; color:#ddd;">
                    <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni ed effetti scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
                </p>
                <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.5; color:#ddd;">
                    <li><b>Druidismo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>Istantanea</b> | Effetto: prodigi naturali minori (meteo locale, fiori/semi che sbocciano, odori/suoni, braci/fiamme).</li>
                    <li><b>Frusta di Spine:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (stelo di pianta spinosa) | Gittata: <b>9 m</b> | Durata: <b>Istantanea</b> | Effetto: attacco in mischia con incantesimo; <b>1d6 danni perforanti</b> (scala a 2d6/3d6/4d6) e tira verso di te di <b>3 m</b> una creatura Grande o inferiore.</li>
                    <li><b>Guida:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a una prova di caratteristica a sua scelta.</li>
                    <li><b>Produrre Fiamma:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore (lancio 9 m)</b> | Durata: <b>10 minuti</b> | Effetto: luce nella mano; puoi lanciare una fiamma (attacco a distanza con incantesimo) per <b>1d8 danni da fuoco</b> (scala a 2d8/3d8/4d8).</li>
                    <li><b>Resistenza:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (mantello in miniatura) | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: il bersaglio aggiunge <b>1d4</b> a un tiro salvezza a sua scelta.</li>
                    <li><b>Shillelagh:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (vischio, trifoglio e randello o bastone ferrato) | Gittata: <b>Contatto</b> | Durata: <b>1 minuto</b> | Effetto: bastone ferrato o randello usa <b>Saggezza</b> per colpire/danni e infligge <b>1d8</b> (scala con i livelli/regola del tavolo) come arma magica.</li>
                    <li><b>Veleno Spruzzato:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>1d12 danni da veleno</b> (scala a 2d12/3d12/4d12).</li>
                    <li><b>Rintocco dei Morti:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Saggezza fallito = <b>1d8 danni necrotici</b> (<b>1d12</b> se il bersaglio ha già perso PF; scala a 2d8/2d12, 3d8/3d12, 4d8/4d12).</li>
                    <li><b>Stabilizzare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: una creatura morente a 0 PF diventa <b>Stabile</b> senza bisogno di TS contro morte.</li>
                    <li><b>Creare Falò:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (quadrato 1,5 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: falò magico; TS Destrezza fallito = <b>1d8 danni da fuoco</b> (scala a 2d8/3d8/4d8) a chi entra o termina il turno nell'area.</li>
                    <li><b>Modellare la Terra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S</b> | Gittata: <b>9 m (cubo 1,5 m)</b> | Durata: <b>Istantanea / 1 ora</b> | Effetto: scava, modella o crea terreno difficile in terra/pietra non lavorata (max 2 effetti attivi).</li>
                </ul>
            </div>`
        },

        {
            id: "incantesimi",
            titolo: "Incantesimi (1°–9° Liv.)",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Preparazione:</b> Mod. Saggezza + livello del Druido (min. 1), modificabile a ogni Riposo Lungo (più gli incantesimi di Circolo sempre preparati).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Rituali:</b> Puoi lanciare come <b>Rituale</b> (+10 min, 0 slot) qualsiasi incantesimo con tag Rituale preparato.</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ff7675;">Slot (Incantatore Pieno):</b> Progressione fino al 9° livello; caratteristica <b>Saggezza</b> (CD TS = 8 + Bonus di Competenza + Mod. SAG; tiro per colpire = Bonus di Competenza + Mod. SAG).</p>
                <div style="display:flex; flex-direction:column; gap:10px; font-size:12px; line-height:1.45;">
                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Cura Ferite:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>1d8 + Mod. Saggezza PF</b>.</li>
                            <li><b>Parola Guaritrice [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>1d4 + Mod. Saggezza PF</b> a una creatura visibile.</li>
                            <li><b>Intralciare:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>27 m (quadrato 6 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: terreno difficile; TS Forza fallito = <b>Intralciato</b>.</li>
                            <li><b>Fuoco Fatato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m (cubo 6 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Destrezza fallito = contorno luminoso e <b>Vantaggio</b> ai tiri per colpire contro i bersagli.</li>
                            <li><b>Onda Tonante:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore (cubo 4,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>2d8 danni sonori</b> + spinta di <b>3 m</b> (metà danni e nessuna spinta se riesce).</li>
                            <li><b>Foschia Nebbiosa:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m (sfera raggio 6 m)</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: area <b>pesantemente oscurata</b>.</li>
                            <li><b>Assorbire Elementi [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Componenti: <b>S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 round</b> | Effetto: Resistenza a 1 danno elementale subito fino all'inizio del prossimo turno + <b>1d6</b> extra in mischia.</li>
                            <li><b>Bacche Buone:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (rametto di vischio) | Gittata: <b>Contatto</b> | Durata: <b>24 ore</b> | Effetto: crea 10 bacche (ognuna ripristina <b>1 PF</b> e sazia per 1 giorno).</li>
                            <li><b>Parlare con gli Animali [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>10 minuti</b> | Effetto: comprendi e comunichi verbalmente con le bestie.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Passare Senza Tracce:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (cenere di vischio bruciato e ramoscello di abete) | Gittata: <b>Incantatore (raggio 9 m)</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: <b>+10 a Furtività</b> per te e alleati entro 9 m e nessuna traccia lasciata.</li>
                            <li><b>Ristorare Inferiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove 1 malattia o 1 condizione (Accecato, Assordato, Paralizzato, Avvelenato).</li>
                            <li><b>Lama Infuocata [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (foglia di sommacco) | Gittata: <b>Incantatore</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: arma infligge <b>+3d6 danni da fuoco</b> (scalabili con slot superiori).</li>
                            <li><b>Raggio di Luna:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (seme di opale e 5 pezzi di pietra di luna) | Gittata: <b>36 m (cilindro raggio 1,5 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: fascio lunare (<b>2d10 danni radianti</b>, TS Costituzione dimezza); sposta con 1 Azione.</li>
                            <li><b>Pelle di Corteccia:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (manciata di corteccia di quercia) | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: CA minima <b>16</b> per il bersaglio.</li>
                            <li><b>Folata di Vento:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (seme di legume) | Gittata: <b>Incantatore (linea 18 m x 3 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: spinge di <b>4,5 m</b> e crea terreno difficile.</li>
                            <li><b>Localizza Animale o Pianta [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (manciata di pelo di segugio) | Gittata: <b>Incantatore</b> | Durata: <b>10 minuti</b> | Effetto: individua direzione e distanza di un tipo di bestia o pianta entro 7,5 km.</li>
                            <li><b>Riscaldare il Metallo:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (pezzo di ferro e fiamma) | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: <b>2d8 danni da fuoco</b> a chi tocca l'oggetto e Svantaggio su attacchi/prove se non lo molla.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Evoca Animali:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>27 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: richiama spiriti bestiali/creature secondo statblock o GS del tavolo.</li>
                            <li><b>Evoca Fulmini:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: tempesta; TS Destrezza fallito = <b>3d10 danni da fulmine</b> (metà se riesce; richiama con 1 Azione).</li>
                            <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: termina incantesimi di 3° liv. o inferiore; prova SAG per superiori.</li>
                            <li><b>Muro di Vento:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (ventaglio minuscolo e piuma esotica) | Gittata: <b>36 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: barriera che blocca/devia attacchi a distanza e spinge creature.</li>
                            <li><b>Crescita Vegetale:</b> Tempo: <b>1 Azione / 8 ore</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>45 m</b> | Durata: <b>Istantanea</b> | Effetto: rende 30 m di vegetazione terreno difficile estremo (costa 1,2 m per 30 cm).</li>
                            <li><b>Protezione dall'Energia:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: Resistenza a 1 tipo di danno elementale scelto.</li>
                            <li><b>Luce Diurna:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (sfera raggio 18 m)</b> | Durata: <b>1 ora</b> | Effetto: luce solare intensa che disperde oscurità magica di 3° liv. o inferiore.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Polimorfismo:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (bruco) | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: trasforma 1 creatura in una Bestia (TS Saggezza se ostile).</li>
                            <li><b>Tempesta di Ghiaccio:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (pizzico di polvere e goccia d'acqua) | Gittata: <b>90 m (cilindro raggio 6 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>2d8 contundenti + 4d6 freddo</b> (metà se riesce) e terreno difficile.</li>
                            <li><b>Muro di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (pezzetto di carbone di legna) | Gittata: <b>36 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: barriera o anello; TS Destrezza per <b>5d8 danni da fuoco</b>.</li>
                            <li><b>Libertà di Movimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (cinghia di cuoio) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: ignora terreno difficile, paralisi e costrizioni magiche.</li>
                            <li><b>Evoca Elementali Minori:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>27 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: richiama presenze naturali/elementali secondo le regole del tavolo.</li>
                            <li><b>Guardiano della Natura:</b> Tempo: <b>1 Azione Bonus</b> | Slot: <b>4° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: forma naturale con bonus su Destrezza/Forza, terreno difficile o attacchi extra.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Cono di Freddo:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (piccolo cono di vetro o cristallo) | Gittata: <b>Incantatore (cono 18 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>8d8 danni da freddo</b> (metà se riesce).</li>
                            <li><b>Ristorare Superiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 100 mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rimuove Affascinato, Pietrificato, Maledizione o cali ai max PF.</li>
                            <li><b>Piaga degli Insetti:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (bocca di locusta, granello di zucchero e macchia di grasso) | Gittata: <b>90 m (sfera raggio 6 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: terreno difficile, oscuramento e <b>4d10 danni perforanti</b>.</li>
                            <li><b>Muro di Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (blocchetto di granito) | Gittata: <b>36 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: barriera di pietra solida modellabile.</li>
                            <li><b>Camminare tra gli Alberi:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: teletrasporto tra alberi della stessa specie fino a 150 m.</li>
                            <li><b>Evoca Elementale:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (aria, terra, fuoco o acqua in fiala/urna da 400 mo) | Gittata: <b>27 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: evoca uno spirito elementale che combatte ai tuoi ordini.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Guarigione:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: ripristina <b>70 PF</b> e rimuove Cecità, Sordità e malattie.</li>
                            <li><b>Banchetto degli Eroi:</b> Tempo: <b>10 minuti</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (calice ingioiellato da 1.000 mo, consumato) | Gittata: <b>9 m</b> | Durata: <b>24 ore</b> | Effetto: immunità a Spaventato/veleno e <b>+2d10 PF massimi</b>.</li>
                            <li><b>Raggio Solare:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (lente d'ingrandimento) | Gittata: <b>Incantatore (linea 18 m x 1,5 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Costituzione fallito = <b>6d8 danni radianti</b> + <b>Accecato</b> (ripetibile con 1 Azione).</li>
                            <li><b>Muovere Terra:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (manciata di ferro, pietra e argilla) | Gittata: <b>36 m</b> | Durata: <b>2 ore (Concentrazione)</b> | Effetto: rimodella terreno/rocce/sabbia su larga scala.</li>
                            <li><b>Trasportare tramite Piante:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>1 round</b> | Effetto: collega due piante grandi o più grandi sullo stesso piano per teletrasporto.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Tempesta di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>45 m</b> | Durata: <b>Istantanea</b> | Effetto: aree da 3 m cubi infliggono <b>7d10 danni da fuoco</b> (TS Destrezza dimezza).</li>
                            <li><b>Rigenerazione:</b> Tempo: <b>1 minuto</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (rosario di preghiera) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: ripristina <b>4d8 + 15 PF</b> e poi <b>1 PF/round</b> (ricrescono arti).</li>
                            <li><b>Spostamento Planare:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (asta biforcuta d'oro da 250 mo) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: trasporta te e fino a 8 creature su un altro piano.</li>
                            <li><b>Miraggio Arcano:</b> Tempo: <b>10 minuti</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Vista</b> | Durata: <b>10 giorni</b> | Effetto: altera visivamente e tattilmente un'area fino a 1,5 km².</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Esplosione Solare:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (pezzo di pietra solare) | Gittata: <b>45 m (raggio 18 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>12d6 danni radianti</b> + <b>Accecato per 1 minuto</b>.</li>
                            <li><b>Terremoto:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (manciata di terra, rocce e argilla) | Gittata: <b>36 m (raggio 30 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: fessure, crolli strutturali e TS Destrezza/Concentrazione compromessi.</li>
                            <li><b>Controllare Meteo:</b> Tempo: <b>10 minuti</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (incenso bruciato e terra/acqua) | Gittata: <b>Incantatore (raggio 7,5 km)</b> | Durata: <b>8 ore (Concentrazione)</b> | Effetto: altera precipitazioni, temperatura e vento.</li>
                            <li><b>Animare Piante:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>27 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: anima alberi o piante circostanti come guardiani.</li>
                        </ul>
                    </div>

                    <div style="background:#1a1a1a; padding:10px; border-radius:6px; border:1px solid #333;">
                        <b style="color:#66ccff; font-size:13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
                        <ul style="margin:6px 0 0 18px; padding:0;">
                            <li><b>Lungimiranza:</b> Tempo: <b>1 minuto</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (piuma di colibrì) | Gittata: <b>Contatto</b> | Durata: <b>8 ore</b> | Effetto: Vantaggio a tiri per colpire, prove e TS; svantaggio contro di te.</li>
                            <li><b>Tempesta di Vendetta:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Vista</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: tempesta catastrofica su raggio di 110 m con danni progressivi a round.</li>
                            <li><b>Cambiare Forma:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (ampolla di giada da 1.500 mo contenente sangue di creatura) | Gittata: <b>Incantatore</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: ti trasformi in una creatura con GS fino al tuo livello (mantenendo capacità di classe/incantesimi compatibili).</li>
                        </ul>
                    </div>
                </div>
            </div>`
        },

        {
            id: "vantaggi",
            titolo: "Circoli & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Circolo della Luna:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Forma Selvatica da Combattimento</i> (trasformazione con Azione Bonus e spesa di slot incantesimo per curarti di <b>1d8 PF</b> per livello dello slot).</li>
                        <li><b>Liv. 6:</b> <i>Colpi Primordiali</i> — gli attacchi in Forma Selvatica contano come magici per superare resistenze/immunità; sblocchi bestie con GS superiore (<b>livello Druido ÷ 3</b>).</li>
                        <li><b>Liv. 10:</b> <i>Forma Selvatica Elementale</i> — puoi spendere 2 usi di Forma Selvatica per assumere la forma di un Elementale (Aria, Fuoco, Terra o Acqua).</li>
                        <li><b>Liv. 14:</b> <i>Mille Forme</i> — puoi lanciare <i>Alterare Sé Stessi</i> a volontà.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Circolo della Terra:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Trucchetto Bonus</i> (+1 trucchetto da Druido) e <i>Recupero Naturale</i> (recuperi slot incantesimo fino a metà del livello da Druido a Riposo Breve, 1/RL).</li>
                        <li><b>Liv. 3:</b> <i>Incantesimi di Circolo (2° liv.)</i> — sempre preparati in base al bioma scelto.</li>
                        <li><b>Liv. 5:</b> <i>Incantesimi di Circolo (3° liv.)</i> — sempre preparati in base al bioma scelto.</li>
                        <li><b>Liv. 7:</b> <i>Incantesimi di Circolo (4° liv.)</i> — sempre preparati in base al bioma scelto.</li>
                        <li><b>Liv. 9:</b> <i>Incantesimi di Circolo (5° liv.)</i> — sempre preparati in base al bioma scelto.</li>
                        <li><b>Liv. 10:</b> <i>Immunità alla Natura</i> — immunità a malattie e alla condizione Avvelenato; non puoi essere Affascinato o Spaventato da Elementali o Fatati.</li>
                        <li><b>Liv. 14:</b> <i>Santuario della Natura</i> — le creature di tipo Bestia o Vegetale devono superare un TS Saggezza per attaccarti.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">3. Circolo delle Stelle:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Carta Astrale</i> (lanci gratuiti di <i>Dardo Guidato</i>) e <i>Forma Stellare</i> (Azione Bonus, usi = Bonus di Competenza: <i>Arciere</i>, <i>Calice</i> o <i>Drago</i>).</li>
                        <li><b>Liv. 6:</b> <i>Presagi Cosmici</i> — a Riposo Lungo tiri un dado per assegnare <i>Abbondanza</i>, <i>Sventura</i> o <i>Vuoto</i> (Reazione per ±1d6 a tiri entro 9 m).</li>
                        <li><b>Liv. 10:</b> <i>Costellazioni Brillanti</i> — i dadi di <i>Arciere</i> e <i>Calice</i> salgono a <b>2d8</b> e puoi cambiare costellazione all'inizio di ogni turno.</li>
                        <li><b>Liv. 14:</b> <i>Pieno di Stelle</i> — mentre sei in Forma Stellare ottieni Resistenza a contundenti, perforanti e taglienti non magici e velocità di volo di <b>6 m</b>.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">4. Circolo delle Spore:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Alone di Spore</i> (Reazione, danni necrotici) e <i>Entità Simbiotica</i> (PF temporanei + danni extra necrotici alle armi + aura di spore).</li>
                        <li><b>Liv. 6:</b> <i>Servitore Fungino</i> — puoi animare un cadavere di Piccolo/Medio con spore per farne un alleato temporaneo.</li>
                        <li><b>Liv. 10:</b> <i>Spore Infette</i> — con Azione Bonus lanci spore su una creatura entro 9 m per danni necrotici potenziati.</li>
                        <li><b>Liv. 14:</b> <i>Corpo Fungino</i> — immunità a danni necrotici, veleno, Avvelenato, Accecato, Assordato e Paralizzato; niente colpi critici contro di te.</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Slot Incantesimo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Druidico, Incantesimi</td><td style="padding:5px; border:1px solid #333;">2 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Forma Selvatica, Circolo Druidico</td><td style="padding:5px; border:1px solid #333;">3 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 2 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento, GS 1/2</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 2 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Circolo</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 1 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">ASI / Talento, GS 1 (no volo/nuoto)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 2 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 1 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Circolo</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Circolo</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Corpo Senza Tempo, Lancio in Forma</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Arcidruido (Forma Selvatica illimitata)</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 2 (7°), 1 (8°), 1 (9°)</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Evocatore": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Carisma o Intelligenza (secondo build).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Evocazioni:</b> 8 + Bonus di Competenza + Mod. Caratteristica Chiave.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere, armi semplici, TS in Saggezza e Carisma (o Intelligenza).</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Gestione evocazioni:</b>Si possono usare un massimo di 3 soggiogamenti riusciti ogni giorno e si resettano ogni riposo lungo fino ad un massimo di 9 creature soggiogate.
Una creatura soggiogata può sempre essere liberata in ogni momento anche in battaglia ma a discapito di un azione bonus.
Quando si evoca una creatura soggiogata si tira un d10 e il risultato equivale hai punti ferita dell evocazione e dal momento che i pf  scendono a 0 la creatura viene dichiarata morta e non può più essere evocata fino al prossimo riposo lungo, l' evocatore possiede 2 o più creature uguali (2 lupi, 2 scheletri, ecc..) può evocarli simultaneamente aggiungendo un d10 per i pf per ogni creatura evocata..</p>
            </div>`
        },
        {
            id: "vantaggi",
            titolo: "Sottoclassi & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Patto dell'Avanguardia:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Evocazioni resistenti in prima linea con provocazione.</li>
                        <li><b>Liv. 6 / 10:</b> Scudo condiviso e riposizionamento in reazione.</li>
                        <li><b>Liv. 14:</b> Colosso legato con danni ridotti.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Sciame / Legione:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Più unità minori coordinate per controllo area e fiancheggiamento.</li>
                        <li><b>Liv. 6 / 10:</b> Attacchi sincronizzati e recupero rapido.</li>
                        <li><b>Liv. 14:</b> Battaglione persistente.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">3. Evocatore Astrale:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> Entità planari con attacchi a distanza e teletrasporto tattico.</li>
                        <li><b>Liv. 6 / 10:</b> Danni di forza/radianti e scambio di posizione.</li>
                        <li><b>Liv. 14:</b> Avatar planare.</li>
                    </ul>
                </div>
            </div>`
        },
        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Liv. Evoc. & Comp.</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Evocazione </td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Sottoclasse Evocatore</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Attacco Coordinato</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Sottoclasse</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Trasferimento Vitale</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Sottoclasse</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Ancora Planare</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 4</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Sottoclasse</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 4</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 4</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 4</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 4</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 5</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 5</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">Livello soggiogamento 5</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Guerriero": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d10 per livello (10 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Forza o Destrezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Manovre:</b> 8 + Bonus di Competenza + Mod. Forza o Destrezza (ove applicabile).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Tutte le armature, scudi, armi semplici e da guerra; TS in Forza e Costituzione.</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> <b>Stile di Combattimento</b>, <b>Second Wind</b> (recupero PF in Azione Bonus), <b>Action Surge</b> (azione extra) e fino a 4 attacchi per azione al 20° liv.</p>
                <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:10px 12px;">
                    <div style="font-weight:700;color:#ffaa00;margin-bottom:6px;">Stili di Combattimento del Guerriero (1° Liv.) — Non cumulabili con lo stesso nome</div>
                    <ul style="margin:0 0 0 18px;padding:0;line-height:1.55;">
                        <li><b>Difesa:</b> Requisito: <b>indossare un'armatura</b> (qualsiasi). Effetto: ottieni un bonus permanente di <b>+1 alla CA</b>.</li>
                        <li><b>Duellare:</b> Requisito: <b>1 arma da mischia in una mano</b> e nessun'altra arma (puoi usare uno scudo). Effetto: bonus di <b>+2 ai tiri per i danni</b> con quell'arma.</li>
                        <li><b>Combattere con Armi a Due Mani:</b> Requisito: <b>arma da mischia a due mani o versatile impugnata con due mani</b>. Effetto: quando tiri <b>1 o 2</b> su un dado dei danni dell'arma, puoi <b>ritirare quel dado</b> (devi tenere il nuovo risultato, anche se è 1 o 2).</li>
                        <li><b>Tiro con l'Arco:</b> Requisito: <b>arma a distanza</b>. Effetto: bonus di <b>+2 ai tiri per colpire</b> con armi a distanza.</li>
                        <li><b>Combattere con Due Armi:</b> Requisito: <b>due armi leggere</b> (o una per mano con talento apposito). Effetto: puoi aggiungere il tuo <b>modificatore di caratteristica</b> anche ai danni del secondo attacco effettuato con l'Azione Bonus.</li>
                        <li><b>Protezione:</b> Requisito: <b>impugnare uno scudo</b>. Effetto: in <b>1 Reazione</b>, quando una creatura che vedi attacca un bersaglio diverso da te entro <b>1,5 m</b>, imponi <b>Svantaggio</b> a quel tiro per colpire.</li>
                        <li><b>Intercettazione (Tasha):</b> Requisito: <b>impugnare uno scudo o un'arma semplice/da guerra</b>. Effetto: in <b>1 Reazione</b>, quando una creatura che vedi colpisce un bersaglio diverso da te entro <b>1,5 m</b>, riduci i danni subiti di <b>1d10 + Bonus di Competenza</b> (fino a un minimo di 0).</li>
                        <li><b>Combattimento alla Cieca (Tasha):</b> Requisito: nessuno. Effetto: ottieni <b>Vista Cieca entro 3 m</b> (vedi creature invisibili o in oscurità/nebbia entro quel raggio se non sono in copertura totale e non ti nascondi).</li>
                        <li><b>Combattimento Disarmato (Tasha):</b> Requisito: nessuno. Effetto: i tuoi colpi senz'armi infliggono <b>1d6 + Mod. Forza</b> danni contundenti (<b>1d8</b> se non impugni armi né scudo); inoltre all'inizio di ogni tuo turno puoi infliggere <b>1d4 danni contundenti</b> a 1 creatura che hai in <i>Presa</i>.</li>
                        <li><b>Combattimento con Armi da Lancio (Tasha):</b> Requisito: <b>arma con proprietà da lancio</b>. Effetto: puoi estrarre l'arma come parte dello stesso attacco e ottieni <b>+2 ai tiri per i danni</b> con attacchi a distanza fatti con armi da lancio.</li>
                        <li><b>Tecnica Superiore (Tasha):</b> Requisito: nessuno. Effetto: impari <b>1 manovra</b> del <i>Maestro di Battaglia</i> (CD = <b>8 + Bonus di Competenza + Mod. Forza o Destrezza</b>) e ottieni <b>1 dado di superiorità (d6)</b> che si ricarica con riposo breve o lungo.</li>
                    </ul>
                </div>
            </div>`
        },
        {
            id: "vantaggi",
            titolo: "Archetipi & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Maestro di Battaglia:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Superiorità in Combattimento</i> — Dadi di Superiorità (<b>d8</b>) per manovre tattiche (parata, sbilanciamento, disarmo, precisione) e competenza in un set di strumenti da artigiano.</li>
                        <li><b>Liv. 7:</b> <i>Conoscere il Nemico</i> — osservando una creatura per 1 minuto fuori combattimento puoi confrontare alcune sue capacità/punteggi rispetto ai tuoi.</li>
                        <li><b>Liv. 10:</b> <i>Superiorità Migliorata</i> — i Dadi di Superiorità salgono a <b>d10</b>.</li>
                        <li><b>Liv. 15:</b> <i>Implacabile</i> — se tiri l'iniziativa e non hai Dadi di Superiorità residui, ne recuperi 1.</li>
                        <li><b>Liv. 18:</b> <i>Superiorità Suprema</i> — i Dadi di Superiorità salgono a <b>d12</b>.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Campione:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Critico Migliorato</i> — gli attacchi con arma mettono a segno colpo critico con <b>19–20</b>.</li>
                        <li><b>Liv. 7:</b> <i>Atleta Notevole</i> — metà del bonus di competenza (arrotondato per eccesso) alle prove di Forza, Destrezza o Costituzione senza competenza; salto in lungo extra con rincorsa.</li>
                        <li><b>Liv. 10:</b> <i>Stile di Combattimento Aggiuntivo</i> — scegli un secondo Stile di Combattimento.</li>
                        <li><b>Liv. 15:</b> <i>Critico Superiore</i> — colpo critico con <b>18–20</b>.</li>
                        <li><b>Liv. 18:</b> <i>Sopravvissuto</i> — all'inizio del tuo turno recuperi <b>5 + Mod. Costituzione PF</b> se hai al massimo metà dei PF massimi e almeno 1 PF.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">3. Cavaliere Mistico:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Vincolo dell'Arma</i> — incantesimi (Abiurazione/Invocazione su Intelligenza) e legame con fino a 2 armi (impossibile disarmarti, richiamo con Azione Bonus).</li>
                        <li><b>Liv. 7:</b> <i>Magia di Guerra</i> — quando usi l'azione per lanciare un trucchetto, puoi effettuare 1 attacco con arma come Azione Bonus.</li>
                        <li><b>Liv. 10:</b> <i>Colpo Arcano</i> — un bersaglio colpito da una tua arma subisce Svantaggio al prossimo TS contro un tuo incantesimo entro la fine del turno successivo.</li>
                        <li><b>Liv. 15:</b> <i>Carica Arcana</i> — quando usi <i>Azione Impetuosa</i> puoi teletrasportarti fino a <b>9 m</b> prima o dopo l'attacco.</li>
                        <li><b>Liv. 18:</b> <i>Magia di Guerra Migliorata</i> — quando usi l'azione per lanciare un incantesimo, puoi effettuare 1 attacco con arma come Azione Bonus.</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Risorsa / Traguardo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Stile di Combattimento, Secondo Fiato</td><td style="padding:5px; border:1px solid #333;">1 attacco · 1/RB</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Azione Impetuosa (1/RB)</td><td style="padding:5px; border:1px solid #333;">1 azione extra</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Archetipo Marziale</td><td style="padding:5px; border:1px solid #333;">Sottoclasse</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">ASI #1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Attacco Extra</td><td style="padding:5px; border:1px solid #333;">2 attacchi</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">ASI #2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo</td><td style="padding:5px; border:1px solid #333;">Sottoclasse</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">ASI #3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Indomabile (1/RL)</td><td style="padding:5px; border:1px solid #333;">TS extra</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo</td><td style="padding:5px; border:1px solid #333;">Sottoclasse</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Attacco Extra (2)</td><td style="padding:5px; border:1px solid #333;">3 attacchi</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">ASI #4</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Indomabile (2/RL)</td><td style="padding:5px; border:1px solid #333;">TS extra</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">ASI #5</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo</td><td style="padding:5px; border:1px solid #333;">Sottoclasse</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">ASI #6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Azione Impetuosa (2/RB), Indomabile (3/RL)</td><td style="padding:5px; border:1px solid #333;">2 azioni extra</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo</td><td style="padding:5px; border:1px solid #333;">Sottoclasse</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">ASI #7</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Attacco Extra (3)</td><td style="padding:5px; border:1px solid #333;">4 attacchi</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Ladro": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Destrezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Capacità:</b> 8 + Bonus di Competenza + Mod. Destrezza (o Intelligenza per sottoclassi arcane).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere, armi semplici, balestre a mano, spade lunghe, spade corte, stocchi; TS in Destrezza e Intelligenza; strumenti da ladro; Gergo Ladresco.</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> <b>Attacco Furtivo</b> (dadi extra 1 volta/turno), <b>Azione Astuta</b> (Nascondersi, Disimpegnarsi, Scattare come Azione Bonus), <b>Schivata Prodigiosa</b> e <b>Elusione</b>.</p>
            </div>`
        },
        {
            id: "vantaggi",
            titolo: "Archetipi & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Furfante:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Lavoro di Mano Rapido</i> (Azione Bonus per Rapidità di Mano, scassinare serrature o disinnescare trappole con strumenti da ladro) e <i>Seconda Storia</i> (arrampicarsi senza penalità extra di movimento; salto in lungo +30 cm per Mod. Forza).</li>
                        <li><b>Liv. 9:</b> <i>Furtività Suprema</i> — Vantaggio alle prove di Destrezza (Furtività) se ti muovi a non più di metà velocità in un turno.</li>
                        <li><b>Liv. 13:</b> <i>Uso Oggetti Magici</i> — ignori tutti i requisiti di classe, razza e livello per l'uso o la sintonia con gli oggetti magici.</li>
                        <li><b>Liv. 17:</b> <i>Riflessi del Furfante</i> — puoi effettuare 2 turni durante il 1° round di ogni combattimento (il 2° alla tua Iniziativa − 10; non puoi usarli nello stesso round).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Assassino:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Assassinio</i> — Vantaggio ai tiri per colpire contro chi non ha ancora agito nel turno; qualsiasi colpo a segno contro una creatura Sorpresa è un colpo critico automatico.</li>
                        <li><b>Liv. 9:</b> <i>Infiltrazione</i> — crei identità false e coperture credibili in 7 giorni e 25 mo (con prove di Carisma/Inganno dedicate).</li>
                        <li><b>Liv. 13:</b> <i>Impostore</i> — puoi imitare in modo convincente il discorso, la scrittura e il comportamento di una persona osservata per almeno 3 ore.</li>
                        <li><b>Liv. 17:</b> <i>Colpo Letale</i> — se colpisci una creatura Sorpresa, deve superare un TS Costituzione (CD 8 + Bonus Competenza + Mod. Destrezza) o subire il doppio dei danni dell'attacco.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">3. Mistificatore Arcano:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Incantesimi</i> (lista del Mago basata su Intelligenza, focus su Illusione e Ammaliamento) e <i>Mano Magica Ladresca</i> (invisibile, controllabile con Azione Bonus per borseggiare, serrature e trappole).</li>
                        <li><b>Liv. 9:</b> <i>Imboscata Magica</i> — se sei Nascosto quando lanci un incantesimo, i bersagli hanno Svantaggio ai TS contro di esso.</li>
                        <li><b>Liv. 13:</b> <i>Inganno Versatile</i> — con Azione Bonus puoi usare <i>Mano Magica Ladresca</i> per distrarre una creatura e ottenere Vantaggio ai tiri per colpire contro di essa fino alla fine del turno.</li>
                        <li><b>Liv. 17:</b> <i>Ladro di Magia</i> — con Reazione puoi rubare la conoscenza di un incantesimo di 4° liv. o inferiore lanciato da una creatura entro 9 m (TS dell'incantatore per resistere).</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Furtivo & Risorsa</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Maestria, Attacco Furtivo, Gergo Ladresco</td><td style="padding:5px; border:1px solid #333;">1d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Azione Astuta</td><td style="padding:5px; border:1px solid #333;">1d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Archetipo Ladresco</td><td style="padding:5px; border:1px solid #333;">2d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">2d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Schivata Prodigiosa</td><td style="padding:5px; border:1px solid #333;">3d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Maestria</td><td style="padding:5px; border:1px solid #333;">3d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Elusione</td><td style="padding:5px; border:1px solid #333;">4d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo</td><td style="padding:5px; border:1px solid #333;">5d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">5d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Talento Affidabile</td><td style="padding:5px; border:1px solid #333;">6d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">6d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo</td><td style="padding:5px; border:1px solid #333;">7d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Sensi Ciechi</td><td style="padding:5px; border:1px solid #333;">7d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Mente Sfuggente</td><td style="padding:5px; border:1px solid #333;">8d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">8d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo</td><td style="padding:5px; border:1px solid #333;">9d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Elusività</td><td style="padding:5px; border:1px solid #333;">9d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">10d6</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Colpo di Fortuna</td><td style="padding:5px; border:1px solid #333;">10d6</td></tr>
                </tbody>
            </table>`
        }
    ],
        "Mago": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d6 per livello (6 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Intelligenza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD / Tiro Incantesimi:</b> CD TS = 8 + Bonus di Competenza + Mod. Intelligenza | Tiro per colpire = Bonus di Competenza + Mod. Intelligenza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Pugnali, dardi, fionde, bastoni ferrati, balestre leggere; TS in Intelligenza e Saggezza.</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> Incantatore preparato con <b>Libro degli Incantesimi</b>, <b>Recupero Arcano</b> (1/RL) e <b>Tradizioni Arcane</b> (scuole di magia).</p>
            </div>`
        },
{
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<div style="font-size:12px; color:#ccc; line-height:1.45;">
                <p style="margin:0 0 8px 0;">
                    <b style="color:#ff9900;">Trucchetti Conosciuti:</b> <b>3</b> al 1° liv. → <b>4</b> al 4° liv. → <b>5</b> al 10° liv. (restano 5 fino al 20° liv.). Puoi sostituire 1 trucchetto conosciuto ogni volta che sali di livello da Mago.
                </p>
                <table style="width:100%; border-collapse:collapse; font-size:11.5px; color:#ddd; margin:0 0 8px 0;">
                    <thead>
                        <tr style="background:#262626; color:#ff9900; text-align:left;">
                            <th style="padding:4px 6px; border:1px solid #444;">Liv. Mago</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Trucchetti Conosciuti</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Scala Danni / Dadi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">1°–3°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">4°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">5°–9°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">10°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">11°–16°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">17°–20°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">4 dadi</td></tr>
                    </tbody>
                </table>
                <p style="margin:0 0 8px 0;">
                    Caratteristica: <b>Intelligenza</b> (CD TS = 8 + Bonus di Competenza + Mod. INT; tiro per colpire = Bonus di Competenza + Mod. INT). Puoi usare un focus arcano (bacchetta, bastone, cristallo, globo o verga) per le componenti <b>M</b> prive di costo in oro né consumo.
                </p>
                <p style="margin: 0 0 8px 0; color: #ddd;">
                    <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni ed effetti scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
                </p>
                <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; line-height: 1.5; color: #ddd;">
                    <li><b>Dardo di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d10 danni da fuoco</b> (scala a 2d10/3d10/4d10) e infiamma oggetti infiammabili non indossati/trasportati.</li>
                    <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d8 danni da freddo</b> (scala a 2d8/3d8/4d8) e riduce la velocità di <b>-3 m</b> fino all'inizio del tuo prossimo turno.</li>
                    <li><b>Tocco Gelido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d8 danni necrotici</b> (scala a 2d8/3d8/4d8) e il bersaglio non può recuperare PF fino all'inizio del tuo prossimo turno.</li>
                    <li><b>Lame di Rombo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (arma da mischia del valore di almeno 1 pc) | Gittata: <b>Incantatore (raggio 1,5 m)</b> | Durata: <b>1 round</b> | Effetto: attacco con arma in mischia; infligge danno dell'arma + <b>1d8 danni da tuono</b> (scala a 2d8/3d8/4d8) se il bersaglio si muove volontariamente nel suo turno.</li>
                    <li><b>Spruzzo Acido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (1 o 2 creature entro 1,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: <b>1d6 danni da acido</b> (scala a 2d6/3d6/4d6) su TS Destrezza fallito.</li>
                    <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: mano spettrale entro 9 m; con 1 Azione sposta/manipola oggetti fino a 5 kg (10 kg se indicato dal tavolo), apre porte non bloccate o svuota fiale.</li>
                    <li><b>Luce:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, M</b> (lucciola o muschio fosforescente) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: luce intensa 6 m + luce fioca 6 m sull'oggetto toccato (TS Destrezza se tenuto da creatura ostile).</li>
                    <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>Fino a 1 ora</b> | Effetto: piccoli effetti di utilità (pulire/sporcare, scaldare/raffreddare 0,03 m³, accendere/spegnere fiamme, suoni/odori/piccole illusioni).</li>
                    <li><b>Illusione Minore:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (lana di pecora) | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: suono o immagine statica fino a un cubo di 1,5 m (prova Intelligenza [Indagare] per scoprirla).</li>
                    <li><b>Messaggio:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (corto pezzo di filo di rame) | Gittata: <b>36 m</b> | Durata: <b>1 round</b> | Effetto: sussurro a 1 creatura entro 36 m che può sentirti; può risponderti con un bisbiglio udibile solo da te.</li>
                    <li><b>Riparare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (due magneti) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripara 1 singola frattura o strappo (fino a 30 cm) in un oggetto toccato.</li>
                    <li><b>Protezione dalle Armi:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 round (fino a fine prossimo turno)</b> | Effetto: Resistenza a contundenti, perforanti e taglienti da attacchi con armi.</li>
                    <li><b>Raggio di Fuoco / Raggio Rovente (Trucchetto di Utilità) — Frastornare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Intelligenza fallito = <b>1d6 danni psichici</b> (scala a 2d6/3d6/4d6) e sottrae <b>1d4</b> al prossimo tiro per colpire del bersaglio.</li>
                    <li><b>Saetta di Fuoco / Folgore (Lama Cantante):</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (arma da mischia del valore di almeno 1 pc) | Gittata: <b>Incantatore (raggio 1,5 m)</b> | Durata: <b>1 round</b> | Effetto: attacco in mischia con arma; il bersaglio riceve <b>1d8 danni da fulmine</b> (scala a 2d8/3d8/4d8) se si muove o resta adiacente secondo la variante del tavolo.</li>
                </ul>
            </div>`
        },


        {
            id: "incantesimi",
            titolo: "Incantesimi (1°–9° Liv.)",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Preparazione:</b> Mod. Intelligenza + livello del Mago (min. 1), scelti dal Libro degli Incantesimi dopo un Riposo Lungo.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Rituali:</b> Puoi lanciare come Rituale (+10 min, 0 slot) qualsiasi incantesimo con tag Rituale presente nel tuo libro, anche se non preparato.</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ff7675;">Recupero Arcano:</b> A Riposo Breve recuperi slot incantesimo per una somma di livelli fino a metà livello del Mago (arrotondato per eccesso, max 5° liv.; 1/RL). Puoi usare un focus arcano (bacchetta, bastone, cristallo, globo o verga) per le componenti <b>M</b> prive di costo in oro né consumo.</p>
                <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12px; line-height: 1.45;">
                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Scudo Magico [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 round</b> | Effetto: quando vieni colpito da un attacco o bersagliato da Dardo Incantato, <b>+5 alla CA</b> fino all'inizio del tuo prossimo turno (incluso contro l'attacco scatenante) e immunità ai danni di Dardo Incantato.</li>
                            <li><b>Dardo Incantato:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: 3 dardi di energia magica (colpiscono automaticamente senza tiro per colpire): ciascuno infligge <b>1d4 + 1 danni da forza</b>.</li>
                            <li><b>Armatura Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (pezzo di cuoio conciato) | Gittata: <b>Contatto</b> | Durata: <b>8 ore</b> | Effetto: creatura non corazzata ottiene CA base <b>13 + Mod. Destrezza</b> (termina se indossa un'armatura).</li>
                            <li><b>Onda d'Urto:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore (cono 4,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>2d8 danni sonori</b> + spinta di <b>3 m</b> (metà danni e nessuna spinta se supera il TS).</li>
                            <li><b>Mani Brucianti:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore (cono 4,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>3d6 danni da fuoco</b> (metà danni se supera il TS).</li>
                            <li><b>Unto:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (cotenna di maiale o burro) | Gittata: <b>18 m (Area 3 m x 3 m)</b> | Durata: <b>1 minuto</b> | Effetto: terreno difficile; chi entra o termina il turno fa TS Destrezza o cade <b>A Terra</b>.</li>
                            <li><b>Foschia Nebbiosa:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m (sfera raggio 6 m)</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: area <b>pesantemente oscurata</b>.</li>
                            <li><b>Caduta Morbida [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, M</b> (piccola piuma o lanugine) | Gittata: <b>18 m</b> | Durata: <b>1 minuto (o fino all'atterraggio)</b> | Effetto: fino a 5 creature che cadono scendono a 18 m/round e <b>non subiscono danni da caduta</b>.</li>
                            <li><b>Raggio di Indebolimento:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: attacco a distanza con incantesimo; su colpo il bersaglio infligge <b>metà danni</b> con attacchi basati su Forza (ripete TS Costituzione a fine turno per terminare).</li>
                            <li><b>Risata Incontenibile:</b> Tempo: <b>1 Azione</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (piccole crostate e una piuma agitata) | Gittata: <b>9 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = cade <b>A Terra</b> ed è <b>Incapacitato</b> (ripete TS a fine turno e quando subisce danni).</li>
                            <li><b>Identificare [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (perla da 100 mo e piuma di gufo) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: rivela proprietà magiche, incantesimi attivi/sintonia e cariche residue.</li>
                            <li><b>Allarme [Rituale]:</b> Tempo: <b>1 minuto / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (campanello minuscolo e filo d'argento) | Gittata: <b>9 m (perimetro 6 m)</b> | Durata: <b>8 ore (fino a 24h con rituale)</b> | Effetto: allarme mentale o udibile se una creatura Piccola o più grande entra senza parola d'ordine.</li>
                            <li><b>Comprendere Linguaggi [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (fuliggine e sale) | Gittata: <b>Incantatore</b> | Durata: <b>1 ora</b> | Effetto: comprendi qualsiasi lingua parlata e leggi qualsiasi scrittura comprensibile.</li>
                            <li><b>Disco Fluttuante [Rituale]:</b> Tempo: <b>1 Azione / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (goccia di mercurio) | Gittata: <b>9 m (entro 6 m)</b> | Durata: <b>1 ora</b> | Effetto: disco di forza (diametro 0,9 m, spessore 2,5 cm) che ti segue e trasporta fino a <b>250 kg</b>.</li>
                            <li><b>Trova Famiglio [Rituale] (Aggiunto):</b> Tempo: <b>1 ora / +10 min Rituale</b> | Slot: <b>1° liv.</b> | Componenti: <b>V, S, M</b> (braciere con carbone, incenso e erbe da 10 mo, consumati) | Gittata: <b>3 m</b> | Durata: <b>Istantanea</b> | Effetto: evoca uno spirito famiglio (bestia/celestiale/fatato/immondo) legato telepaticamente.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Passo Velato [Azione Bonus]:</b> Tempo: <b>Azione Bonus</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore</b> | Durata: <b>Istantanea</b> | Effetto: teletrasporto fino a <b>9 m</b> in uno spazio libero visibile.</li>
                            <li><b>Sfera Infuocata:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (pezzetto di sego, pizzico di zolfo e spolverata di ferro) | Gittata: <b>18 m (sfera 1,5 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: chi termina il turno entro 1,5 m fa TS Destrezza (<b>2d6 danni da fuoco</b>, metà se riesce); con Azione Bonus sposti la sfera fino a 9 m e colpisci chi vi è adiacente.</li>
                            <li><b>Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (ciglio avvolto in gomma arabica) | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: bersaglio <b>Invisibile</b>; termina prima se attacca o lancia un incantesimo.</li>
                            <li><b>Immagine Speculare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 minuto</b> | Effetto: 3 duplicati illusori; quando vieni attaccato, tiri un dado per vedere se il colpo colpisce un duplicato (distruggendolo e annullando il danno).</li>
                            <li><b>Oscurità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, M</b> (pelo di pipistrello e goccia di catrame o pezzo di carbone) | Gittata: <b>18 m (sfera raggio 4,5 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: area <b>pesantemente oscurata</b> (la Scurovisione normale non vede attraverso).</li>
                            <li><b>Sfocatura:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: chiunque tiri per colpire contro di te ha <b>Svantaggio</b> (non se non puoi vedere l'attaccante o sei Incapacitato).</li>
                            <li><b>Raggio Rovente:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: 3 raggi di fuoco (attacco a distanza con incantesimo ciascuno); ciascun colpo infligge <b>2d6 danni da fuoco</b>.</li>
                            <li><b>Suggestione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, M</b> (lingua di serpente o favo/olio) | Gittata: <b>9 m</b> | Durata: <b>8 ore (Concentrazione)</b> | Effetto: su TS Saggezza fallito esegue 1-2 frasi ragionevoli e non palesemente autolesioniste.</li>
                            <li><b>Blocca Persona:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (piccolo pezzo di ferro dritto) | Gittata: <b>18 m (Umanoide)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = <b>Paralizzato</b> (ripete TS a fine turno).</li>
                            <li><b>Frantumare:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (scheggia di mica) | Gittata: <b>18 m (sfera raggio 3 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>3d8 danni sonori</b> (metà se riesce); oggetti non magici non indossati/trasportati subiscono danno pieno.</li>
                            <li><b>Levitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (anello d'oro piccolo o coppa d'oro) | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: su TS Costituzione fallito (se ostile), sale/fluttua fino a <b>6 m</b> (spostamento verticale con un'azione).</li>
                            <li><b>Vedere Invisibilità:</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (spolverata di talco e argento) | Gittata: <b>Incantatore</b> | Durata: <b>1 ora</b> | Effetto: vedi creature/oggetti <b>Invisibili</b> e guardi nel Piano Etereo.</li>
                            <li><b>Ragnatela (Aggiunto):</b> Tempo: <b>1 Azione</b> | Slot: <b>2° liv.</b> | Componenti: <b>V, S, M</b> (ragnatela minuscola) | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: cubo di 6 m di ragnatele; TS Destrezza fallito = <b>Trattenuto</b>.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Palla di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (pallina di guano di pipistrello e zolfo) | Gittata: <b>45 m (sfera raggio 6 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>8d6 danni da fuoco</b> (metà se riesce).</li>
                            <li><b>Fulmine:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (pelo e bastoncino di ambra, cristallo o vetro) | Gittata: <b>Incantatore (linea 30 m x 1,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>8d6 danni da fulmine</b> (metà se riesce).</li>
                            <li><b>Controincantesimo [Reazione]:</b> Tempo: <b>Reazione</b> | Slot: <b>3° liv.</b> | Componenti: <b>S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: incantesimo bersaglio di 3° liv. o inferiore fallisce senza effetto; se di 4° liv. o superiore, prova di <b>Intelligenza (CD 10 + livello incantesimo)</b>.</li>
                            <li><b>Dissolvi Magie:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: termina incantesimi di 3° liv. o inferiore; per 4° liv. o superiore, prova di <b>Intelligenza (CD 10 + livello incantesimo)</b> per ciascuno.</li>
                            <li><b>Velocità:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (scheggia di radice di liquirizia) | Gittata: <b>9 m (alleato consenziente)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: velocità raddoppiata, <b>+2 CA</b>, Vantaggio ai TS Destrezza e 1 azione extra per turno (Attacco 1 colpo arma, Scatto, Disimpegna, Nascondi o Usa un Oggetto); al termine il bersaglio è <b>Incapacitato</b> e non può muoversi fino a fine prossimo turno.</li>
                            <li><b>Lentezza:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (goccia di melassa) | Gittata: <b>36 m (cubo 12 m, fino a 6 creature)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = velocità dimezzata, <b>-2 CA e TS Destrezza</b>, niente Reazioni, solo azione o azione bonus (non entrambi) e 1 solo attacco per turno (ripete TS a fine turno).</li>
                            <li><b>Volare:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (penna d'ala di uccello) | Gittata: <b>Contatto</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: velocità di volo <b>18 m</b>.</li>
                            <li><b>Forma Gassosa:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (manciata di garza e fumo) | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: nube nebbiosa con volo 3 m, Resistenza a danni fisici non magici, Vantaggio ai TS FOR/DES/COS e passaggio in spazi stretti senza comprimersi (niente attacchi/incantesimi).</li>
                            <li><b>Muro di Vento:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (ventaglio minuscolo e piuma esotica) | Gittata: <b>36 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: barriera 15 m x 4,5 m x 0,3 m che blocca/devia attacchi a distanza e spinge/rallenta secondo l'effetto.</li>
                            <li><b>Immagine Maggiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (lana di pecora) | Gittata: <b>36 m (cubo di 6 m)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: illusione visiva, sonora, olfattiva e termica realistica (spostabile con un'azione; TS/prova Intelligenza [Indagare] per scoprirla).</li>
                            <li><b>Piccolo Capanno di Leomund [Rituale] (Aggiunto):</b> Tempo: <b>1 minuto / +10 min Rituale</b> | Slot: <b>3° liv.</b> | Componenti: <b>V, S, M</b> (emisfero di cristallo o vetro) | Gittata: <b>Incantatore (raggio 3 m)</b> | Durata: <b>8 ore</b> | Effetto: cupola protettiva che blocca attacchi e incantesimi dall'esterno.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Metamorfosi:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (bruco) | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: trasforma 1 creatura in una Bestia con GS ≤ suo livello (o GS bersaglio; TS Saggezza se ostile); ottiene PF della Bestia e torna ai PF normali a 0 PF o fine incantesimo.</li>
                            <li><b>Porta Dimensionale:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Fino a 150 m</b> | Durata: <b>Istantanea</b> | Effetto: ti teletrasporti in una destinazione visibile/descritta portando 1 creatura consenziente entro 1,5 m.</li>
                            <li><b>Muro di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (pezzetto di carbone di legna) | Gittata: <b>36 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: barriera 18 m x 6 m x 0,3 m o anello raggio 6 m; chi entra o termina il turno fa TS Destrezza (<b>5d8 danni da fuoco</b>, metà se riesce).</li>
                            <li><b>Sfera Invisibile di Otiluke:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (emisfero di cristallo o vetro) | Gittata: <b>9 m (sfera raggio 3 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: su TS Destrezza fallito il bersaglio è intrappolato dentro la sfera indistruttibile.</li>
                            <li><b>Tempesta di Ghiaccio:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (pizzico di polvere e goccia d'acqua) | Gittata: <b>90 m (cilindro raggio 6 m, alto 12 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>2d8 danni contundenti + 4d6 danni da freddo</b> (metà se riesce) e area terreno difficile fino a fine prossimo turno.</li>
                            <li><b>Pelle di Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 100 mo, consumata) | Gittata: <b>Contatto</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: Resistenza a danni contundenti, perforanti e taglienti non magici.</li>
                            <li><b>Invisibilità Superiore:</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: bersaglio <b>Invisibile</b> e <b>non si interrompe</b> se attacca o lancia incantesimi.</li>
                            <li><b>Terreno Allucinatorio:</b> Tempo: <b>10 minuti</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (frutto, rametto e pezzo di corteccia) | Gittata: <b>90 m (area 45 m x 45 m)</b> | Durata: <b>24 ore</b> | Effetto: altera aspetto visivo e tattile di terreno naturale.</li>
                            <li><b>Tentacoli Neri di Evard (Aggiunto):</b> Tempo: <b>1 Azione</b> | Slot: <b>4° liv.</b> | Componenti: <b>V, S, M</b> (pezzo di tentacolo di piovra o calamaro) | Gittata: <b>27 m (quadrato 6 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: terreno difficile; TS Destrezza fallito = <b>3d6 danni contundenti</b> e <b>Trattenuto</b>.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Muro di Forza:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (pizzico di polvere di diamante) | Gittata: <b>36 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: barriera invisibile e indistruttibile (10 pannelli da 3 m x 3 m o cupola/parete; rimossa solo da Disintegrazione o Campo Anti-Magia).</li>
                            <li><b>Cono di Freddo:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (piccolo cono di vetro o cristallo) | Gittata: <b>Incantatore (cono 18 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>8d8 danni da freddo</b> (metà se riesce); uccisi diventano statue di ghiaccio.</li>
                            <li><b>Telecinesi:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: muovi 1 creatura/oggetto fino a 500 kg; con 1 Azione sposti fino a 9 m (creatura fa TS/prova Forza contro la tua CD).</li>
                            <li><b>Dominare Persone:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (Umanoide)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Saggezza fallito = <b>Affascinato</b> e segue comandi mentali (ripete TS quando subisce danni).</li>
                            <li><b>Modellare Pietra:</b> Tempo: <b>1 Azione</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (argilla morbida) | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: modifica una sezione di pietra fino a 1,5 m cubi (aperture, scale, rampe o blocchi mantenendo l'integrità strutturale).</li>
                            <li><b>Creazione:</b> Tempo: <b>1 minuto</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (piccola replica del materiale da creare) | Gittata: <b>9 m</b> | Durata: <b>Speciale (1 min–24 ore)</b> | Effetto: crea 1 oggetto inanimato vegetale, minerale o metallico non magico (1,5 m cubi; 1 min adamantio, 1h metallo prezioso, 24h pietra/legno/vetro).</li>
                            <li><b>Scrutare (Aggiunto):</b> Tempo: <b>10 minuti</b> | Slot: <b>5° liv.</b> | Componenti: <b>V, S, M</b> (focus da 1.000 mo, es. specchio o sfera di cristallo) | Gittata: <b>Illimitata (stesso piano)</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: osserva a distanza un bersaglio o luogo.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Disintegrazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (calamita e pizzico di polvere) | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>10d6 + 40 danni da forza</b> (0 danni se supera il TS); se riduce a 0 PF, il bersaglio (e l'equipaggiamento non magico) è <b>polverizzato in cenere</b>.</li>
                            <li><b>Catena di Fulmini:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (manciata di peli, bastoncino d'ambra e 3 aghi d'argento) | Gittata: <b>45 m</b> | Durata: <b>Istantanea</b> | Effetto: 1 bersaglio fa TS Destrezza (<b>10d8 danni da fulmine</b>, metà se riesce) e si dirama fino ad altre 3 creature entro 9 m (TS Destrezza per <b>10d8 danni da fulmine</b> ciascuna, metà se riesce).</li>
                            <li><b>Sfera Congelante:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (piccola sfera di cristallo) | Gittata: <b>90 m (raggio 18 m o 6 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>10d6 danni da freddo</b> (metà se riesce) e congela l'acqua nell'area.</li>
                            <li><b>Sguardo Pietrificante:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: TS Costituzione; fallimento = <b>Intralciato</b> (3 TS falliti = <b>Pietrificato</b>; 3 TS riusciti = termina; richiede 1 Azione a turno per mantenere).</li>
                            <li><b>Muro di Ghiaccio:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (piccolo pezzo di quarzo) | Gittata: <b>36 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: muro 30 m x 3 m x 0,3 m, blocca visuale, 30 PF per sezione da 3 m (vulnerabile al fuoco); chi passa fa TS Destrezza (<b>10d6 danni da freddo</b>, metà se riesce).</li>
                            <li><b>Suggestione di Massa:</b> Tempo: <b>1 Azione</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, M</b> (lingua di serpente o favo/olio) | Gittata: <b>18 m (fino a 12 creature)</b> | Durata: <b>24 ore</b> | Effetto: TS Saggezza fallito = segue un comando/suggestione comune non palesemente autolesionistico.</li>
                            <li><b>Contingenza (Aggiunto):</b> Tempo: <b>10 minuti</b> | Slot: <b>6° liv.</b> | Componenti: <b>V, S, M</b> (statuetta di avorio da 1.500 mo) | Gittata: <b>Incantatore</b> | Durata: <b>10 giorni</b> | Effetto: predispone un incantesimo fino al 5° liv. che si attiva automaticamente al verificarsi di una condizione.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Palla di Fuoco Ritardata:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (pallina di guano di pipistrello e zolfo) | Gittata: <b>45 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: <b>12d6 danni da fuoco</b> (TS Destrezza dimezza) e <b>+1d6 danni</b> alla fine di ogni turno di Concentrazione (fino a +10d6 extra / 22d6 totali, o come da regola del tavolo).</li>
                            <li><b>Teletrasporto:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V</b> | Gittata: <b>3 m</b> | Durata: <b>Istantanea</b> | Effetto: teletrasporta te e fino a 8 creature consenzienti verso una destinazione conosciuta.</li>
                            <li><b>Inversione di Gravità:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (magnetite e limatura di ferro) | Gittata: <b>30 m (cilindro raggio 15 m, alto 30 m)</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: gravità verso l'alto; creature senza appoggio cadono verso l'alto e subiscono danno da caduta in cima (poi ricadono alla fine).</li>
                            <li><b>Spada Arcana:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (spadina d'argento da 250 mo) | Gittata: <b>18 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: con Azione Bonus attacco con incantesimo in mischia per <b>3d10 danni da forza</b> e spostamento fino a 6 m.</li>
                            <li><b>Gabbia di Forza:</b> Tempo: <b>1 Azione</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (polvere di diamante da 1.500 mo, consumata) | Gittata: <b>30 m</b> | Durata: <b>1 ora</b> | Effetto: cubo indistruttibile (3 m o 6 m di lato) che intrappola creature senza TS (sbarre o pareti solide).</li>
                            <li><b>Simulacro (Aggiunto):</b> Tempo: <b>12 ore</b> | Slot: <b>7° liv.</b> | Componenti: <b>V, S, M</b> (neve o ghiaccio, capelli/unghie e rubino in polvere da 1.500 mo, consumato) | Gittata: <b>Contatto</b> | Durata: <b>Finché non dissolto</b> | Effetto: crea un duplicato di neve/ghiaccio di una bestia o umanoide con metà PF e senza recupero slot.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Campo Anti-Magia:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (polvere di ferro o limatura) | Gittata: <b>Incantatore (sfera raggio 3 m)</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: nessun incantesimo lanciabile all'interno, effetti e oggetti magici soppressi (salvo esclusioni), creature evocate non possono entrarvi/esistervi.</li>
                            <li><b>Labirinto:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>10 minuti (Concentrazione)</b> | Effetto: spedisce il bersaglio in un labirinto extradimensionale <b>senza TS</b>; fuga con 1 Azione e prova <b>Intelligenza CD 20</b> (o scadenza durata).</li>
                            <li><b>Dominare Mostri:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>1 ora (Concentrazione)</b> | Effetto: come Dominare Persone ma su <b>qualsiasi tipo di creatura</b> (ripete TS Saggezza quando subisce danni).</li>
                            <li><b>Esplosione Solare:</b> Tempo: <b>1 Azione</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (pezzo di pietra solare) | Gittata: <b>45 m (raggio 18 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Costituzione fallito = <b>12d6 danni radianti</b> + <b>Accecato per 1 minuto</b> (metà danni e niente Cecità se riesce).</li>
                            <li><b>Clonazione (Aggiunto):</b> Tempo: <b>1 ora</b> | Slot: <b>8° liv.</b> | Componenti: <b>V, S, M</b> (diamante da 1.000 mo e contenitore da 2.000 mo, consumati) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: prepara un corpo di riserva in grado di ospitare la tua anima alla morte.</li>
                        </ul>
                    </div>

                    <div style="background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                        <b style="color: #66ccff; font-size: 13px;">9° Livello (Consuma 1 slot di 9° livello)</b>
                        <ul style="margin: 6px 0 0 18px; padding: 0;">
                            <li><b>Desiderio:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore</b> | Durata: <b>Istantanea</b> | Effetto: 1) duplica qualsiasi incantesimo di 8° liv. o inferiore senza componenti; 2) effetto equivalente (cure complete, resistenza permanente a 1 danno, oggetti/ricchezze nei limiti); 3) effetto più ampio a discrezione del DM (con rischio di perdere Desiderio e contraccolpo).</li>
                            <li><b>Sciame Meteorico:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S</b> | Gittata: <b>1,6 km (4 meteore, esplosione raggio 12 m ciascuna)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>20d6 danni da fuoco + 20d6 danni contundenti</b> (40d6 totali per meteora; metà danni se riesce).</li>
                            <li><b>Arresto Temporale:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V</b> | Gittata: <b>Incantatore</b> | Durata: <b>Istantanea</b> | Effetto: <b>1d4 + 1 turni consecutivi</b> con tempo fermo per le altre creature (termina subito se agisci in modo che influenzi direttamente un'altra creatura o ti allontani oltre 300 m).</li>
                            <li><b>Metamorfosi Suprema:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V, S, M</b> (goccia di mercurio, gomma arabica e fumo) | Gittata: <b>9 m</b> | Durata: <b>Fino a 1 ora (Concentrazione)</b> | Effetto: trasforma 1 creatura o oggetto non magico in un'altra creatura o oggetto (TS Saggezza se ostile).</li>
                            <li><b>Parola del Potere: Uccidere:</b> Tempo: <b>1 Azione</b> | Slot: <b>9° liv.</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: 1 creatura visibile con <b>100 PF o meno</b> muore all'istante senza TS; con <b>101 PF o più</b> non subisce alcun effetto.</li>
                        </ul>
                    </div>
                </div>
            </div>`
        },


        {
            id: "vantaggi",
            titolo: "Tradizioni Arcane & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Scuola di Invocazione (Danno ad Area):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Sculpt Spells</i> — proteggi un numero di creature pari a <b>1 + livello incantesimo</b> dalle tue aree di Invocazione (TS superato automatico e 0 danni).</li>
                        <li><b>Liv. 6:</b> <i>Trucchetto Potente</i> — i bersagli che superano il TS contro un tuo trucchetto subiscono comunque metà danni.</li>
                        <li><b>Liv. 10:</b> <i>Invocazione Potenziata</i> — aggiungi il <b>Mod. Intelligenza</b> ai danni di un tiro di un incantesimo di Invocazione.</li>
                        <li><b>Liv. 14:</b> <i>Dardi Sovraccarichi</i> — massimizzi i danni di un incantesimo di Invocazione (1°–5° liv.), con eventuale danno necrotico al tuo PG se ripetuto nello stesso Riposo Lungo.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Scuola di Abiurazione (Difesa &amp; Controllo):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Riserva Arcana</i> — scudo di PF temporanei/assorbi-danni (<b>2 × liv. Mago + Mod. INT</b>) ricaricato lanciando incantesimi di Abiurazione.</li>
                        <li><b>Liv. 6:</b> <i>Abiurazione Proiettata</i> — con Reazione puoi far assorbire alla tua Riserva Arcana i danni subiti da una creatura entro 9 m.</li>
                        <li><b>Liv. 10:</b> <i>Abiurazione Migliorata</i> — aggiungi il Bonus di Competenza alle prove di caratteristica di <i>Dissolvi Magie</i> e <i>Controincantesimo</i>.</li>
                        <li><b>Liv. 14:</b> <i>Resistenza agli Incantesimi</i> — Vantaggio ai TS contro gli incantesimi e Resistenza ai danni da incantesimi.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">3. Scuola di Divinazione (Controllo &amp; Predizione):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Portento</i> — tiri 2 d20 a Riposo Lungo (3 al Liv. 14) per sostituire qualsiasi tiro per colpire, prova o TS visibile.</li>
                        <li><b>Liv. 6:</b> <i>Divinazione Esperta</i> — lanciando incantesimi di Divinazione di 2° liv. o superiore recuperi 1 slot incantesimo inferiore (fino al 5° liv.).</li>
                        <li><b>Liv. 10:</b> <i>Terzo Occhio</i> — Azione Bonus per attivare un senso potenziato (Visione Scura, Visione del Vero, Lettura Eterea o Comprensione).</li>
                        <li><b>Liv. 14:</b> <i>Portento Maggiore</i> — ottieni un 3° dado Portento a Riposo Lungo.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#55efc4;">4. Scuola di Illusione (Inganno &amp; Utilità):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Illusione Migliorata</i> — impari <i>Illusione Minore</i> (o un altro trucchetto) con durata estesa e dettagli più convincenti.</li>
                        <li><b>Liv. 6:</b> <i>Malleabilità delle Illusioni</i> — con Azione puoi modificare l'aspetto o il comportamento di un'illusione attiva.</li>
                        <li><b>Liv. 10:</b> <i>Sé Illusorio</i> — con Reazione crei un duplicato illusorio che fa mancare automaticamente 1 attacco (1/RB).</li>
                        <li><b>Liv. 14:</b> <i>Realtà Illusoria</i> — rendi reale un componente non dannoso di un'illusione attiva per 1 minuto.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">5. Scuola di Trasmutazione (Materia &amp; Buff):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Trasmutazione Minore</i> — converti temporaneamente legno/pietra/ferro/rame/argento in un altro materiale non prezioso.</li>
                        <li><b>Liv. 6:</b> <i>Pietra del Trasmutatore</i> — crei una pietra con benefici dedicati (velocità, TS Costituzione, Scurovisione o Resistenza elementale).</li>
                        <li><b>Liv. 10:</b> <i>Mutare Forma</i> — puoi lanciare <i>Polimorfismo</i> (4° liv.) senza slot 1 volta per Riposo Lungo.</li>
                        <li><b>Liv. 14:</b> <i>Maestro Trasmutatore</i> — puoi spendere la Pietra per ripristinare slot, rimuovere maledizioni/malattie o far rivivere un bersaglio.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#fd79a8;">6. Scuola di Necromanzia (Sostentamento &amp; Non Morti):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Mietitura Macabra</i> — recuperi PF uccidendo creature con incantesimi di 1° liv. o superiore.</li>
                        <li><b>Liv. 6:</b> <i>Servitori Non Morti</i> — aggiungi bonus ai PF massimi e ai danni di <i>Animare Morti</i>.</li>
                        <li><b>Liv. 10:</b> <i>Rabbia Necrotica</i> — Resistenza ai danni necrotici e niente riduzioni ai PF massimi.</li>
                        <li><b>Liv. 14:</b> <i>Comandare Non Morti</i> — assumi il controllo di una creatura non morta (TS Carisma).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ffeaa7;">7. Scuola di Ammaliamento (Controllo Mentale):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 2:</b> <i>Sguardo Ipnotico</i> — Affascina e blocca una creatura entro 1,5 m finché mantieni l'azione.</li>
                        <li><b>Liv. 6:</b> <i>Ammaliamento Istintivo</i> — con Reazione ridirigi l'attacco di chi ti bersaglia verso un'altra creatura vicina.</li>
                        <li><b>Liv. 10:</b> <i>Ammaliamento Diviso</i> — bersagli un 2° nemico con incantesimi di Ammaliamento a bersaglio singolo.</li>
                        <li><b>Liv. 14:</b> <i>Memorie Alterate</i> — puoi modificare i ricordi di una creatura Affascinata al termine dell'incantesimo.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#74b9ff;">8. Progressione Finale del Mago (Base):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 18:</b> <i>Padronanza degli Incantesimi</i> — scegli 1 incantesimo di 1° liv. e 1 di 2° liv. da lanciare a volontà senza slot.</li>
                        <li><b>Liv. 20:</b> <i>Firma Magica</i> — scegli 2 incantesimi di 3° liv. sempre preparati, ciascuno lanciabile 1 volta senza slot (recupero a Riposo Breve).</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Slot Incantesimo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Incantesimi, Recupero Arcano</td><td style="padding:5px; border:1px solid #333;">2 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Tradizione Arcana</td><td style="padding:5px; border:1px solid #333;">3 (1°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 2 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 2 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Tradizione Arcana</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 1 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 2 (4°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 1 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Tradizione Arcana</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Tradizione Arcana</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 2 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Padronanza degli Incantesimi</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 1 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 1 (7°), 1 (8°), 1 (9°)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Firma Magica</td><td style="padding:5px; border:1px solid #333;">4 (1°), 3 (2°), 3 (3°), 3 (4°), 3 (5°), 2 (6°), 2 (7°), 1 (8°), 1 (9°)</td></tr>
                </tbody>
            </table>`
        }
    ],

    "Monaco": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Destrezza e Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Ki:</b> 8 + Bonus di Competenza + Mod. Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armi semplici, spade corte; TS in Forza e Destrezza; Difesa Senza Armatura (CA = 10 + Des + Sag).</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> <b>Arti Marziali</b> (dadi scalabili e Destrezza per colpire/danni), <b>Punti Ki</b> (Raffiche di Colpi, Difesa Paziente, Passo del Vento, Colpo Stordente), <b>Deviare Proiettili</b> e <b>Corpo Vuoto</b>.</p>
            </div>`
        },
        {
            id: "vantaggi",
            titolo: "Tradizioni & Vantaggi",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Mano Aperta:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Tecnica della Mano Aperta</i> — quando colpisci con un attacco senz'armi di Raffica di Colpi puoi imporre TS Destrezza (butta Prono), TS Forza (spinta di <b>4,5 m</b>) o impedire reazioni fino alla fine del turno.</li>
                        <li><b>Liv. 6:</b> <i>Integrità del Corpo</i> — con Azione ti curi di <b>3 × livello del Monaco</b> PF (1 volta per Riposo Lungo).</li>
                        <li><b>Liv. 11:</b> <i>Tranquillità</i> — al termine di un Riposo Lungo ottieni l'effetto di <i>Santuario</i> (CD basata su Saggezza) finché non scade o viene interrotto.</li>
                        <li><b>Liv. 17:</b> <i>Palmo Vibrante</i> — spendendo <b>3 punti Ki</b> imposti vibrazioni letali a un bersaglio colpito senz'armi; con Azione (TS Costituzione) infligge <b>10d10 danni necrotici</b> (metà se riesce) o scende a 0 PF se già ridotto.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Ombra:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Arti dell'Ombra</i> — spendendo <b>2 punti Ki</b> lanci <i>Oscurità</i>, <i>Passare Senza Tracce</i>, <i>Scurovisione</i> o <i>Silenzio</i>; impari <i>Illusione Minore</i>.</li>
                        <li><b>Liv. 6:</b> <i>Passo nell'Ombra</i> — con Azione Bonus ti teletrasporti fino a <b>18 m</b> tra aree in luce fioca o buio, ottenendo Vantaggio al primo attacco in mischia del turno.</li>
                        <li><b>Liv. 11:</b> <i>Mantello delle Ombre</i> — con Azione in luce fioca/buio ti rendi Invisibile (spendendo <b>3 punti Ki</b>) finché non attacchi, non lanci incantesimi o non entri in luce intensa.</li>
                        <li><b>Liv. 17:</b> <i>Assassino d'Ombra</i> — con Reazione, quando una creatura entro 1,5 m viene colpita da un tuo alleato o manca un attacco, puoi teletrasportarti e fare 1 attacco in mischia con Vantaggio (<b>3 punti Ki</b>).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">3. Misericordia:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Mano della Guarigione</i> (spendendo 1 Ki curi <b>Arti Marziali + Mod. Saggezza PF</b> e rimuovi 1 condizione) e <i>Mano del Danno</i> (1 Ki per <b>Arti Marziali + Mod. Saggezza danni necrotici</b> extra 1/turno).</li>
                        <li><b>Liv. 6:</b> <i>Guarigione del Medico</i> — potenziamento di <i>Mano della Guarigione</i> (puoi rimuovere malattie e condizioni extra come Paralizzato/Stordito/Accecato/Sordo) e di <i>Mano del Danno</i> (applica <b>Avvelenato</b> fino alla fine del turno successivo senza TS).</li>
                        <li><b>Liv. 11:</b> <i>Rianimazione</i> — spendendo <b>5 punti Ki</b> con Azione riporti in vita una creatura morta da non più di 24 ore (come <i>Rianimare Morti</i> senza componenti materiali).</li>
                        <li><b>Liv. 17:</b> <i>Mano dell'Ultimo Respiro</i> — massimizzi cure e danni necrotici di <i>Mano della Guarigione</i> / <i>Mano del Danno</i> e puoi usarli su più bersagli con usi dedicati per Riposo Lungo.</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Ki & Traguardi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Difesa Senza Armatura, Arti Marziali (1d4)</td><td style="padding:5px; border:1px solid #333;">— · +0 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Ki, Movimento Senza Armatura</td><td style="padding:5px; border:1px solid #333;">2 Ki · +3 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Tradizione Monastica, Deviare Proiettili</td><td style="padding:5px; border:1px solid #333;">3 Ki · +3 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">ASI / Talento, Caduta Lenta</td><td style="padding:5px; border:1px solid #333;">4 Ki · +3 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Attacco Extra, Colpo Stordente (1d6)</td><td style="padding:5px; border:1px solid #333;">5 Ki · +4,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Colpi Ki, Privilegio Tradizione</td><td style="padding:5px; border:1px solid #333;">6 Ki · +4,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Elusione, Tranquillità della Mente</td><td style="padding:5px; border:1px solid #333;">7 Ki · +4,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">8 Ki · +4,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Movimento su Superfici</td><td style="padding:5px; border:1px solid #333;">9 Ki · +6 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Purezza del Corpo</td><td style="padding:5px; border:1px solid #333;">10 Ki · +6 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Tradizione (1d8)</td><td style="padding:5px; border:1px solid #333;">11 Ki · +6 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">12 Ki · +6 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Lingua del Sole e della Luna</td><td style="padding:5px; border:1px solid #333;">13 Ki · +7,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Anima Diamante</td><td style="padding:5px; border:1px solid #333;">14 Ki · +7,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Corpo Senza Tempo</td><td style="padding:5px; border:1px solid #333;">15 Ki · +7,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">16 Ki · +7,5 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Privilegio Tradizione (1d10)</td><td style="padding:5px; border:1px solid #333;">17 Ki · +9 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Corpo Vuoto</td><td style="padding:5px; border:1px solid #333;">18 Ki · +9 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">19 Ki · +9 m</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Perfetto Sé (ripristina Ki a iniziativa)</td><td style="padding:5px; border:1px solid #333;">20 Ki · +9 m</td></tr>
                </tbody>
            </table>`
        }
    ],

    "Oracolo": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello (8 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Principale:</b> Saggezza o Carisma (scelta alla creazione).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Tecniche Divine:</b> 8 + Bonus di Competenza + Mod. Saggezza o Carisma (salvo diversa indicazione).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Competenze:</b> Armature leggere e medie; tutte le armi semplici e da guerra; TS in Costituzione + 1 caratteristica a scelta; 3 abilità tra Arcano, Intuizione, Intimidire, Indagare, Percezione, Persuasione, Religione e Sopravvivenza; Lingue: Comune e Dragonico.</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccanica Chiave:</b> Nessun incantesimo tradizionale. Stipuli patti nella <b>Singolarità</b> ottenendo gli Stemmi delle divinità (negli appunti), attivi <b>Eredità Divina</b> (1 Azione, PF Temporanei + Tecnica Base + 1 attacco arma con Azione Bonus) e spingi il corpo con <b>Oltre Limite</b> (Azione Bonus, 1d6 danni non riducibili ai PF attuali a inizio turno, salvaguardia a 1 PF).</p>
            </div>`
        },
        {
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<p style="margin:0; font-size:12px; color:#ccc;">L'Oracolo non utilizza trucchetti né slot incantesimo tradizionali: le capacità a volontà/frequenti derivano da <b>Passo della Singolarità</b> (Azione Bonus, teletrasporto 6–18 m + onda d'urto da forza) e dalle Tecniche Base delle divinità invocate.</p>`
        },
        {
            id: "incantesimi",
            titolo: "Tecniche Divine & Singolarità",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Singolarità & Stemmi (Liv. 1):</b> Rituale di Contatto (1 ora con frammento di santuario o Oggetto Sacro) + Prova del Patto. Gli stemmi non occupano slot inventario.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#66ccff;">Eredità Divina:</b> 1 Azione → 1d12 PF Temporanei (2d6 + Mod. Sag/Car dal liv. 9; +Bonus Comp. dal liv. 5). Resta attiva finché hai almeno 1 PF Temporaneo (inclusi PF Temp. da alleati). Usi: 2 (liv.1), 3 (liv.3), 5 (liv.15), 6 (liv.18), Illimitati (liv.20).</p>
                <p style="margin:0;"><b style="color:#ff7675;">Oltre Limite:</b> 1 Azione Bonus mentre Eredità Divina è attiva (dal liv. 11 attivabile insieme ad Eredità Divina). Sblocca la versione potenziata della Tecnica Divina al costo di 1d6 PF attuali a inizio turno (2d6 al liv. 17). Salvaguardia a 1 PF, l' abilità concessa da oltre limite può essere usata una volta per utilizzo di oltre limite ma immunita, vantaggi o dadi sommativi rimangono per tutta la durata di oltre limite.</p>
            </div>`
        },
        {
            id: "vantaggi",
            titolo: "Vie Divine (Sottoclassi)",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Via del Vaso Sacro (Tank / Resistenza):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Tempra del Vaso</i> — competenza in Armature Pesanti e Armi da Guerra; sommi il <b>Mod. Costituzione</b> ai PF Temporanei di <i>Eredità Divina</i>.</li>
                        <li><b>Liv. 6:</b> <i>Bastione Consacrato</i> — finché <i>Oltre Limite</i> è attiva, ottieni <b>+1 alla CA</b> e Resistenza ai danni contundenti, perforanti e taglienti non magici.</li>
                        <li><b>Liv. 10:</b> <i>Contenimento Estremo</i> — 1 volta per Riposo Breve, con 1 Azione Bonus dimezzi un danno che ridurrebbe a 0 i PF Temporanei di <i>Eredità Divina</i>.</li>
                        <li><b>Liv. 14:</b> <i>Convergenza del Pantheon</i> — invochi Byron, Solenis o Vespera ottenendo i benefici passivi minori di tutte e tre le divinità, più Resistenza a fuoco, freddo, fulmine, acido e tuono.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Via del Tessitore di Echi (Supporto / Controllo):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Echi del Firmamento</i> (1 uso/Riposo Lungo ciascuno, 1 Azione) — <i>Fendente Lunare di Selia</i> (arco 3×4 m, <b>3d6</b> necrotici), <i>Sinfonia di Fion</i> (cura <b>1d4 PF</b> e rimuove <i>Avvelenato</i> agli alleati entro 5 m), <i>Sentiero Protetto di Itoria</i> (alleati entro 5 m immuni agli Attacchi di Opportunità fino all'inizio del tuo prossimo turno), <i>Rifugio della Selva di Linden</i> (entro 3 m, TS Saggezza o non attacca fino alla fine del turno successivo e subisce danni raddoppiati al primo colpo).</li>
                        <li><b>Liv. 6:</b> <i>Risonanza Raddoppiata</i> — 2 usi/Riposo Lungo per ciascun Eco; <i>Fendente Lunare di Selia</i> sale a <b>3d8</b> danni necrotici.</li>
                        <li><b>Liv. 10:</b> <i>Sintonizzazione Armonica</i> — competenza (o Maestria) in Furtività e Percezione; tu e gli alleati entro 3 m siete immuni ad <i>Affascinato</i> e <i>Spaventato</i> durante <i>Eredità Divina</i>.</li>
                        <li><b>Liv. 14:</b> <i>Eco Eterno</i> — <i>Fendente Lunare di Selia</i> sale a <b>4d8</b> necrotici; <i>Rifugio della Selva di Linden</i> aggiunge <b>+1d6</b> danni (poi raddoppiati); 1 volta per Riposo Lungo recuperi un Eco che azzera un nemico o salva un alleato.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">3. Via del Vincolo Blasfemo (Danno / Rischio):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Sangue della Trasgressione</i> — il danno subito a inizio turno per <i>Oltre Limite</i> si somma come danno extra (dello stesso tipo della divinità) al tuo successivo attacco o tecnica divina nel turno.</li>
                        <li><b>Liv. 6:</b> <i>Allungo Eretico</i> — subendo il danno di <i>Oltre Limite</i> puoi aumentare di <b>+3 m</b> la portata in mischia o delle tecniche divine per quel turno.</li>
                        <li><b>Liv. 10:</b> <i>Ritorsione Profana</i> — subendo il danno di <i>Oltre Limite</i> infliggi lo stesso ammontare in danni da forza o necrotici a tutti i nemici entro 3 m (si cumula con il bonus del Liv. 3).</li>
                        <li><b>Liv. 14:</b> <i>Cataclisma del Patto</i> — attivando <i>Oltre Limite</i> puoi pagare <b>2d6 PF attuali</b> per un'onda d'urto in raggio 9 m: <b>6d6 danni da forza o necrotici</b> e condizione <i>Prono</i> su TS Costituzione fallito (se scendi a 1 PF colpisce al massimo 2 bersagli e <i>Oltre Limite</i> termina).</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Eredità Divina</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Singolarità, Eredità Divina, Oltre Limite</td><td style="padding:5px; border:1px solid #333;">2 usi (1d12)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Passo della Singolarità (6 m)</td><td style="padding:5px; border:1px solid #333;">2 usi (1d12)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Via Divina (Sottoclasse), Espansione dell'Eredità</td><td style="padding:5px; border:1px solid #333;">3 usi (1d12)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">3 usi (1d12)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Attacco Extra, Barriera della Singolarità (+Comp.)</td><td style="padding:5px; border:1px solid #333;">3 usi (1d12+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Via Divina</td><td style="padding:5px; border:1px solid #333;">3 usi (1d12+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Ricarica della Singolarità (1 uso/RB)</td><td style="padding:5px; border:1px solid #333;">3 usi (1d12+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talentoo</td><td style="padding:5px; border:1px solid #333;">3 usi (1d12+3)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Potere Incontenibile</td><td style="padding:5px; border:1px solid #333;">3 usi (2d6+Mod+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Via Divina</td><td style="padding:5px; border:1px solid #333;">3 usi (2d6+Mod+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Canale Superiore (2 usi/RB, Oltre Limite istantaneo)</td><td style="padding:5px; border:1px solid #333;">3 usi (2d6+Mod+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento, Portata Fendente (12 m)</td><td style="padding:5px; border:1px solid #333;">3 usi (2d6+Mod+4)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">-</td><td style="padding:5px; border:1px solid #333;">3 usi (2d6+Mod+5)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Culmine Via Divina</td><td style="padding:5px; border:1px solid #333;">3 usi (2d6+Mod+5)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Maestro della Singolarità</td><td style="padding:5px; border:1px solid #333;">5 usi (2d6+Mod+5)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">5 usi (2d6+Mod+5)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Orizzonte Illimitato (18 m), Apoteosi del Dolore (2d6)</td><td style="padding:5px; border:1px solid #333;">5 usi (2d6+Mod+6)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Risonanza Eterna</td><td style="padding:5px; border:1px solid #333;">6 usi (2d6+Mod+6)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">6 usi (2d6+Mod+6)</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Incarnazione della Singolarità (+4 Sag/Car & Cos, max 24)</td><td style="padding:5px; border:1px solid #333;">Illimitati</td></tr>
                </tbody>
            </table>`
        }
    ],

    "Paladino": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d10 per livello | <b style="color:#ff9900;">Caratteristica Incantatore:</b> Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Tiro Salvezza:</b> 8 + Bonus di Competenza + Mod. Carisma | <b style="color:#ff9900;">Bonus Attacco Incantesimo:</b> Bonus di Competenza + Mod. Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Preparazione Incantesimi:</b> Dopo un Riposo Lungo prepari <b>Mod. Carisma + metà Livello da Paladino</b> (arrotondato per difetto, min. 1) incantesimi, oltre agli <b>Incantesimi di Giuramento</b> sempre preparati.</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ffcc00;">Meccaniche Chiave:</b> <i>Percezione del Male e del Bene</i> (1 + Mod. Car usi/RL), <i>Imposizione delle Mani</i> (riserva 5 × Livello PF), <i>Punizione Divina</i> (2d8 radiosi con slot 1°, +1d8/slot fino a 5d8, +1d8 vs Infernali/Non Morti) e <i>Aure</i> da 3 m (9 m al liv. 18).</p>
                <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:10px 12px;">
                    <div style="font-weight:700;color:#ffaa00;margin-bottom:6px;">Stili di Combattimento del Paladino (2° Liv.) — Non cumulabili con lo stesso nome</div>
                    <ul style="margin:0 0 0 18px;padding:0;line-height:1.55;">
                        <li><b>Difesa:</b> Requisito: <b>indossare un'armatura</b> (qualsiasi). Effetto: bonus permanente di <b>+1 alla CA</b>.</li>
                        <li><b>Duellare:</b> Requisito: <b>1 arma da mischia in una mano</b> e nessun'altra arma (puoi usare uno scudo). Effetto: bonus di <b>+2 ai tiri per i danni</b> con quell'arma.</li>
                        <li><b>Lotta con Armi Grandi:</b> Requisito: <b>arma da mischia a due mani o versatile impugnata a due mani</b>. Effetto: quando ottieni <b>1 o 2</b> su un dado dei danni dell'arma, puoi <b>ritirare quel dado</b> (devi tenere il nuovo risultato, anche se è 1 o 2).</li>
                        <li><b>Protezione:</b> Requisito: <b>impugnare uno scudo</b>. Effetto: in <b>1 Reazione</b>, quando una creatura che vedi attacca un bersaglio diverso da te entro <b>1,5 m</b>, imponi <b>Svantaggio</b> a quel tiro per colpire.</li>
                        <li><b>Intercettazione (Tasha):</b> Requisito: <b>impugnare uno scudo o un'arma semplice/da guerra</b>. Effetto: in <b>1 Reazione</b>, quando una creatura che vedi colpisce un bersaglio diverso da te entro <b>1,5 m</b>, riduci i danni subiti di <b>1d10 + Bonus di Competenza</b> (minimo 0).</li>
                        <li><b>Guerriero Benedetto (Tasha):</b> Requisito: nessuno. Effetto: impari <b>2 trucchetti da Chierico</b> a scelta (non contano come incantesimi preparati; usano <b>Carisma</b> come caratteristica d'incantatore e puoi sostituirne 1 a ogni livello da Paladino).</li>
                    </ul>
                </div>
            </div>`
        },
        {
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<p style="margin:0; font-size:12px; color:#ccc;">Il Paladino non possiede trucchetti di base, a meno che al <b>2° livello</b> non scelga lo Stile di Combattimento <b>Guerriero Benedetto (Opzione Tasha)</b>, che concede <b>2 Trucchetti dalla lista da Chierico</b> basati su Carisma.</p>`
        },
          {
            id: "incantesimi",
            titolo: "Incantesimi (1°–5° Liv.)",
            html: `
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#ffaa00;margin-bottom:6px;">Componenti d'incantesimo</div>
              <ul style="margin:0 0 10px 18px;line-height:1.55;">
                <li><strong>V (Verbale):</strong> pronuncia preghiere o parole sacre udibili; non puoi lanciarli se sei <em>Muto</em> o in un'area di <em>Silenzio</em>.</li>
                <li><strong>S (Somatica):</strong> movimenti precisi delle mani/dita; ti serve almeno una mano libera (o la mano con cui impugni il simbolo sacro).</li>
                <li><strong>M (Materiale):</strong> richiede l'oggetto/componente indicato. Puoi usare un <strong>simbolo sacro</strong> come focus per le componenti <strong>M</strong> prive di costo in oro. Se è indicato un <strong>costo in monete d'oro</strong> o l'oggetto viene <strong>consumato</strong>, devi possedere proprio quell'oggetto.</li>
              </ul>
              <div style="font-weight:700;color:#4ade80;margin-bottom:4px;">Magia Divina &amp; Punizione Divina:</div>
              <p style="margin:0 0 10px 0;line-height:1.5;">Il Paladino è un semi-incantatore: prepara i propri incantesimi giornalieri dopo un riposo lungo (Mod. Carisma + metà livello del Paladino, arrotondato per difetto, min. 1) e può spendere gli slot incantesimo anche per <em>Punizione Divina</em>.</p>
              <div style="font-weight:700;color:#60a5fa;margin-bottom:4px;">Come funzionano gli Slot Incantesimo &amp; la Concentrazione:</div>
              <p style="margin:0;line-height:1.5;">Ogni lancio normale consuma <strong>1 slot incantesimo</strong> di livello uguale o superiore a quello dell'incantesimo. Gli incantesimi con <strong>Concentrazione</strong> richiedono concentrazione (max 1 attivo alla volta).</p>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Benedizione (Ammaliamento):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S, M</strong> (spruzzata di acqua benedetta) | Gittata: <strong>9 m</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: fino a 3 creature a scelta aggiungono <strong>1d4</strong> a ogni tiro per colpire e TS. <em>Slot superiori:</em> <strong>+1 creatura</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Cura Ferite (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Contatto</strong> | Durata: <strong>Istantaneo</strong> | Effetto: una creatura toccata recupera <strong>1d8 + mod. CAR PF</strong>. <em>Slot superiori:</em> <strong>+1d8 PF</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Scudo della Fede (Abiurazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S, M</strong> (pergamena con scritta una preghiera) | Gittata: <strong>18 m</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: conferisce <strong>+2 alla CA</strong> a una creatura a scelta per la durata.</li>
                <li><strong>Punizione Tonante (Invocazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: il tuo prossimo colpo d'arma a segno infligge <strong>2d6 danni da tuono</strong> extra e TS Forza o spinta di 3 m e <em>Prono</em>. <em>Slot superiori:</em> <strong>+1d6 danni</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Protezione dal Male e dal Bene (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S, M</strong> (acqua benedetta o polvere d'argento e ferro, consumata) | Gittata: <strong>Contatto</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: aberrazioni, celestiali, elementali, fatati, immondi e non morti hanno svantaggio ad attaccarti e immunità a <em>Affascinato</em>, <em>Spaventato</em> e possessione.</li>
                <li><strong>Comando (Ammaliamento):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>1 round</strong> | Effetto: TS Saggezza fallito = il bersaglio esegue una parola d'ordine (es. <em>Fermati</em>, <em>A terra</em>, <em>Fuggi</em>). <em>Slot superiori:</em> <strong>+1 creatura</strong> per livello di slot sopra il 1°.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Aiuto (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S, M</strong> (striscia di stoffa bianca) | Gittata: <strong>9 m</strong> | Durata: <strong>8 ore</strong> | Effetto: fino a 3 creature aumentano PF massimi e attuali di <strong>5</strong>. <em>Slot superiori:</em> <strong>+5 PF</strong> per livello di slot sopra il 2°.</li>
                <li><strong>Trova Destriero (Evocazione):</strong> Tempo: <strong>10 minuti</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>9 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: evoca una cavalcatura spirituale intelligente legata telepaticamente a te finché non scende a 0 PF.</li>
                <li><strong>Zona di Verità (Ammaliamento):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>10 minuti</strong> | Effetto: sfera di 4,5 m; TS Carisma o non puoi pronunciare bugie deliberate nell'area.</li>
                <li><strong>Ristorare Inferiore (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Contatto</strong> | Durata: <strong>Istantaneo</strong> | Effetto: rimuove 1 malattia o 1 condizione (<em>Accecato</em>, <em>Assordato</em>, <em>Paralizzato</em>, <em>Avvelenato</em>).</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Aura di Vitalità (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Raggio di 9 m (origine incantatore)</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: con 1 Azione Bonus per turno curi <strong>2d6 PF</strong> a una creatura nell'aura.</li>
                <li><strong>Revivificare (Necromanzia):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S, M</strong> (diamanti da almeno 300 mo, consumati) | Gittata: <strong>Contatto</strong> | Durata: <strong>Istantaneo</strong> | Effetto: riporta in vita una creatura morta da non più di 1 minuto con <strong>1 PF</strong>.</li>
                <li><strong>Rimuovi Maledizione (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Contatto</strong> | Durata: <strong>Istantaneo</strong> | Effetto: termina tutte le maledizioni su una creatura o un oggetto toccato.</li>
                <li><strong>Crocevia / Interdizione alla Morte (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Contatto</strong> | Durata: <strong>8 ore</strong> | Effetto: la prima volta che il bersaglio scende a 0 PF torna invece a 1 PF.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Aura di Purificazione (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Raggio di 9 m (origine incantatore)</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: creature non ostili nell'aura ottengono resistenza ai danni da veleno e vantaggio ai TS contro malattie e varie condizioni.</li>
                <li><strong>Destriero Superiore (Evocazione):</strong> Tempo: <strong>10 minuti</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>9 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: evoca una cavalcatura celeste, fatata o infernale più potente con legame telepatico.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Cura Ferite di Massa (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: ripristina <strong>3d8 + mod. CAR PF</strong> fino a 6 creature entro una sfera di 9 m. <em>Slot superiori:</em> <strong>+1d8 PF</strong> per livello di slot sopra il 5°.</li>
                <li><strong>Dissolvi il Male e il Bene (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S, M</strong> (acqua santa o polvere d'argento e ferro) | Gittata: <strong>Sé</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: celestiali, elementali, fatati, immondi e non morti hanno svantaggio ad attaccarti; puoi terminarlo per bandire o spezzare effetti di possessione/fascino/paura.</li>
                <li><strong>Cerchio di Potere (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Incantatore (raggio 9 m)</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: aura sacra che concede Vantaggio ai TS contro incantesimi e altri effetti magici agli alleati.</li>
              </ul>
            </div>
          `
          },


        {
            id: "vantaggi",
            titolo: "Giuramenti Sacri (Sottoclassi)",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ffcc00;">A. Giuramento di Devozione:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Incanalare Divinità</i> — <i>Arma Sacra</i> (+Mod. Carisma ai tiri per colpire e arma magica luminosa per 1 min); <i>Scacciare gli Infedeli</i> (Infernali o Non Morti entro 9 m, TS Saggezza).</li>
                        <li><b>Liv. 7:</b> <i>Aura di Devozione</i> — tu e gli alleati entro 3 m (9 m al Liv. 18) siete immuni ad <i>Affascinato</i>.</li>
                        <li><b>Liv. 15:</b> <i>Purezza di Spirito</i> — effetto permanente di <i>Protezione dal Male e dal Bene</i>.</li>
                        <li><b>Liv. 20:</b> <i>Nimbo Sacro</i> — luce solare nel raggio di 9 m, <b>10 danni radiosi/turno</b> ai nemici che iniziano il turno lì e Vantaggio ai TS contro Infernali e Non Morti.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#7bed9f;">B. Giuramento degli Antichi:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Incanalare Divinità</i> — <i>Ira della Natura</i> (<i>Trattenuto</i> entro 3 m su TS Forza o Destrezza); <i>Scacciare i Fedifraghi</i> (Fate o Infernali entro 9 m).</li>
                        <li><b>Liv. 7:</b> <i>Aura di Incantesimi</i> — tu e gli alleati nell'aura ottenete Resistenza ai danni da incantesimi.</li>
                        <li><b>Liv. 15:</b> <i>Sentinella Immortale</i> — 1 volta per Riposo Lungo, se scendi a 0 PF torni a 1 PF; inoltre non subisci gli effetti dell'invecchiamento.</li>
                        <li><b>Liv. 20:</b> <i>Campione Antico</i> — recuperi <b>10 PF/turno</b> e puoi lanciare incantesimi del Paladino da 1 Azione come Azione Bonus.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">C. Giuramento di Vendetta:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Incanalare Divinità</i> — <i>Scongiurare il Nemico</i> (<i>Spaventato</i> e velocità 0 entro 18 m su TS Saggezza); <i>Voto di Inimicizia</i> (Azione Bonus, Vantaggio agli attacchi vs 1 bersaglio entro 3 m per 1 min).</li>
                        <li><b>Liv. 7:</b> <i>Vendicatore Implacabile</i> — quando colpisci con un Attacco di Opportunità puoi muoverti fino a metà della tua velocità subito dopo.</li>
                        <li><b>Liv. 15:</b> <i>Anima di Vendetta</i> — con Reazione puoi effettuare un attacco con arma contro il bersaglio del <i>Voto di Inimicizia</i> quando attacca.</li>
                        <li><b>Liv. 20:</b> <i>Angelo Vendicatore</i> — velocità di volo di <b>18 m</b> e aura di terrore nel raggio di 9 m.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">D. Giuramento della Conquista:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Incanalare Divinità</i> — <i>Presenza Conquistatrice</i> (<i>Spaventato</i> entro 9 m su TS Saggezza); <i>Colpo Guidato</i> (<b>+10</b> a un tiro per colpire).</li>
                        <li><b>Liv. 7:</b> <i>Aura di Soggezione</i> — i nemici <i>Spaventati</i> nell'aura hanno velocità 0 e subiscono danni psichici pari a metà del tuo livello a inizio turno.</li>
                        <li><b>Liv. 15:</b> <i>Replica Sprezzante</i> — chi ti colpisce in mischia subisce danni psichici pari al <b>Mod. Carisma</b>.</li>
                        <li><b>Liv. 20:</b> <i>Conquistatore Invincibile</i> — Resistenza a tutti i danni, 1 attacco extra con l'azione Attacco e colpo critico con <b>19–20</b>.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">E. Giuramento della Redenzione:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Incanalare Divinità</i> — <i>Emissario di Pace</i> (Azione Bonus, <b>+10</b> a Persuasione per 10 min); <i>Riprendere il Violento</i> (Reazione, TS Saggezza o il bersaglio subisce danni radiosi pari al danno inflitto a un alleato).</li>
                        <li><b>Liv. 7:</b> <i>Aura del Guardiano</i> — con Reazione puoi subire i danni al posto di un alleato entro 3 m (9 m al Liv. 18).</li>
                        <li><b>Liv. 15:</b> <i>Spirito Protettivo</i> — rigeneri <b>1d6 + metà livello PF/turno</b> se hai al massimo metà dei PF massimi e almeno 1 PF.</li>
                        <li><b>Liv. 20:</b> <i>Emissario di Redenzione</i> — Resistenza a tutti i danni inflitti dalle creature e rifletti metà del danno come danno radioso se non le attacchi.</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Slot (1°/2°/3°/4°/5°)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Percezione del Male e del Bene, Imposizione delle Mani (5 PF)</td><td style="padding:5px; border:1px solid #333;">—</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Stile di Combattimento, Incantesimi, Punizione Divina</td><td style="padding:5px; border:1px solid #333;">2 / — / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Salute Divina, Incanalare Divinità, Giuramento Sacro</td><td style="padding:5px; border:1px solid #333;">3 / — / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">3 / — / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Attacco Extra, Incantesimi di Giuramento (2° liv.)</td><td style="padding:5px; border:1px solid #333;">4 / 2 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aura di Protezione (3 m)</td><td style="padding:5px; border:1px solid #333;">4 / 2 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aura del Giuramento Sacro (3 m)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 / 3 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Incantesimi di Giuramento (3° liv.)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 2 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aura di Coraggio (3 m)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 2 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Punizione Divina Migliorata (+1d8 radiosi)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Incantesimi di Giuramento (4° liv.)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 1 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Tocco Purificante</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 2 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Giuramento Sacro (15° liv.)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 2 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 2 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Incantesimi di Giuramento (5° liv.)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 3 / 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Espansione delle Aure (9 m)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 3 / 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 3 / 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Trasformazione Finale del Giuramento (100 PF Imposizione)</td><td style="padding:5px; border:1px solid #333;">4 / 3 / 3 / 3 / 2</td></tr>
                </tbody>
            </table>`
        }
    ],
    "Ranger": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d10 per livello | <b style="color:#ff9900;">Caratteristica Incantatore:</b> Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Tiro Salvezza:</b> 8 + Bonus di Competenza + Mod. Saggezza | <b style="color:#ff9900;">Bonus Attacco Incantesimo:</b> Bonus di Competenza + Mod. Saggezza.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Incantesimi Conosciuti:</b> A differenza di chierici e druidi, conosci un numero fisso di incantesimi (2 al 2° liv., +1 a ogni livello pari fino al 18° e al 19°; puoi sostituirne 1 per livello). Puoi lanciare un incantesimo conosciuto usando slot di livello pari o superiore.</p>
                <p style="margin:0 0 10px 0;"><b style="color:#ffcc00;">Meccaniche Chiave:</b> <i>Nemico Prescelto / Marchio del Cacciatore</i> (danni extra e tracciamento), <i>Esploratore Nato</i> (mobilità, terreno e sopravvivenza), <i>Attacco Extra</i> (liv. 5) e <i>Nascondersi in Piena Vista / Svanire</i> (fino a sparire con Azione Bonus al liv. 14).</p>
                <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:10px 12px;">
                    <div style="font-weight:700;color:#ffaa00;margin-bottom:6px;">Stili di Combattimento del Ranger (2° Liv.) — Non cumulabili con lo stesso nome</div>
                    <ul style="margin:0 0 0 18px;padding:0;line-height:1.55;">
                        <li><b>Tiro con l'Arco:</b> Requisito: <b>arma a distanza</b>. Effetto: bonus permanente di <b>+2 ai tiri per colpire</b> con armi a distanza.</li>
                        <li><b>Difesa:</b> Requisito: <b>indossare un'armatura</b> (qualsiasi). Effetto: bonus permanente di <b>+1 alla CA</b>.</li>
                        <li><b>Duellare:</b> Requisito: <b>1 arma da mischia in una mano</b> e nessun'altra arma (puoi usare uno scudo). Effetto: bonus di <b>+2 ai tiri per i danni</b> con quell'arma.</li>
                        <li><b>Combattere con Due Armi:</b> Requisito: <b>due armi leggere</b> (o una per mano con talento apposito). Effetto: puoi aggiungere il tuo <b>modificatore di caratteristica</b> anche ai danni del secondo attacco effettuato con l'Azione Bonus.</li>
                        <li><b>Combattimento con Armi da Lancio (Tasha):</b> Requisito: <b>arma con proprietà da lancio</b>. Effetto: puoi estrarre l'arma come parte dello stesso attacco e ottieni <b>+2 ai tiri per i danni</b> con attacchi a distanza fatti con armi da lancio.</li>
                        <li><b>Combattimento alla Cieca (Tasha):</b> Requisito: nessuno. Effetto: ottieni <b>Vista Cieca entro 3 m</b> (vedi creature invisibili o in oscurità/nebbia entro quel raggio se non sono in copertura totale e non ti nascondi).</li>
                        <li><b>Intercettazione (Tasha):</b> Requisito: <b>impugnare uno scudo o un'arma semplice/da guerra</b>. Effetto: in <b>1 Reazione</b>, quando una creatura che vedi colpisce un bersaglio diverso da te entro <b>1,5 m</b>, riduci i danni subiti di <b>1d10 + Bonus di Competenza</b> (minimo 0).</li>
                        <li><b>Combattente Druidico (Tasha):</b> Requisito: nessuno. Effetto: impari <b>2 trucchetti da Druido</b> a scelta (non contano come incantesimi conosciuti; usano <b>Saggezza</b> come caratteristica d'incantatore e puoi sostituirne 1 a ogni livello da Ranger).</li>
                    </ul>
                </div>
            </div>`
        },
        {
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<p style="margin:0; font-size:12px; color:#ccc;">Il Ranger non possiede trucchetti di base, a meno che al <b>2° livello</b> non scelga lo Stile di Combattimento <b>Combattente Druidico (Opzione Tasha)</b>, che concede <b>2 Trucchetti dalla lista da Druido</b> basati su Saggezza (es. <i>Frusta di Spine</i> o <i>Guida</i>).</p>`
        },
        {
            id: "incantesimi",
            titolo: "Incantesimi (1°–5° Liv.)",
            html: `
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#ffaa00;margin-bottom:6px;">Componenti d'incantesimo</div>
              <ul style="margin:0 0 10px 18px;line-height:1.55;">
                <li><strong>V (Verbale):</strong> pronuncia parole o richiami naturali udibili; non puoi lanciarli se sei <em>Muto</em> o in un'area di <em>Silenzio</em>.</li>
                <li><strong>S (Somatica):</strong> movimenti precisi delle mani/dita; ti serve almeno una mano libera (o la mano con cui impugni il focus druidico).</li>
                <li><strong>M (Materiale):</strong> richiede l'oggetto/componente indicato. Puoi usare un <strong>focus druidico</strong> o una borsa per componenti per le componenti <strong>M</strong> prive di costo in oro. Se è indicato un <strong>costo in monete d'oro</strong> o l'oggetto viene <strong>consumato</strong>, devi possedere proprio quell'oggetto.</li>
              </ul>
              <div style="font-weight:700;color:#4ade80;margin-bottom:4px;">Magia della Natura del Ranger:</div>
              <p style="margin:0 0 10px 0;line-height:1.5;">Il Ranger è un semi-incantatore che usa Saggezza per tracciare, colpire e controllare il terreno, spesso tramite azioni bonus e concentrazione (conosce un numero limitato di incantesimi, con possibilità di scambiarne 1 a ogni passaggio di livello).</p>
              <div style="font-weight:700;color:#60a5fa;margin-bottom:4px;">Come funzionano gli Slot Incantesimo &amp; la Concentrazione:</div>
              <p style="margin:0;line-height:1.5;">Ogni lancio normale consuma <strong>1 slot incantesimo</strong> di livello uguale o superiore a quello dell'incantesimo. Gli incantesimi con <strong>Concentrazione</strong> richiedono concentrazione (max 1 attivo alla volta).</p>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Marchio del Cacciatore (Divinazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>27 m</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: <strong>1d6 danni extra</strong> con attacchi con arma sul bersaglio marchiato e vantaggio a Percezione/Sopravvivenza per trovarlo; puoi spostare il marchio con 1 Azione Bonus se il bersaglio scende a 0 PF. <em>Slot superiori:</em> durata fino a 8 ore (3°-4° liv.) o 24 ore (5° liv.).</li>
                <li><strong>Assorbire Elementi (Abiurazione):</strong> Tempo: <strong>1 Reazione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>S</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>1 round</strong> | Effetto: resistenza al danno elementale scatenante (acido, freddo, fuoco, fulmine, tuono) e il primo colpo in mischia del prossimo turno infligge <strong>1d6 danni extra</strong> di quel tipo. <em>Slot superiori:</em> <strong>+1d6 danni</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Intralciare (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>27 m</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: quadrato di 6 m di terreno difficile; TS Forza o le creature restano <em>Trattenute</em>.</li>
                <li><strong>Cura Ferite (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Contatto</strong> | Durata: <strong>Istantaneo</strong> | Effetto: una creatura toccata recupera <strong>1d8 + mod. SAG PF</strong>. <em>Slot superiori:</em> <strong>+1d8 PF</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Allarme [Rituale] (Abiurazione):</strong> Tempo: <strong>1 minuto / +10 min Rituale</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S, M</strong> (campanello minuscolo e filo d'argento) | Gittata: <strong>9 m</strong> | Durata: <strong>8 ore</strong> | Effetto: avviso mentale o sonoro se una creatura entra nel perimetro.</li>
                <li><strong>Foschia Nebbiosa (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m (sfera raggio 6 m)</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: area pesantemente oscurata. <em>Slot superiori:</em> raggio <strong>+6 m</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Colpo del Zefiro / Zefiro Colpisce (Trasmutazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: il tuo prossimo attacco con arma non provoca Attacchi di Opportunità, infligge <strong>1d8 danni da forza</strong> extra e ti concede <strong>+9 m</strong> di movimento in quel turno.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Passare Senza Tracce (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S, M</strong> (cenere di vischio bruciato e rametto d'abete) | Gittata: <strong>Sé (raggio 9 m)</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: <strong>+10 a Furtività</strong> per te e creature a scelta entro 9 m e nessuna traccia lasciata.</li>
                <li><strong>Crescita di Spine (Trasmutazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S, M</strong> (sette spine o rametti aguzzi) | Gittata: <strong>45 m</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: raggio di 6 m di terreno difficile; <strong>2d4 danni perforanti</strong> ogni 1,5 m di movimento nell'area.</li>
                <li><strong>Silenzio [Rituale] (Illusione):</strong> Tempo: <strong>1 Azione / +10 min Rituale</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m (sfera raggio 6 m)</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: nessun suono entra o esce; immunità a danni sonori e blocco incantesimi con componente Verbale.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Evoca Animali (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>27 m</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: evoca bestie spirituali (es. 1 GS ≤ 2, 2 GS ≤ 1, 4 GS ≤ 1/2, 8 GS ≤ 1/4). <em>Slot superiori:</em> raddoppia al 5° liv., quadruplica al 7° liv.</li>
                <li><strong>Saetta Fulminante (Trasmutazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: prossimo attacco con arma a distanza infligge <strong>4d8 danni da fulmine</strong> sul colpo e <strong>2d8 danni da fulmine</strong> ad area entro 3 m (TS Destrezza dimezza). <em>Slot superiori:</em> <strong>+1d8 danni</strong> sul colpo per livello di slot sopra il 3°.</li>
                <li><strong>Protezione dall'Energia (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Contatto</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: resistenza a 1 tipo di danno elementale scelto (acido, freddo, fuoco, fulmine, tuono).</li>
                <li><strong>Evocare Saette / Evoca Barrage (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S, M</strong> (munizione o arma da lancio) | Gittata: <strong>Sé (cono 18 m)</strong> | Durata: <strong>Istantaneo</strong> | Effetto: moltiplica l'arma/munizione nell'area; TS Destrezza o <strong>3d8 danni perforanti</strong> (metà se riuscito).</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Guardiano della Natura (Trasmutazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: <em>Grande Bestia</em> (vantaggio con Forza/Destrezza, +10 PF temp., +3 m velocità) oppure <em>Antico Albero</em> (vantaggio TS Saggezza/Costituzione, <strong>2d6 danni da forza</strong> extra con armi).</li>
                <li><strong>Libertà di Movimento (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V, S, M</strong> (striscia di cuoio) | Gittata: <strong>Contatto</strong> | Durata: <strong>1 ora</strong> | Effetto: movimento non rallentato da terreno difficile, magia, paralisi o costrizione.</li>
                <li><strong>Localizza Creatura (Divinazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V, S, M</strong> (museo/pelo di segugio) | Gittata: <strong>Sé</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: percepisci direzione e distanza di una creatura specifica o del tipo più vicino entro 300 m.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Colpo Fulmineo (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>9 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: teletrasporto vicino fino a 5 creature entro 9 m con attacco in mischia e <strong>4d10 danni da forza</strong> extra a colpo.</li>
                <li><strong>Piaga d'Insetti (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S, M</strong> (zucchero, grani di frumento e grasso) | Gittata: <strong>90 m</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: sfera di 6 m di locuste; TS Costituzione o <strong>4d10 danni perforanti</strong> (metà se riuscito).</li>
                <li><strong>Albero di Vita / Camminare tra gli Alberi (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>3 m</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: teletrasporto tra alberi della stessa specie fino a 150 m.</li>
              </ul>
            </div>
          `
        },

        {
            id: "vantaggi",
            titolo: "Archetipi & Stili (Sottoclassi)",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#7bed9f;">1. Cacciatore (Danno Mirato / Controllo Folle):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Tecnica del Cacciatore</i> — scegli <i>Colosso</i> (<b>+1d8</b> danni se il bersaglio è sotto il massimo PF), <i>Sterminatore di Orde</i> (1 attacco extra contro creatura entro 1,5 m) o <i>Fenditura del Gigante</i> (Reazione per attaccare un nemico che ti manca in mischia).</li>
                        <li><b>Liv. 7:</b> <i>Tattiche Difensive</i> — scegli <i>Fuga dalla Mischia</i> (niente Attacchi di Opportunità dai nemici colpiti), <i>Difesa Multiattacco</i> (<b>+4 CA</b> contro attacchi successivi dello stesso turno) o <i>Volontà d'Acciaio</i> (Vantaggio ai TS contro <i>Spaventato</i>).</li>
                        <li><b>Liv. 11:</b> <i>Multiattacco</i> — scegli <i>Volley</i> (attacco a distanza su tutti i bersagli in cono/area 3 m) o <i>Turbine</i> (attacco in mischia su tutti i nemici entro 1,5 m).</li>
                        <li><b>Liv. 15:</b> <i>Difesa Superiore</i> — scegli <i>Schivata Prodigiosa</i>, <i>Elusione</i> o <i>Schivata Eccellente</i> (Reazione, <b>+3 CA</b> contro 1 attacco).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">2. Custode delle Bestie:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Compagno del Ranger</i> — ottieni un compagno animale (GS 1/4 o inferiore, oppure Bestia Primordiale) che agisce nel tuo turno, usa il tuo Bonus di Competenza e riceve i tuoi attacchi/comandi.</li>
                        <li><b>Liv. 7:</b> <i>Addestramento Eccezionale</i> — gli attacchi del compagno diventano magici e può usare <i>Disimpegnarsi</i> o <i>Aiutare</i> con Azione Bonus.</li>
                        <li><b>Liv. 11:</b> <i>Furia Bestiale</i> — il compagno esegue due attacchi quando riceve l'ordine di Attaccare.</li>
                        <li><b>Liv. 15:</b> <i>Condivisione degli Incantesimi</i> — puoi lanciare su di te incantesimi che hanno bersaglio "Te" estendendoli anche al compagno se è entro 9 m.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">3. Cacciatore di Mostri:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Sensore del Cacciatore</i> (Azione Bonus, scopri immunità, resistenze o vulnerabilità di 1 creatura entro 18 m; usi = Mod. Saggezza/RL) e <i>Preda del Cacciatore</i> (<b>+1d6</b> danni extra 1 volta/turno contro il bersaglio osservato).</li>
                        <li><b>Liv. 7:</b> <i>Difesa del Cacciatore</i> — <b>+1d6</b> ai TS contro gli effetti del bersaglio o per liberarti da sue prese/restrizioni.</li>
                        <li><b>Liv. 11:</b> <i>Controincantesimo del Predatore</i> — Reazione per contrastare un teletrasporto o un incantesimo del bersaglio con un attacco o una prova.</li>
                        <li><b>Liv. 15:</b> <i>Guardia del Cacciatore</i> — Vantaggio ai TS contro incantesimi ed effetti che ti costringono a muoverti o cambiare forma.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">4. Predatore Fatato:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3:</b> <i>Magia Fatata</i>, <i>Colpo Fatato</i> (<b>+1d4</b> danni psichici 1 volta/turno) e <i>Benedizione Fatata</i> (bonus su Persuasione/Inganno/Raggirare con Carisma).</li>
                        <li><b>Liv. 7:</b> <i>Sguardo Terrificante</i> — Azione per imporre TS Saggezza o <i>Spaventato</i> su una creatura entro 9 m.</li>
                        <li><b>Liv. 11:</b> <i>Scatto Fatato</i> — teletrasporto fino a <b>9 m</b> con Azione Bonus e possibilità di estenderlo a un alleato.</li>
                        <li><b>Liv. 15:</b> <i>Guardia Fatata</i> — Vantaggio ai TS contro <i>Affascinato</i> e <i>Spaventato</i>, più Reazione per deviare/ridurre danni da attacchi.</li>
                    </ul>
                </div>
            </div>`
        },


        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Inc. / Slot (1°–5°)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Nemico Prescelto, Esploratore Nato</td><td style="padding:5px; border:1px solid #333;">— / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Stile di Combattimento, Incantesimi</td><td style="padding:5px; border:1px solid #333;">2 inc. / 2 / — / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Archetipo da Ranger, Consapevolezza Primeva</td><td style="padding:5px; border:1px solid #333;">3 inc. / 3 / — / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">3 inc. / 3 / — / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Attacco Extra</td><td style="padding:5px; border:1px solid #333;">4 inc. / 4 / 2 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Nemico Prescelto & Esploratore Nato migliorati</td><td style="padding:5px; border:1px solid #333;">4 inc. / 4 / 2 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo da Ranger</td><td style="padding:5px; border:1px solid #333;">5 inc. / 4 / 3 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento, Falcata nella Macchia</td><td style="padding:5px; border:1px solid #333;">5 inc. / 4 / 3 / — / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">6 inc. / 4 / 3 / 2 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Esploratore Nato & Nascondersi nella Natura</td><td style="padding:5px; border:1px solid #333;">6 inc. / 4 / 3 / 2 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo da Ranger</td><td style="padding:5px; border:1px solid #333;">7 inc. / 4 / 3 / 3 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">7 inc. / 4 / 3 / 3 / — / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">8 inc. / 4 / 3 / 3 / 1 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Nemico Prescelto migliorato, Svanire</td><td style="padding:5px; border:1px solid #333;">8 inc. / 4 / 3 / 3 / 2 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Archetipo da Ranger</td><td style="padding:5px; border:1px solid #333;">9 inc. / 4 / 3 / 3 / 2 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">9 inc. / 4 / 3 / 3 / 2 / —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">10 inc. / 4 / 3 / 3 / 3 / 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Sensi Selvaggi</td><td style="padding:5px; border:1px solid #333;">10 inc. / 4 / 3 / 3 / 3 / 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">11 inc. / 4 / 3 / 3 / 3 / 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Sterminatore di Nemici</td><td style="padding:5px; border:1px solid #333;">11 inc. / 4 / 3 / 3 / 3 / 2</td></tr>
                </tbody>
            </table>`
        }
    ],

    "Stregone": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d6 per livello (6 + Mod. Costituzione PF al 1° liv.) | <b style="color:#ff9900;">Caratteristica Incantatore:</b> Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Tiro Salvezza:</b> 8 + Bonus di Competenza + Mod. Carisma | <b style="color:#ff9900;">Bonus Attacco Incantesimo:</b> Bonus di Competenza + Mod. Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Incantesimi Conosciuti:</b> Repertorio limitato ma flessibile (2 al 1° liv., +1 a livello fino al 10°, poi ogni 2 livelli fino a 15 incantesimi; puoi sostituire 1 incantesimo a ogni passaggio di livello).</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ffcc00;">Fonte di Magia (PS):</b> Serbatoio pari al livello da Stregone (dal 2° liv., recupero a Riposo Lungo). Con <b>Azione Bonus</b> puoi fare <b>Slot → PS</b> (ottieni PS = livello dello slot bruciato) o <b>PS → Slot</b> (<i>Creare Slot Incantesimo</i>: 1°=2, 2°=3, 3°=5, 4°=6, 5°=7 PS; utile per emergenze, non per fare scorta).</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Metamagia:</b> Modificatori pagati in PS mentre lanci un incantesimo (2 opzioni al 3° liv., +1 al 10°, +1 al 17°): <b>Rapido</b> (2 PS, Azione → Azione Bonus), <b>Gemello</b> (costo = liv. inc. o 1 PS trucchetto, 2° bersaglio singolo), <b>Raddoppiato</b> (1 PS, ritiri fino a Mod. Car dadi danno), <b>Silenzioso / Esteso / Distante</b> (1 PS).</p>
            </div>`

        },
{
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 8px 0;">
                    <b style="color:#a29bfe;">Trucchetti Conosciuti:</b> <b>4</b> al 1° liv. → <b>5</b> al 4° liv. → <b>6</b> al 10° liv. (restano 6 fino al 20° liv., salvo bonus da Origine Stregonesca). Puoi sostituire 1 trucchetto conosciuto ogni volta che sali di livello da Stregone.
                </p>
                <table style="width:100%; border-collapse:collapse; font-size:11.5px; color:#ddd; margin:0 0 8px 0;">
                    <thead>
                        <tr style="background:#262626; color:#ff9900; text-align:left;">
                            <th style="padding:4px 6px; border:1px solid #444;">Liv. Stregone</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Trucchetti Conosciuti</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Scala Danni / Dadi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">1°–3°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">4°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">5°–9°</td><td style="padding:4px 6px; border:1px solid #333;">5</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">10°</td><td style="padding:4px 6px; border:1px solid #333;">6</td><td style="padding:4px 6px; border:1px solid #333;">2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">11°–16°</td><td style="padding:4px 6px; border:1px solid #333;">6</td><td style="padding:4px 6px; border:1px solid #333;">3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">17°–20°</td><td style="padding:4px 6px; border:1px solid #333;">6</td><td style="padding:4px 6px; border:1px solid #333;">4 dadi</td></tr>
                    </tbody>
                </table>
                <p style="margin:0 0 8px 0;">
                    Caratteristica: <b>Carisma</b> (CD TS = 8 + Bonus di Competenza + Mod. CAR; tiro per colpire = Bonus di Competenza + Mod. CAR). Puoi usare un focus arcano (bacchetta, bastone, cristallo, globo o verga) per le componenti <b>M</b> prive di costo in oro né consumo.
                </p>
                <p style="margin:0 0 8px 0; color:#ddd;">
                    <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni ed effetti scalano al livello totale del personaggio: <b>1 dado</b> al Lv.1, <b>2 dadi</b> al Lv.5, <b>3 dadi</b> al Lv.11, <b>4 dadi</b> al Lv.17.
                </p>
                <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.5; color:#ddd;">
                    <li><b>Dardo di Fuoco:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d10 danni da fuoco</b> (scala a 2d10/3d10/4d10) e infiamma oggetti infiammabili non indossati.</li>
                    <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d8 danni da freddo</b> (scala a 2d8/3d8/4d8) e riduce la velocità di <b>-3 m</b> fino all'inizio del tuo prossimo turno.</li>
                    <li><b>Stretta Folgorante:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo in mischia; <b>1d8 danni da fulmine</b> (scala a 2d8/3d8/4d8) e Vantaggio se il bersaglio indossa armatura metallica.</li>
                    <li><b>Fiotto d'Acido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m (1 o 2 creature entro 1,5 m)</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>1d6 danni da acido</b> (scala a 2d6/3d6/4d6).</li>
                    <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>Fino a 1 ora</b> | Effetto: piccoli effetti di utilità (pulire/sporcare, scaldare/raffreddare, accendere/spegnere fiamme, suoni, odori).</li>
                    <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: mano spettrale entro 9 m; sposta/manipola oggetti fino a 5 kg, apre porte non bloccate o svuota fiale.</li>
                    <li><b>Luci Danzanti:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (un po' di fosforo, legno bruciato o pelle di lucciola) | Gittata: <b>36 m</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: fino a 4 luci fluttuanti (luce fioca 3 m) spostabili con Azione Bonus.</li>
                    <li><b>Luce:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, M</b> (lucciola o muschio fosforescente) | Gittata: <b>Contatto</b> | Durata: <b>1 ora</b> | Effetto: luce intensa 6 m + luce fioca 6 m sull'oggetto toccato (TS Destrezza se ostile).</li>
                    <li><b>Riparare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (due magneti) | Gittata: <b>Contatto</b> | Durata: <b>Istantanea</b> | Effetto: ripara 1 singola frattura o strappo (fino a 30 cm) in un oggetto toccato.</li>
                    <li><b>Illusione Minore:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (lana di pecora) | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: suono o immagine statica fino a un cubo di 1,5 m (prova Intelligenza [Indagare] per scoprirla).</li>
                    <li><b>Messaggio:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (corto pezzo di filo di rame) | Gittata: <b>36 m</b> | Durata: <b>1 round</b> | Effetto: sussurro a 1 creatura entro 36 m che può sentirti; può risponderti con un bisbiglio udibile solo da te.</li>
                    <li><b>Fiamma Sacra:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Destrezza fallito = <b>1d8 danni radianti</b> (scala a 2d8/3d8/4d8), ignorando copertura parziale e di tre quarti.</li>
                    <li><b>Frastornare:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Intelligenza fallito = <b>1d6 danni psichici</b> (scala a 2d6/3d6/4d6) e sottrae <b>1d4</b> al prossimo tiro per colpire del bersaglio.</li>
                    <li><b>Protezione dalle Armi:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 round (fino a fine prossimo turno)</b> | Effetto: Resistenza a contundenti, perforanti e taglienti da attacchi con armi.</li>
                </ul>
            </div>`
        },


          {
            id: "incantesimi",
            titolo: "Incantesimi (0°–9° Liv.)",
            html: `
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#ffaa00;margin-bottom:6px;">Componenti d'incantesimo</div>
              <ul style="margin:0 0 10px 18px;line-height:1.55;">
                <li><strong>V (Verbale):</strong> pronuncia parole mistiche udibili; non puoi lanciarli se sei <em>Muto</em> o in un'area di <em>Silenzio</em>.</li>
                <li><strong>S (Somatica):</strong> movimenti precisi delle mani/dita; ti serve almeno una mano libera (o la mano con cui impugni il focus arcano).</li>
                <li><strong>M (Materiale):</strong> richiede l'oggetto/componente indicato. Puoi usare un focus arcano o una borsa per componenti per le componenti <strong>M</strong> prive di costo in oro. Se è indicato un <strong>costo in monete d'oro</strong> o l'oggetto viene <strong>consumato</strong>, devi possedere proprio quell'oggetto.</li>
              </ul>
              <div style="font-weight:700;color:#4ade80;margin-bottom:4px;">Rituali e Metamagia dello Stregone:</div>
              <p style="margin:0 0 10px 0;line-height:1.5;">Lo Stregone lancia incantesimi attingendo alla magia innata del proprio sangue. Può lanciare incantesimi come <strong>Rituale</strong> (+10 minuti, 0 slot) solo se lo consente una sottoclasse/talento, e spende <strong>Punti Stregoneria</strong> per applicare <strong>Metamagia</strong> (es. <em>Incantesimo Raddoppiato</em>, <em>Incantesimo Accelerato</em>, <em>Incantesimo Sottile</em>).</p>
              <div style="font-weight:700;color:#60a5fa;margin-bottom:4px;">Come funzionano gli Slot Incantesimo &amp; la Concentrazione:</div>
              <p style="margin:0;line-height:1.5;">Ogni lancio normale consuma <strong>1 slot incantesimo</strong> di livello uguale o superiore a quello dell'incantesimo; usare uno slot superiore applica l'effetto di livello superiore indicato. Gli incantesimi con <strong>Concentrazione</strong> richiedono di mantenere la concentrazione (max 1 incantesimo a Concentrazione attivo alla volta).</p>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">Trucchetti — Livello 0 (A volontà, 0 slot)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Dardo di Fuoco (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: tiro per colpire a distanza con incantesimo contro una creatura o oggetto; infligge <strong>1d10 danni da fuoco</strong>. <em>Slot/Livello superiore:</em> scala a <strong>2d10</strong> al 5° liv., <strong>3d10</strong> all'11° liv., <strong>4d10</strong> al 17° liv.</li>
                <li><strong>Raggio di Gelo (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: tiro per colpire a distanza con incantesimo; infligge <strong>1d8 danni da freddo</strong> e riduce la velocità del bersaglio di <strong>3 m</strong> fino all'inizio del tuo prossimo turno. <em>Slot/Livello superiore:</em> scala a <strong>2d8</strong> al 5° liv., <strong>3d8</strong> all'11° liv., <strong>4d8</strong> al 17° liv.</li>
                <li><strong>Prestidigitazione (Trasmutazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>3 m</strong> | Durata: <strong>Fino a 1 ora</strong> | Effetto: effetto magico minore e innocuo (scintilla, pulizia/sporco su 30 cm³, raffreddare/scaldare/insaporire cibo non vivente, piccolo simbolo o suono).</li>
                <li><strong>Fiamma Sacra (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: luce radiosa scende sul bersaglio; deve superare un TS su Destrezza o subire <strong>1d8 danni radiosi</strong> (ignora copertura). <em>Slot/Livello superiore:</em> scala a <strong>2d8</strong> al 5° liv., <strong>3d8</strong> all'11° liv., <strong>4d8</strong> al 17° liv.</li>
                <li><strong>Deflagrazione Occulta / Raggio Sibillante (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: tiro per colpire a distanza con incantesimo per <strong>1d12 danni psichici</strong> (TS Intelligenza/base del tavolo); scala ai livelli 5, 11 e 17.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">1° Livello (Consuma 1 slot di 1° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Dardo Incantato (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: crea 3 dardi di energia radiosa che colpiscono automaticamente bersagli visibili entro gittata; ciascun dardo infligge <strong>1d4 + 1 danni da forza</strong>. <em>Slot superiori:</em> <strong>+1 dardo</strong> per ogni livello di slot sopra il 1°.</li>
                <li><strong>Scudo (Abiurazione):</strong> Tempo: <strong>1 Reazione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>1 round</strong> | Effetto: bonus di <strong>+5 alla CA</strong> fino all'inizio del tuo prossimo turno (incluso contro l'attacco scatenante) e immunità a <em>dardo incantato</em>.</li>
                <li><strong>Onda Tonante (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Cubo di 4,5 m (origine incantatore)</strong> | Durata: <strong>Istantaneo</strong> | Effetto: creature nell'area effettuano un TS su Costituzione: fallito = <strong>2d8 danni da tuono</strong> e spinta di 3 m; riuscito = metà danni e nessuna spinta. <em>Slot superiori:</em> <strong>+1d8 danni</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Assorbire Elementi (Abiurazione):</strong> Tempo: <strong>1 Reazione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>S</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>1 round</strong> | Effetto: resistenza al danno elementale scatenante fino all'inizio del tuo prossimo turno + <strong>1d6 danni extra</strong> al primo colpo in mischia successivo. <em>Slot superiori:</em> <strong>+1d6 danni</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Caduta Gentile (Trasmutazione):</strong> Tempo: <strong>1 Reazione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, M</strong> (piccola piuma o lanugine) | Gittata: <strong>18 m</strong> | Durata: <strong>1 minuto</strong> | Effetto: riduce a 0 i danni da caduta fino a 5 creature.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">2° Livello (Consuma 1 slot di 2° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Passo Velato (Evocazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>Istantaneo</strong> | Effetto: ti teletrasporti fino a <strong>9 m</strong> in uno spazio libero che puoi vedere.</li>
                <li><strong>Invisibilità (Illusione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S, M</strong> (un ciglio in gomma arabica) | Gittata: <strong>Contatto</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: una creatura toccata diventa invisibile; termina se attacca o lancia un incantesimo. <em>Slot superiori:</em> <strong>+1 creatura</strong> per livello di slot sopra il 2°.</li>
                <li><strong>Raggio Rovente (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: crea 3 raggi di fuoco; ciascuno richiede un tiro per colpire a distanza con incantesimo e infligge <strong>2d6 danni da fuoco</strong> a colpo. <em>Slot superiori:</em> <strong>+1 raggio</strong> per livello di slot sopra il 2°.</li>
                <li><strong>Blocca Persona (Ammaliamento):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S, M</strong> (piccolo pezzo di ferro dritto) | Gittata: <strong>18 m (Umanoide)</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: TS Saggezza fallito = <em>Paralizzato</em> (ripete TS a fine turno). <em>Slot superiori:</em> <strong>+1 umanoide</strong> per livello di slot sopra il 2°.</li>
                <li><strong>Immagine Speculare (Illusione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>1 minuto</strong> | Effetto: 3 duplicati illusori che assorbono o deviano parte degli attacchi contro di te.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">3° Livello (Consuma 1 slot di 3° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Palla di Fuoco (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S, M</strong> (pallina di guano di pipistrello e zolfo) | Gittata: <strong>45 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: esplosione in una sfera di <strong>6 m di raggio</strong>; le creature nell'area effettuano un TS su Destrezza: fallito = <strong>8d6 danni da fuoco</strong>; riuscito = metà danni. <em>Slot superiori:</em> <strong>+1d6 danni</strong> per livello di slot sopra il 3°.</li>
                <li><strong>Controincantesimo (Abiurazione):</strong> Tempo: <strong>1 Reazione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: tenta di interrompere un incantesimo lanciato entro 18 m (automatico se di 3° liv. o inferiore; prova di incantatore con CD <code>10 + liv. incantesimo</code> se superiore). <em>Slot superiori:</em> annulla automaticamente incantesimi fino al livello dello slot usato.</li>
                <li><strong>Volare (Trasmutazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S, M</strong> (una piuma d'ala di volatile) | Gittata: <strong>Contatto</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: il bersaglio ottiene velocità di volo di <strong>18 m</strong>. <em>Slot superiori:</em> <strong>+1 creatura</strong> per livello di slot sopra il 3°.</li>
                <li><strong>Dissolvi Magie (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: termina incantesimi di 3° liv. o inferiore; per 4° liv. o superiore, prova di caratteristica (CD 10 + liv. incantesimo).</li>
                <li><strong>Trama Ipnotica (Illusione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>S, M</strong> (bastoncino d'incenso o fiala di colore) | Gittata: <strong>36 m (cubo 9 m)</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: TS Saggezza fallito = <em>Affascinato</em> e <em>Incapacitato</em> (velocità 0).</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">4° Livello (Consuma 1 slot di 4° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Porta Dimensionale (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>150 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: ti teletrasporti fino a <strong>150 m</strong> e puoi portare con te una creatura consenziente di taglia non superiore alla tua entro 1,5 m.</li>
                <li><strong>Polimorfo (Trasmutazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V, S, M</strong> (un bozzolo di bruco) | Gittata: <strong>18 m</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: trasforma una creatura in una bestia con GS ≤ al suo (o al livello se senza GS); se scende a 0 PF nella forma animale, assume i PF residui della forma originale.</li>
                <li><strong>Invisibilità Superiore (Illusione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>Contatto</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: bersaglio invisibile anche mentre attacca o lancia incantesimi.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">5° Livello (Consuma 1 slot di 5° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Cono di Freddo (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S, M</strong> (un piccolo cono di vetro o cristallo) | Gittata: <strong>Cono di 18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: le creature nel cono effettuano un TS su Costituzione: fallito = <strong>8d8 danni da freddo</strong>; riuscito = metà danni; i bersagli uccisi diventano statue di ghiaccio. <em>Slot superiori:</em> <strong>+1d8 danni</strong> per livello di slot sopra il 5°.</li>
                <li><strong>Telecinesi (Trasmutazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: sposti o manipoli una creatura o oggetto fino a <strong>450 kg</strong> fino a <strong>9 m</strong> per round.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">6° Livello (Consuma 1 slot di 6° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Catena di Fulmini (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>6° liv.</strong> | Componenti: <strong>V, S, M</strong> (manciata di peli, bastoncino d'ambra e 3 aghi d'argento) | Gittata: <strong>45 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: colpisce un bersaglio con <strong>10d8 danni da fulmine</strong> (TS Destrezza dimezza) e l'arco salta fino ad altri 3 bersagli entro 9 m. <em>Slot superiori:</em> <strong>+1 bersaglio</strong> per slot sopra il 6°.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">7° Livello (Consuma 1 slot di 7° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Teletrasporto (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>7° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>3 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: teletrasporta te e fino a 8 creature consenzienti verso una destinazione conosciuta sullo stesso piano.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">8° Livello (Consuma 1 slot di 8° livello o superiore)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Nube Incendiaria (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>8° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>45 m</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: sfera di <strong>6 m di raggio</strong> che infligge <strong>10d6 danni da fuoco</strong> all'inizio di ogni turno nell'area (TS Destrezza dimezza).</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">9° Livello (Consuma 1 slot di 9° livello)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Desiderio (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>9° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>Istantaneo</strong> | Effetto: replica qualsiasi incantesimo di 8° livello o inferiore senza componenti o produce effetti speciali (con possibile stress da lancio).</li>
              </ul>
            </div>
          `
          },


        {
            id: "vantaggi",
            titolo: "Origini Stregonesche (Sottoclassi)",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">1. Stirpe Draconica:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <b>+1 PF</b> per livello da Stregone; <i>Armatura Draconica</i> (CA base 13 + Mod. Destrezza senz'armatura) e conoscenza del Draconico.</li>
                        <li><b>Liv. 6:</b> <i>Affinità Elementale</i> — <b>+Mod. Carisma</b> ai danni di un lancio con il tipo elementale del tuo drago (spendendo <b>1 PS</b> ottieni Resistenza a quel tipo per 1 ora).</li>
                        <li><b>Liv. 14:</b> <i>Ali di Drago</i> — velocità di volo pari alla velocità base (<b>1 PS</b> per evocarle o ritrarle).</li>
                        <li><b>Liv. 18:</b> <i>Presenza Draconica</i> — spendendo <b>5 PS</b> attivi un'aura di 18 m (<i>Affascinato</i> o <i>Spaventato</i> su TS Saggezza).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#c56cf0;">2. Magia Selvaggia:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <i>Onde di Magia Selvaggia</i> (Vantaggio a un tiro d'attacco, prova o TS; il DM può farti tirare sulla Tabella Magia Selvaggia dopo un incantesimo di 1° liv.+, ricaricando l'onda).</li>
                        <li><b>Liv. 6:</b> <i>Bendare la Fortuna</i> — Reazione, <b>2 PS</b>: aggiungi o sottrai <b>1d4</b> a un tiro di un'altra creatura entro 18 m.</li>
                        <li><b>Liv. 14:</b> <i>Caos Controllato</i> — tiri 2 volte sulla Tabella Magia Selvaggia e scegli il risultato.</li>
                        <li><b>Liv. 18:</b> <i>Bombardamento Magico</i> — se tiri il massimo su un dado danno di un incantesimo, tira di nuovo quel dado e sommalo (1 volta/turno).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">3. Anima Divina:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> Accesso alla lista incantesimi del Chierico + <i>Favore degli Dei</i> (<b>2d4</b> a un attacco o TS mancato, 1/Riposo Breve).</li>
                        <li><b>Liv. 6:</b> <i>Guarigione Potenziata</i> — spendendo <b>1 PS</b> ripeti i dadi cura che hanno mostrato 1 o 2.</li>
                        <li><b>Liv. 14:</b> <i>Ali Angeliche</i> — velocità di volo pari alla velocità base con ali spettrali.</li>
                        <li><b>Liv. 18:</b> <i>Guarigione Ultraterrena</i> — rigeneri <b>10 PF/turno</b> se hai al massimo la metà dei PF massimi e almeno 1 PF.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#55efc4;">4. Mente Aberrante:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> Incantesimi psichici extra sempre conosciuti + <i>Telepatia</i> (9 m).</li>
                        <li><b>Liv. 6:</b> <i>Stregoneria Psichica</i> — lanci gli incantesimi della sottoclasse senza componenti spendendo PS pari al livello dell'incantesimo.</li>
                        <li><b>Liv. 14:</b> <i>Rivelazione in Forma</i> — spendendo <b>1 PS</b> ottieni volo, nuoto, vista cieca o rimpicciolimento per 10 minuti.</li>
                        <li><b>Liv. 18:</b> <i>Deformazione Mentale</i> — teletrasporto e forme aberranti avanzate (lancio psichico potenziato e controllo superiore).</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">PS / Slot (1°–9°)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Incantesimi, Origine Stregonesca</td><td style="padding:5px; border:1px solid #333;">— / 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Fonte di Magia (Punti Stregoneria)</td><td style="padding:5px; border:1px solid #333;">2 PS / 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Metamagia (2 opzioni)</td><td style="padding:5px; border:1px solid #333;">3 PS / 4 · 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 PS / 4 · 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">5 PS / 4 · 3 · 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Origine Stregonesca</td><td style="padding:5px; border:1px solid #333;">6 PS / 4 · 3 · 3</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">7 PS / 4 · 3 · 3 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">8 PS / 4 · 3 · 3 · 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">9 PS / 4 · 3 · 3 · 3 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Metamagia (3ª opzione)</td><td style="padding:5px; border:1px solid #333;">10 PS / 4 · 3 · 3 · 3 · 2</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">11 PS / 4 · 3 · 3 · 3 · 2 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">12 PS / 4 · 3 · 3 · 3 · 2 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">13 PS / 4 · 3 · 3 · 3 · 2 · 1 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Origine Stregonesca</td><td style="padding:5px; border:1px solid #333;">14 PS / 4 · 3 · 3 · 3 · 2 · 1 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">—</td><td style="padding:5px; border:1px solid #333;">15 PS / 4 · 3 · 3 · 3 · 2 · 1 · 1 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">16 PS / 4 · 3 · 3 · 3 · 2 · 1 · 1 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Metamagia (4ª opzione)</td><td style="padding:5px; border:1px solid #333;">17 PS / 4 · 3 · 3 · 3 · 2 · 1 · 1 · 1 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Privilegio Origine Stregonesca</td><td style="padding:5px; border:1px solid #333;">18 PS / 4 · 3 · 3 · 3 · 3 · 1 · 1 · 1 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">19 PS / 4 · 3 · 3 · 3 · 3 · 2 · 1 · 1 · 1</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Recupero Stregonesco (4 PS con Azione)</td><td style="padding:5px; border:1px solid #333;">20 PS / 4 · 3 · 3 · 3 · 3 · 2 · 2 · 1 · 1</td></tr>
                </tbody>
            </table>`
        }
    ],

    "Warlock": [
        {
            id: "generali",
            titolo: "Regole Generali",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Dado Vita:</b> 1d8 per livello | <b style="color:#ff9900;">Caratteristica Incantatore:</b> Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">CD Tiro Salvezza:</b> 8 + Bonus di Competenza + Mod. Carisma | <b style="color:#ff9900;">Bonus Attacco Incantesimo:</b> Bonus di Competenza + Mod. Carisma.</p>
                <p style="margin:0 0 6px 0;"><b style="color:#ff9900;">Magia del Patto:</b> Tutti gli slot del Warlock sono dello <b>stesso livello</b> (dal 1° al 5°), scalano automaticamente al massimo livello disponibile e si <b>recuperano con un Riposo Breve</b>. Dal 11° liv. ottieni anche <i>Arcanum Mistico</i> (1 incantesimo/giorno per ciascun livello 6°–9°, senza slot).</p>
                <p style="margin:0;"><b style="color:#ffcc00;">Meccaniche Chiave:</b> <b>Suppliche Occulte</b> (2 al 2° liv., fino a 8 al 17° liv.: potenziano trucchetti, concedono visione/incantesimi a volontà o rituali) e <b>Dono del Patto</b> (3° liv.: <i>Tomo</i>, <i>Catena</i> o <i>Lama</i>).</p>
            </div>`
        },
{
            id: "trucchetti",
            titolo: "Trucchetti (0 Slot)",
            html: `<div style="font-size:12px; color:#ddd; line-height:1.45;">
                <p style="margin:0 0 8px 0;">
                    <b style="color:#c56cf0;">Trucchetti Conosciuti:</b> <b>2</b> al 1° liv. → <b>3</b> al 4° liv. → <b>4</b> al 10° liv. (restano 4 fino al 20° liv., salvo bonus da <i>Patto del Tomo</i> o suppliche). Puoi sostituire 1 trucchetto conosciuto ogni volta che sali di livello da Warlock.
                </p>
                <table style="width:100%; border-collapse:collapse; font-size:11.5px; color:#ddd; margin:0 0 8px 0;">
                    <thead>
                        <tr style="background:#262626; color:#ff9900; text-align:left;">
                            <th style="padding:4px 6px; border:1px solid #444;">Liv. Warlock</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Trucchetti Conosciuti</th>
                            <th style="padding:4px 6px; border:1px solid #444;">Scala Raggi / Dadi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">1°–3°</td><td style="padding:4px 6px; border:1px solid #333;">2</td><td style="padding:4px 6px; border:1px solid #333;">1 raggio / 1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">4°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">1 raggio / 1 dado</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">5°–9°</td><td style="padding:4px 6px; border:1px solid #333;">3</td><td style="padding:4px 6px; border:1px solid #333;">2 raggi / 2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">10°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">2 raggi / 2 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">11°–16°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">3 raggi / 3 dadi</td></tr>
                        <tr><td style="padding:4px 6px; border:1px solid #333;">17°–20°</td><td style="padding:4px 6px; border:1px solid #333;">4</td><td style="padding:4px 6px; border:1px solid #333;">4 raggi / 4 dadi</td></tr>
                    </tbody>
                </table>
                <p style="margin:0 0 8px 0;">
                    Caratteristica: <b>Carisma</b> (CD TS = 8 + Bonus di Competenza + Mod. CAR; tiro per colpire = Bonus di Competenza + Mod. CAR). Puoi usare un focus arcano (bacchetta, bastone, cristallo, globo o verga) per le componenti <b>M</b> prive di costo in oro né consumo.
                </p>
                <p style="margin:0 0 8px 0; color:#ddd;">
                    <b>Regola dei Trucchetti:</b> a volontà (<b>0 slot incantesimo</b>, non sono Rituali). Danni, raggi ed effetti scalano al livello totale del personaggio: <b>1</b> al Lv.1, <b>2</b> al Lv.5, <b>3</b> al Lv.11, <b>4</b> al Lv.17.
                </p>
                <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.5; color:#ddd;">
                    <li><b>Deflagrazione Occulta:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d10 danni da forza</b> per raggio (1 raggio al Lv.1, 2 al Lv.5, 3 al Lv.11, 4 al Lv.17). Potenziabile con <i>Deflagrazione Agonizzante</i> (<b>+Mod. Carisma</b> ai danni) e <i>Deflagrazione Respingente</i> (spinta di <b>3 m</b>).</li>
                    <li><b>Prestidigitazione:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>3 m</b> | Durata: <b>Fino a 1 ora</b> | Effetto: piccoli effetti di utilità (pulire/sporcare, scaldare/raffreddare, accendere/spegnere fiamme, suoni, odori).</li>
                    <li><b>Tocco Gelido:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>36 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d8 danni necrotici</b> (scala a 2d8/3d8/4d8) e il bersaglio non può recuperare PF fino all'inizio del tuo prossimo turno.</li>
                    <li><b>Mano Magica:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: mano spettrale entro 9 m; sposta/manipola oggetti fino a 5 kg, apre porte non bloccate o svuota fiale.</li>
                    <li><b>Amicizia:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (piccola quantità di trucco applicato sul viso) | Gittata: <b>Incantatore</b> | Durata: <b>1 minuto (Concentrazione)</b> | Effetto: Vantaggio sulle prove di Carisma verso 1 creatura non ostile; al termine può accorgersi della manipolazione.</li>
                    <li><b>Illusione Minore:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>S, M</b> (lana di pecora) | Gittata: <b>9 m</b> | Durata: <b>1 minuto</b> | Effetto: suono o immagine statica fino a un cubo di 1,5 m (prova Intelligenza [Indagare] per scoprirla).</li>
                    <li><b>Messaggio:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S, M</b> (corto pezzo di filo di rame) | Gittata: <b>36 m</b> | Durata: <b>1 round</b> | Effetto: sussurro a 1 creatura entro 36 m che può sentirti; può risponderti con un bisbiglio udibile solo da te.</li>
                    <li><b>Protezione dalle Armi:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>Incantatore</b> | Durata: <b>1 round (fino a fine prossimo turno)</b> | Effetto: Resistenza a contundenti, perforanti e taglienti da attacchi con armi.</li>
                    <li><b>Raggio di Gelo:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: tiro per colpire con incantesimo a distanza; <b>1d8 danni da freddo</b> (scala a 2d8/3d8/4d8) e riduce la velocità di <b>-3 m</b> fino all'inizio del tuo prossimo turno.</li>
                    <li><b>Mente Sferzante:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V</b> | Gittata: <b>18 m</b> | Durata: <b>1 round</b> | Effetto: TS Intelligenza fallito = <b>1d6 danni psichici</b> (scala a 2d6/3d6/4d6) e sottrae <b>1d4</b> al prossimo tiro per colpire del bersaglio.</li>
                    <li><b>Rintocco dei Morti:</b> Tempo: <b>1 Azione</b> | Slot: <b>0 (Trucchetto)</b> | Componenti: <b>V, S</b> | Gittata: <b>18 m</b> | Durata: <b>Istantanea</b> | Effetto: TS Saggezza fallito = <b>1d8 danni necrotici</b> (<b>1d12</b> se il bersaglio ha già perso PF; scala a 2d8/2d12, 3d8/3d12, 4d8/4d12).</li>
                </ul>
            </div>`
        },

          {
            id: "incantesimi",
            titolo: "Incantesimi (0°–5° Liv. + Arcanum)",
            html: `
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#ffaa00;margin-bottom:6px;">Componenti d'incantesimo</div>
              <ul style="margin:0 0 10px 18px;line-height:1.55;">
                <li><strong>V (Verbale):</strong> pronuncia parole mistiche udibili; non puoi lanciarli se sei <em>Muto</em> o in un'area di <em>Silenzio</em>.</li>
                <li><strong>S (Somatica):</strong> movimenti precisi delle mani/dita; ti serve almeno una mano libera (o la mano con cui impugni il focus arcano).</li>
                <li><strong>M (Materiale):</strong> richiede l'oggetto/componente indicato. Puoi usare un focus arcano o una borsa per componenti per le componenti <strong>M</strong> prive di costo in oro. Se è indicato un <strong>costo in monete d'oro</strong> o l'oggetto viene <strong>consumato</strong>, devi possedere proprio quell'oggetto.</li>
              </ul>
              <div style="font-weight:700;color:#4ade80;margin-bottom:4px;">Magia del Patto &amp; Arcanum Mistico:</div>
              <p style="margin:0 0 10px 0;line-height:1.5;">Tutti gli slot incantesimo del Patto hanno lo stesso livello (scalano fino al 5° liv.) e si <strong>ricaricano al termine di una pausa breve o lunga</strong>. Gli incantesimi di 6°–9° livello tramite <em>Arcanum Mistico</em> si lanciano 1 volta per pausa lunga senza consumare slot.</p>
              <div style="font-weight:700;color:#60a5fa;margin-bottom:4px;">Come funzionano gli Slot Incantesimo &amp; la Concentrazione:</div>
              <p style="margin:0;line-height:1.5;">Ogni lancio con slot del Patto usa il livello dei tuoi slot del Patto (applicando automaticamente eventuali effetti di livello superiore). Gli incantesimi con <strong>Concentrazione</strong> richiedono concentrazione (max 1 attivo alla volta).</p>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">Trucchetti — Livello 0 (A volontà, 0 slot)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Deflagrazione Occulta (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: tiro per colpire a distanza con incantesimo che infligge <strong>1d10 danni da forza</strong>. <em>Slot/Livello superiore:</em> 2 raggi al 5° liv., 3 raggi all'11° liv., 4 raggi al 17° liv.</li>
                <li><strong>Raggio di Gelo (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: tiro per colpire a distanza con incantesimo; infligge <strong>1d8 danni da freddo</strong> e riduce la velocità di <strong>3 m</strong> fino all'inizio del tuo prossimo turno. <em>Slot/Livello superiore:</em> scala a <strong>2d8</strong> al 5° liv., <strong>3d8</strong> all'11° liv., <strong>4d8</strong> al 17° liv.</li>
                <li><strong>Prestidigitazione (Trasmutazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>3 m</strong> | Durata: <strong>Fino a 1 ora</strong> | Effetto: effetto magico minore e innocuo (scintilla, pulizia/sporco su 30 cm³, raffreddare/scaldare/insaporire cibo non vivente, piccolo simbolo o suono).</li>
                <li><strong>Illusione Minore (Illusione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>S, M</strong> (un po' di lana di pecora) | Gittata: <strong>9 m</strong> | Durata: <strong>1 minuto</strong> | Effetto: crea un suono o un'immagine statica di un oggetto entro un cubo di 1,5 m; indagine con Intelligenza rivela l'illusione.</li>
                <li><strong>Tocco di Morte / Tocco Gelido (Necromanzia):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>Trucchetto</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: mano spettrale infligge <strong>1d8 danni necrotici</strong> e impedisce al bersaglio di recuperare PF fino al tuo prossimo turno; scala ai livelli 5, 11 e 17.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">1° Livello (Consuma 1 slot del Patto)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Dardo Incantato (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: 3 dardi di energia radiosa che colpiscono automaticamente bersagli visibili entro gittata; ciascun dardo infligge <strong>1d4 + 1 danni da forza</strong>. <em>Slot superiori:</em> <strong>+1 dardo</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Armatura di Agathys (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S, M</strong> (una goccia d'acqua) | Gittata: <strong>Sé</strong> | Durata: <strong>1 ora</strong> | Effetto: ottieni <strong>5 PF temporanei</strong>; chi ti colpisce in mischia mentre li hai subisce <strong>5 danni da freddo</strong>. <em>Slot superiori:</em> <strong>+5 PF temporanei</strong> e <strong>+5 danni da freddo</strong> per livello di slot sopra il 1°.</li>
                <li><strong>Sortilegio / Maleficio (Ammaliamento):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>1° liv.</strong> | Componenti: <strong>V, S, M</strong> (occhio pietrificato di tritone) | Gittata: <strong>27 m</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: <strong>+1d6 danni necrotici</strong> extra ai tuoi attacchi contro il bersaglio e svantaggio su 1 caratteristica scelta; trasferibile con Azione Bonus a 0 PF.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">2° Livello (Consuma 1 slot del Patto)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Passo Velato (Evocazione):</strong> Tempo: <strong>1 Azione Bonus</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>Sé</strong> | Durata: <strong>Istantaneo</strong> | Effetto: ti teletrasporti fino a <strong>9 m</strong> in uno spazio libero visibile.</li>
                <li><strong>Oscurità (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, M</strong> (pelo di pipistrello e bitume/carbone) | Gittata: <strong>18 m</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: oscurità magica in una sfera di <strong>4,5 m di raggio</strong> che impedisce la scurovisione normale.</li>
                <li><strong>Raggio Rovente (Invocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: 3 raggi di fuoco; tiro per colpire a distanza con incantesimo per ciascuno, <strong>2d6 danni da fuoco</strong> a colpo. <em>Slot superiori:</em> <strong>+1 raggio</strong> per livello di slot sopra il 2°.</li>
                <li><strong>Blocca Persona (Ammaliamento):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>2° liv.</strong> | Componenti: <strong>V, S, M</strong> (piccolo pezzo di ferro dritto) | Gittata: <strong>18 m (Umanoide)</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: TS Saggezza fallito = <em>Paralizzato</em> (ripete TS a fine turno). <em>Slot superiori:</em> <strong>+1 umanoide</strong> per livello di slot sopra il 2°.</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">3° Livello (Consuma 1 slot del Patto)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Controincantesimo (Abiurazione):</strong> Tempo: <strong>1 Reazione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: interrompe un incantesimo lanciato entro 18 m (automatico se di livello ≤ slot usato; prova di incantatore con CD <code>10 + liv. incantesimo</code> se superiore).</li>
                <li><strong>Dissolvi Magie (Abiurazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>36 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: termina gli incantesimi di livello ≤ slot usato su un bersaglio; per quelli superiori prova di caratteristica con CD <code>10 + liv. incantesimo</code>.</li>
                <li><strong>Digiuno / Fame di Hadar (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>3° liv.</strong> | Componenti: <strong>V, S, M</strong> (tentacolo di piovra o di un'anguilla essiccata) | Gittata: <strong>45 m (sfera raggio 6 m)</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: oscurità pesante, terreno difficile; <strong>2d6 danni da freddo</strong> a inizio turno e <strong>2d6 danni acidi</strong> su TS Destrezza.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">4° Livello (Consuma 1 slot del Patto)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Porta Dimensionale (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V</strong> | Gittata: <strong>150 m</strong> | Durata: <strong>Istantaneo</strong> | Effetto: ti teletrasporti fino a <strong>150 m</strong> e puoi portare una creatura consenziente di taglia ≤ alla tua entro 1,5 m.</li>
                <li><strong>Tentacoli Neri di Evard (Evocazione):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>4° liv.</strong> | Componenti: <strong>V, S, M</strong> (pezzo di tentacolo di polpo/calamaro) | Gittata: <strong>27 m</strong> | Durata: <strong>Fino a 1 minuto (Concentrazione)</strong> | Effetto: quadrato di 6 m di terreno difficile e tentacoli; TS Destrezza o <strong>3d6 danni contundenti</strong> e condizione <em>Trattenuto</em>.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">5° Livello (Consuma 1 slot del Patto)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Trattenere Mostri (Ammaliamento):</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S, M</strong> (pelle, zanna o scaglia di mostro) | Gittata: <strong>27 m</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: TS Saggezza o il bersaglio resta paralizzato per la durata (ripete il TS alla fine di ogni turno). <em>Slot superiori:</em> <strong>+1 creatura</strong> per livello di slot sopra il 5°.</li>
                <li><strong>Scrutare (Divinazione):</strong> Tempo: <strong>10 minuti</strong> | Slot: <strong>5° liv.</strong> | Componenti: <strong>V, S, M</strong> (focus da 1.000 mo, es. specchio o sfera di cristallo) | Gittata: <strong>Illimitata (stesso piano)</strong> | Durata: <strong>Fino a 10 minuti (Concentrazione)</strong> | Effetto: osserva a distanza un bersaglio o luogo.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">Arcanum Mistico — 6° Livello (1/Riposo Lungo, 0 slot)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Evoca Immondo / Circolo di Morte:</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>6° liv. (Arcanum)</strong> | Componenti: <strong>V, S, M</strong> (polvere di gemma nera frantumata da 500 mo) | Gittata: <strong>45 m (raggio 18 m)</strong> | Durata: <strong>Istantaneo</strong> | Effetto: TS Costituzione dimezza <strong>8d8 danni necrotici</strong> nell'area.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">Arcanum Mistico — 7° Livello (1/Riposo Lungo, 0 slot)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Spostamento Planare:</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>7° liv. (Arcanum)</strong> | Componenti: <strong>V, S, M</strong> (asta biforcuta d'oro da 250 mo) | Gittata: <strong>Contatto</strong> | Durata: <strong>Istantaneo</strong> | Effetto: trasporta te e fino a 8 creature consenzienti verso un altro piano di esistenza.</li>
              </ul>
            </div>

            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;margin-bottom:12px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">Arcanum Mistico — 8° Livello (1/Riposo Lungo, 0 slot)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Dominare Mostri:</strong> Tempo: <strong>1 Azione</strong> | Slot: <strong>8° liv. (Arcanum)</strong> | Componenti: <strong>V, S</strong> | Gittata: <strong>18 m</strong> | Durata: <strong>Fino a 1 ora (Concentrazione)</strong> | Effetto: controllo mentale su qualsiasi tipo di creatura (ripete TS Saggezza quando subisce danni).</li>
              </ul>
            </div>
        
            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:12px 14px;">
              <div style="font-weight:700;color:#60a5fa;margin-bottom:6px;">Arcanum Mistico — 9° Livello (1/Riposo Lungo, 0 slot)</div>
              <ul style="margin:0 0 0 18px;line-height:1.55;">
                <li><strong>Previsione / Lungimiranza:</strong> Tempo: <strong>1 minuto</strong> | Slot: <strong>9° liv. (Arcanum)</strong> | Componenti: <strong>V, S, M</strong> (piuma di colibrì) | Gittata: <strong>Contatto</strong> | Durata: <strong>8 ore</strong> | Effetto: Vantaggio a tiri per colpire, prove e TS; svantaggio contro di te.</li>
              </ul>
            </div>
          `
          },

        {
            id: "vantaggi",
            titolo: "Patroni & Doni del Patto (Sottoclassi)",
            html: `<div style="display:grid; gap:8px; font-size:12px; color:#ddd; line-height:1.45;">
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff7675;">1. L'Immondo (Fiend):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <i>Benedizione del Male Oscuro</i> — riducendo a 0 PF una creatura ostile ottieni <b>Mod. Carisma + livello da Warlock PF Temporanei</b>.</li>
                        <li><b>Liv. 6:</b> <i>Fortuna degli Inferi</i> — 1 volta per Riposo Breve, aggiungi <b>1d10</b> a una prova di caratteristica o a un TS.</li>
                        <li><b>Liv. 10:</b> <i>Resilienza Demoniaca</i> — scegli 1 tipo di danno a cui ottieni Resistenza (cambiabile a ogni Riposo Lungo).</li>
                        <li><b>Liv. 14:</b> <i>Scagliare all'Inferno</i> — 1 volta per Riposo Lungo, al colpo bandisci temporaneamente il bersaglio (<b>10d10 danni psichici</b> se non è un Immondo).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#7bed9f;">2. L'Arcifata (Archfey):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <i>Presenza Fatata</i> — 1 volta per Riposo Breve, cono di 3 m: <i>Affascinato</i> o <i>Spaventato</i> su TS Saggezza.</li>
                        <li><b>Liv. 6:</b> <i>Fuga Nebbiosa</i> — 1 volta per Riposo Breve, Reazione quando subisci danni per diventare Invisibile e teletrasportarti fino a <b>18 m</b>.</li>
                        <li><b>Liv. 10:</b> <i>Difesa Mentale</i> — immunità ad <i>Affascinato</i>; se qualcuno tenta di affascinarti subisce danni psichici.</li>
                        <li><b>Liv. 14:</b> <i>Delirio</i> — 1 volta per Riposo Lungo, 1 bersaglio entro 18 m può essere <i>Affascinato</i> o <i>Spaventato</i> per 1 minuto (TS Saggezza).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#a29bfe;">3. Grande Antico:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <i>Risveglio della Mente</i> — telepatia unidirezionale fino a <b>9 m</b> con qualsiasi creatura visibile.</li>
                        <li><b>Liv. 6:</b> <i>Scudo Psichico</i> — Resistenza ai danni psichici e immunità alla lettura della mente.</li>
                        <li><b>Liv. 10:</b> <i>Velo Psichico</i> — con Azione rendi invisibile te stesso o un alleato (1/Riposo Lungo).</li>
                        <li><b>Liv. 14:</b> <i>Creare Thrall</i> — con Azione affascini e controlli mentalmente un umanoide incapacitato (1/Riposo Lungo).</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#66ccff;">4. Il Genio:</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 1:</b> <i>Recipiente del Genio</i> — focus/rifugio tascabile e <i>Ira del Genio</i> (<b>+Bonus di Competenza</b> danni elementali 1/turno).</li>
                        <li><b>Liv. 6:</b> <i>Santuario Vincolato</i> — puoi far entrare il gruppo nel tuo recipiente per un Riposo Breve di 10 minuti.</li>
                        <li><b>Liv. 10:</b> <i>Vendetta Elementale</i> — Resistenza al tipo di danno del tuo genio e condivisione parziale con gli alleati.</li>
                        <li><b>Liv. 14:</b> <i>Desiderio Limitato</i> — 1 volta per Riposo Lungo (1,5 giorni di ricarica) duplichi un incantesimo fino al 6° liv. senza componenti.</li>
                    </ul>
                </div>
                <div style="background:#181818; border:1px solid #444; border-radius:6px; padding:8px 10px;">
                    <b style="color:#ff9900;">5. Doni del Patto (Comuni a Liv. 3):</b>
                    <ul style="margin:4px 0 0 16px; padding:0;">
                        <li><b>Liv. 3 (Patto della Lama):</b> Arma del patto magica, evocabile o bandibile con Azione (usi Carisma se legato a supplica/esagono dedicato).</li>
                        <li><b>Liv. 3 (Patto della Catena):</b> Famiglio speciale potenziato (es. imp, quasit o pseudodrago) con comandi dedicati.</li>
                        <li><b>Liv. 3 (Patto del Tomo):</b> <b>3 trucchetti</b> di qualsiasi classe + rituali con il <i>Libro dei Segreti Antichi</i>.</li>
                    </ul>
                </div>
            </div>`
        },

        {
            id: "progressione",
            titolo: "Progressione Liv. 1–20",
            html: `<table style="width:100%; border-collapse:collapse; font-size:12px; color:#ddd;">
                <thead>
                    <tr style="background:#262626; color:#ff9900; text-align:left;">
                        <th style="padding:6px; border:1px solid #444;">Liv.</th>
                        <th style="padding:6px; border:1px solid #444;">Comp.</th>
                        <th style="padding:6px; border:1px solid #444;">Privilegi</th>
                        <th style="padding:6px; border:1px solid #444;">Slot / Liv. / Suppliche</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding:5px; border:1px solid #333;">1°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Patronato Ultraterreno, Magia del Patto</td><td style="padding:5px; border:1px solid #333;">1 slot · 1° liv. · —</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">2°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Suppliche Occulte (2)</td><td style="padding:5px; border:1px solid #333;">2 slot · 1° liv. · 2 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">3°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Dono del Patto (Lama / Catena / Tomo)</td><td style="padding:5px; border:1px solid #333;">2 slot · 2° liv. · 2 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">4°</td><td style="padding:5px; border:1px solid #333;">+2</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">2 slot · 2° liv. · 2 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">5°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Supplica aggiuntiva (3)</td><td style="padding:5px; border:1px solid #333;">2 slot · 3° liv. · 3 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">6°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Privilegio Patronato Ultraterreno</td><td style="padding:5px; border:1px solid #333;">2 slot · 3° liv. · 3 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">7°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Supplica aggiuntiva (4)</td><td style="padding:5px; border:1px solid #333;">2 slot · 4° liv. · 4 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">8°</td><td style="padding:5px; border:1px solid #333;">+3</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">2 slot · 4° liv. · 4 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">9°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Supplica aggiuntiva (5)</td><td style="padding:5px; border:1px solid #333;">2 slot · 5° liv. · 5 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">10°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Privilegio Patronato Ultraterreno</td><td style="padding:5px; border:1px solid #333;">2 slot · 5° liv. · 5 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">11°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Arcanum Mistico (6° liv.)</td><td style="padding:5px; border:1px solid #333;">3 slot · 5° liv. · 5 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">12°</td><td style="padding:5px; border:1px solid #333;">+4</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento, Supplica (6)</td><td style="padding:5px; border:1px solid #333;">3 slot · 5° liv. · 6 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">13°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Arcanum Mistico (7° liv.)</td><td style="padding:5px; border:1px solid #333;">3 slot · 5° liv. · 6 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">14°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Privilegio Patronato Ultraterreno</td><td style="padding:5px; border:1px solid #333;">3 slot · 5° liv. · 6 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">15°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Arcanum Mistico (8° liv.), Supplica (7)</td><td style="padding:5px; border:1px solid #333;">3 slot · 5° liv. · 7 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">16°</td><td style="padding:5px; border:1px solid #333;">+5</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">3 slot · 5° liv. · 7 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">17°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Arcanum Mistico (9° liv.)</td><td style="padding:5px; border:1px solid #333;">4 slot · 5° liv. · 7 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">18°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Supplica aggiuntiva (8)</td><td style="padding:5px; border:1px solid #333;">4 slot · 5° liv. · 8 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">19°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Aumento Punteggi / Talento</td><td style="padding:5px; border:1px solid #333;">4 slot · 5° liv. · 8 suppliche</td></tr>
                    <tr><td style="padding:5px; border:1px solid #333;">20°</td><td style="padding:5px; border:1px solid #333;">+6</td><td style="padding:5px; border:1px solid #333;">Padronanza Magica (recupera slot in 1 min, 1/RL)</td><td style="padding:5px; border:1px solid #333;">4 slot · 5° liv. · 8 suppliche</td></tr>
                </tbody>
            </table>`
        }
    ]
};

const zonaAttivaPerClasse = {};

function ottieniSezioniClasse(classe) {
    if (SEZIONI_CLASSE_CUSTOM[classe]) {
        return SEZIONI_CLASSE_CUSTOM[classe];
    }
    return [
        { id: "generali", titolo: "Regole Generali", html: `<p style="margin:0; font-size:12px; color:#ccc;">Panoramica e regole base della classe <b>${classe}</b>.</p>` },
        { id: "trucchetti", titolo: "Trucchetti (0 Slot)", html: `<p style="margin:0; font-size:12px; color:#ccc;">Trucchetti a volontà (0 slot incantesimo) disponibili per <b>${classe}</b>.</p>` },
        { id: "incantesimi", titolo: "Incantesimi", html: `<p style="margin:0; font-size:12px; color:#ccc;">Lista incantesimi e slot per livello per <b>${classe}</b>.</p>` },
        { id: "vantaggi", titolo: "Vantaggi", html: `<p style="margin:0; font-size:12px; color:#ccc;">Privilegi, sottoclassi e capacità speciali di <b>${classe}</b>.</p>` },
        { id: "progressione", titolo: "Progressione Liv. 1–20", html: zonaProgressioneGenericaHtml(classe) }
    ];
}

function creaCardAbilita(abilita) {
    const card = document.createElement("div");
    card.className = "abilita-card";

    const badgeText = abilita.categoria === "razza"
        ? `Razza: ${abilita.tipo}`
        : `${abilita.tipo} - Liv. ${abilita.livello}`;

    card.innerHTML = `
        <div class="abilita-header">
            <span class="abilita-nome">${abilita.nome}</span>
            <span class="abilita-badge">${badgeText}</span>
        </div>
        <p class="abilita-desc">${abilita.descrizione}</p>
    `;
    return card;
}

function creaBloccoZonaClasse(classe, abilitaClasse, filtroLivello, ricerca) {
    const sezioni = ottieniSezioniClasse(classe);
    if (!zonaAttivaPerClasse[classe]) {
        zonaAttivaPerClasse[classe] = sezioni[0].id;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "classe-zone-block";

    const topBar = document.createElement("div");
    topBar.className = "classe-zone-topbar";

    const titoloClasse = document.createElement("h4");
    titoloClasse.textContent = classe;

    const tabsContainer = document.createElement("div");
    tabsContainer.className = "classe-zone-tabs";

    const contentBox = document.createElement("div");
    contentBox.className = "classe-zone-content";

    const renderZonaContenuto = (zonaId) => {
        zonaAttivaPerClasse[classe] = zonaId;
        contentBox.innerHTML = "";

        Array.from(tabsContainer.children).forEach(btn => {
            btn.classList.toggle("is-active", btn.dataset.zonaId === zonaId);
        });

        const sezioneSelezionata = sezioni.find(s => s.id === zonaId) || sezioni[0];
        const infoHtml = document.createElement("div");
        infoHtml.innerHTML = sezioneSelezionata.html;
        contentBox.appendChild(infoHtml);

        const abilitaFiltrateZona = abilitaClasse.filter(ab => {
            const matchLiv = !filtroLivello || ab.livello === parseInt(filtroLivello, 10);
            const matchTesto = !ricerca ||
                ab.nome.toLowerCase().includes(ricerca) ||
                ab.descrizione.toLowerCase().includes(ricerca);
            if (!matchLiv || !matchTesto) return false;

            const nomeLower = ab.nome.toLowerCase();
            const descLower = ab.descrizione.toLowerCase();
            const isIncantesimo =
                nomeLower.includes("incantesim") ||
                nomeLower.includes("palla di fuoco") ||
                /\b[1-9]\s*°?\s*slot\b/.test(descLower) ||
                descLower.includes("slot incantesimo");

            if (zonaId === "trucchetti") return descLower.includes("trucchett");
            if (zonaId === "incantesimi") return isIncantesimo;
            if (zonaId === "vantaggi") return !isIncantesimo;
            return true;
        });

        if (abilitaFiltrateZona.length > 0) {
            const subTitle = document.createElement("div");
            subTitle.className = "abilita-collegate-titolo";
            subTitle.textContent = "Privilegi e voci collegate in archivio:";
            contentBox.appendChild(subTitle);

            const cardsGrid = document.createElement("div");
            cardsGrid.className = "abilita-grid";
            abilitaFiltrateZona.forEach(ab => cardsGrid.appendChild(creaCardAbilita(ab)));
            contentBox.appendChild(cardsGrid);
        }
    };

    sezioni.forEach(sez => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "zona-tab";
        btn.textContent = sez.titolo;
        btn.dataset.zonaId = sez.id;
        btn.addEventListener("click", () => renderZonaContenuto(sez.id));
        tabsContainer.appendChild(btn);
    });

    topBar.appendChild(titoloClasse);
    topBar.appendChild(tabsContainer);
    wrapper.appendChild(topBar);
    wrapper.appendChild(contentBox);

    renderZonaContenuto(zonaAttivaPerClasse[classe]);
    return wrapper;
}

export function initAbilitaScreen() {
    const ricercaInput = document.getElementById("ricerca-abilita");
    const ricercaClasseInput = document.getElementById("ricerca-classe-abilita");
    const ricercaRazzaInput = document.getElementById("ricerca-razza-abilita");
    const filtroTipo = document.getElementById("filtro-tipo-abilita");
    const filtroLivello = document.getElementById("filtro-livello-abilita");
    const listaContainer = document.getElementById("lista-abilita-container");

    if (!listaContainer) return;

    function aggiornaOpzioniTipo() {
        if (!filtroTipo) return;
        const valorePrecedente = filtroTipo.value;

        const classiExtra = databaseAbilita
            .filter(a => a.categoria === "classe")
            .map(a => a.tipo)
            .filter(t => !ORDINE_CLASSI.includes(t));

        const tutteLeClassi = [...ORDINE_CLASSI, ...new Set(classiExtra)];
        const razze = [...new Set(databaseAbilita.filter(a => a.categoria === "razza").map(a => a.tipo))];

        filtroTipo.innerHTML = "";

        const optTutte = document.createElement("option");
        optTutte.value = "tutte";
        optTutte.textContent = "Tutte le Classi e Razze";
        filtroTipo.appendChild(optTutte);

        const grpClassi = document.createElement("optgroup");
        grpClassi.label = `Classi (${tutteLeClassi.length})`;
        tutteLeClassi.forEach(classe => {
            const opt = document.createElement("option");
            opt.value = `classe:${classe}`;
            opt.textContent = `Classe: ${classe}`;
            grpClassi.appendChild(opt);
        });
        filtroTipo.appendChild(grpClassi);

        const grpRazze = document.createElement("optgroup");
        grpRazze.label = `Razze (${razze.length})`;
        razze.forEach(razza => {
            const opt = document.createElement("option");
            opt.value = `razza:${razza}`;
            opt.textContent = `Razza: ${razza}`;
            grpRazze.appendChild(opt);
        });
        filtroTipo.appendChild(grpRazze);

        if ([...filtroTipo.options].some(o => o.value === valorePrecedente)) {
            filtroTipo.value = valorePrecedente;
        } else {
            filtroTipo.value = "tutte";
        }
    }

    function renderAbilita() {
        const ricerca = ricercaInput ? ricercaInput.value.trim().toLowerCase() : "";
        const filtroClasseTesto = ricercaClasseInput ? ricercaClasseInput.value.trim().toLowerCase() : "";
        const filtroRazzaTesto = ricercaRazzaInput ? ricercaRazzaInput.value.trim().toLowerCase() : "";
        const tipoSelezionato = filtroTipo ? filtroTipo.value : "tutte";
        const livello = filtroLivello ? filtroLivello.value : "";

        listaContainer.innerHTML = "";

        const classiExtra = databaseAbilita
            .filter(a => a.categoria === "classe")
            .map(a => a.tipo)
            .filter(t => !ORDINE_CLASSI.includes(t));
        const tutteLeClassi = [...ORDINE_CLASSI, ...new Set(classiExtra)];
        const tutteLeRazze = [...new Set(databaseAbilita.filter(a => a.categoria === "razza").map(a => a.tipo))];

        let classiDaMostrare = [];
        let mostraRazze = false;
        let razzaSpecifica = null;

        if (tipoSelezionato === "tutte") {
            classiDaMostrare = tutteLeClassi;
            mostraRazze = true;
        } else if (tipoSelezionato.startsWith("classe:")) {
            classiDaMostrare = [tipoSelezionato.replace("classe:", "")];
            mostraRazze = false;
        } else if (tipoSelezionato.startsWith("razza:")) {
            classiDaMostrare = [];
            mostraRazze = true;
            razzaSpecifica = tipoSelezionato.replace("razza:", "");
        }

        // Se scrivi nella barra Classe, nasconde le razze (a meno che tu non stia filtrando anche una razza)
        if (filtroClasseTesto && !filtroRazzaTesto && !razzaSpecifica) {
            mostraRazze = false;
        }
        classiDaMostrare = classiDaMostrare.filter(c => !filtroClasseTesto || c.toLowerCase().includes(filtroClasseTesto));

        // Se scrivi nella barra Razza, nasconde le classi (a meno che tu non stia filtrando anche una classe)
        if (filtroRazzaTesto && !filtroClasseTesto && tipoSelezionato === "tutte") {
            classiDaMostrare = [];
            mostraRazze = true;
        }

        let elementiRenderizzati = 0;

        if (classiDaMostrare.length > 0) {
            const titoloSezioneClassi = document.createElement("h3");
            titoloSezioneClassi.className = "abilita-categoria-titolo";
            titoloSezioneClassi.textContent = "Classi (Zone: Regole Generali, Trucchetti, Incantesimi, Vantaggi, Progressione)";
            listaContainer.appendChild(titoloSezioneClassi);

            classiDaMostrare.forEach(classe => {
                const abilitaClasse = databaseAbilita.filter(
                    a => a.categoria === "classe" && a.tipo === classe
                );
                const bloccoClasse = creaBloccoZonaClasse(classe, abilitaClasse, livello, ricerca);
                listaContainer.appendChild(bloccoClasse);
                elementiRenderizzati++;
            });
        }

        if (mostraRazze) {
            const razzeMatch = tutteLeRazze.filter(r => {
                if (razzaSpecifica && r !== razzaSpecifica) return false;
                if (filtroRazzaTesto && !r.toLowerCase().includes(filtroRazzaTesto)) return false;
                return true;
            });

            const razzeFiltrate = databaseAbilita.filter(a => {
                if (a.categoria !== "razza") return false;
                if (!razzeMatch.includes(a.tipo)) return false;
                if (livello && a.livello !== parseInt(livello, 10)) return false;
                if (ricerca && !a.nome.toLowerCase().includes(ricerca) && !a.descrizione.toLowerCase().includes(ricerca)) {
                    return false;
                }
                return true;
            });

            if (razzeFiltrate.length > 0) {
                const titoloSezioneRazze = document.createElement("h3");
                titoloSezioneRazze.className = "abilita-categoria-titolo";
                titoloSezioneRazze.textContent = "Abilità Razziali";
                listaContainer.appendChild(titoloSezioneRazze);

                const gridRazze = document.createElement("div");
                gridRazze.className = "abilita-grid";
                razzeFiltrate.forEach(ab => gridRazze.appendChild(creaCardAbilita(ab)));
                listaContainer.appendChild(gridRazze);
                elementiRenderizzati += razzeFiltrate.length;
            }
        }

        if (elementiRenderizzati === 0) {
            listaContainer.innerHTML = '<p class="nessun-risultato">Nessuna abilità trovata con i filtri selezionati.</p>';
        }
    }

    aggiornaOpzioniTipo();

    [
        [ricercaInput, "input"],
        [ricercaClasseInput, "input"],
        [ricercaRazzaInput, "input"],
        [filtroTipo, "change"],
        [filtroLivello, "change"]
    ].forEach(([el, evt]) => {
        if (el && !el.dataset.bound) {
            el.dataset.bound = "1";
            el.addEventListener(evt, renderAbilita);
        }
    });

    renderAbilita();
}
function chiudiSchermataAbilita() {
    const modale =
        document.getElementById("modal-abilita") ||
        document.getElementById("abilita-screen") ||
        document.getElementById("screen-abilita");

    if (modale) {
        modale.style.display = "none";
    }

    const gioco = document.getElementById("gioco-screen");
    if (gioco) {
        gioco.style.display = "block";
    }
}
export function apriSchermataAbilita(isMaster = false) {
    const modale =
        document.getElementById("modal-abilita") ||
        document.getElementById("abilita-screen") ||
        document.getElementById("screen-abilita");

    if (modale) {
        modale.style.display = "block";
        modale.dataset.isMaster = String(Boolean(isMaster));
    }
    

    initAbilitaScreen();
}
document.addEventListener("click", (e) => {
    const btn = e.target.closest("#btnChiudiAbilita");
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();

    const modale =
        document.getElementById("modal-abilita") ||
        document.getElementById("abilita-screen") ||
        document.getElementById("screen-abilita");
    const gioco = document.getElementById("gioco-screen");

    if (modale) modale.style.setProperty("display", "none", "important");
    if (gioco) gioco.style.setProperty("display", "block", "important");
}, true);

