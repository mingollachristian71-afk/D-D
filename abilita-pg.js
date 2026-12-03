// abilita-pg.js - Gestisce le abilità di classi e razze in locale (zero letture Firebase all'apertura)

const STORAGE_KEY_SCHEDA_PG = "cache_scheda_pg_corrente";

// Popolabile liberamente con le abilità di classi e razze (incluse quelle dell'Artefice)
export const databaseAbilita = [
    // --- ABILITÀ DEL BARBARO ---
    { nome: "Furia", tipo: "Barbaro", categoria: "classe", descrizione: "Entra in una furia feroce: ottieni resistenza ai danni taglienti, contundenti e penetranti, vantaggio alle prove di Forza e bonus ai danni in mischia." },
    { nome: "Difesa Senza Armatura", tipo: "Barbaro", categoria: "classe", descrizione: "Quando non indossi armature, la tua CA è 10 + modificatore di Destrezza + modificatore di Costituzione (puoi usare uno scudo)." },
    { nome: "Attacco Irruento", tipo: "Barbaro", categoria: "classe", descrizione: "Ottieni vantaggio ai tiri per colpire in mischia basati su Forza nel tuo turno, ma i tiri contro di te hanno vantaggio." },
    { nome: "Pericolo Scampato", tipo: "Barbaro", categoria: "classe", descrizione: "Ottieni vantaggio ai tiri salvezza di Destrezza contro effetti che puoi vedere (se non sei accecato, stordito o assordato)." },
    { nome: "Cammino Primitivo", tipo: "Barbaro", categoria: "classe", descrizione: "Scegli una sottoclasse (es. Berserker o Totem Guerriero) che plasma la natura della tua furia." },
    { nome: "Incremento Caratteristica (Barbaro)", tipo: "Barbaro", categoria: "classe", descrizione: "Aumenta i punteggi di caratteristica o ottieni un talento (ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Attacco Extra", tipo: "Barbaro", categoria: "classe", descrizione: "Puoi attaccare due volte, anziché una, quando effettui l'azione di Attacco nel tuo turno." },
    { nome: "Movimento Veloce", tipo: "Barbaro", categoria: "classe", descrizione: "La tua velocità di movimento aumenta di 3 metri quando non indossi un'armatura pesante." },
    { nome: "Istinto Ferale", tipo: "Barbaro", categoria: "classe", descrizione: "Ottieni vantaggio ai tiri di Iniziativa e puoi agire nel primo turno anche se sorpreso, purché entri in furia." },
    { nome: "Critico Brutale", tipo: "Barbaro", categoria: "classe", descrizione: "Aggiungi dadi extra per i danni dell'arma quando metti a segno un colpo critico in mischia (da 1 a 3 dadi in base al livello)." },
    { nome: "Irremovibile", tipo: "Barbaro", categoria: "classe", descrizione: "Se scendi a 0 PF in furia puoi superare un TS di Costituzione per scendere a 1 PF anziché cadere privo di sensi." },
    { nome: "Furia Persistente", tipo: "Barbaro", categoria: "classe", descrizione: "La tua furia termina solo se cadi privo di sensi o se decidi tu stesso di interromperla." },
    { nome: "Potenza Vigorosa", tipo: "Barbaro", categoria: "classe", descrizione: "Se il totale di una tua prova di Forza è inferiore al tuo punteggio di Forza, puoi usare quel punteggio." },
    { nome: "Campione Primordiale", tipo: "Barbaro", categoria: "classe", descrizione: "I tuoi punteggi di Forza e Costituzione aumentano di 4 e il loro limite massimo passa da 20 a 24." },

    // --- REGOLE GENERALI E COMPETENZE DELL'ARTEFICE ---
    { nome: "Regole Generali Artefice — Lancio, CD e Attacco", tipo: "Artefice", categoria: "regole", descrizione: "Caratteristica da incantatore: Intelligenza. CD Tiro Salvezza = 8 + Bonus Competenza + Mod. INT. Bonus Attacco con Incantesimo = Bonus Competenza + Mod. INT. Incantesimi preparati = Mod. INT + floor(Livello Artefice / 2) (min. 1), più quelli sempre preparati della sottoclasse (cambio lista a fine Riposo Lungo). Concentrazione: 1 incantesimo attivo alla volta; Rituali: +10 minuti senza slot." },
    { nome: "Regole Generali Artefice — Focus Arcano", tipo: "Artefice", categoria: "regole", descrizione: "Puoi usare strumenti da artigiano in cui sei competente o un focus arcano come fulcro per gli incantesimi da Artefice, sostituendo le componenti materiali senza costo né consumo (e aggiungendo bonus ai danni con privilegi dedicati)." },
    { nome: "Regole Generali Artefice — Infusioni e Sintonia", tipo: "Artefice", categoria: "regole", descrizione: "Le infusioni si applicano a oggetti non magici e restano attive finché non le rimuovi, superi il limite di oggetti infusi attivi o l'oggetto viene distrutto (1 infusione per oggetto). Limite base sintonia: 3 oggetti (4 al liv. 10, 5 al liv. 14, 6 al liv. 18)." },
    { nome: "Competenze di Base (Liv. 1)", tipo: "Artefice", categoria: "classe", descrizione: "Armature leggere, medie e scudi; armi semplici (più armi a distanza/da fuoco o leggere/precise se previsto dal tavolo); strumenti da ladro/artista o strumenti da artigiano + 1 strumento da artigiano extra; TS Costituzione e Intelligenza; 2 abilità tra Arcano, Storia, Indagare, Medicina, Percezione, Furtività e Rapidità di Mano." },

    // --- PROGRESSIONE LIVELLO PER LIVELLO (1–20) DELL'ARTEFICE ---
    { nome: "Magia degli Strumenti (Liv. 1)", tipo: "Artefice", categoria: "classe", descrizione: "Con 1 Azione e strumenti da artigiano competenti incanti fino a un numero di oggetti minuscoli non magici pari al Mod. INT (max attivi simultanei pari a Mod. INT, min. 1; durata 8 ore) per emettere luce, suoni registrati, odori/rumori o messaggi visivi/scritti." },
    { nome: "Incantesimi da Artefice (Liv. 1)", tipo: "Artefice", categoria: "classe", descrizione: "Usa l'Intelligenza come caratteristica da incantatore, conosce 2 trucchetti, prepara incantesimi giornalieri di 1° livello e può lanciare incantesimi con tag Rituale. Slot: 2 di 1° livello." },
    { nome: "Infusioni Oggetti (Liv. 2)", tipo: "Artefice", categoria: "classe", descrizione: "Impara 4 infusioni arcane su oggetti non magici e mantiene attivi fino a 2 oggetti infusi contemporaneamente (bonus numerici base +1). Slot: 2 di 1° livello." },
    { nome: "Specializzazione da Artefice (Liv. 3)", tipo: "Artefice", categoria: "classe", descrizione: "Sceglie la sottoclasse (Alchimista, Artigliere, Mastro di Ferri o Armaiolo), ottenendo incantesimi sempre preparati e la meccanica base di sottoclasse. Slot: 3 di 1° livello." },
    { nome: "Strumento Giusto per il Lavoro (Liv. 3)", tipo: "Artefice", categoria: "classe", descrizione: "Con 1 ora di lavoro crea magicamente un set completo di strumenti da artigiano a scelta." },
    { nome: "Incremento Caratteristica / Talento (Liv. 4)", tipo: "Artefice", categoria: "classe", descrizione: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento. Slot: 3 di 1° livello." },
    { nome: "Privilegio di Sottoclasse — 5° Livello (Liv. 5)", tipo: "Artefice", categoria: "classe", descrizione: "Sblocca il privilegio di 5° livello (Alchimia Magistrale, Focus d'Attacco Arcano con +1d8 ai danni da incantesimo, oppure Attacco Extra per Mastro di Ferri e Armaiolo). Slot: 4 di 1°, 2 di 2°." },
    { nome: "Maestria negli Strumenti (Liv. 6)", tipo: "Artefice", categoria: "classe", descrizione: "Raddoppia il bonus di competenza per le prove di caratteristica effettuate usando uno strumento in cui sei competente." },
    { nome: "Infusioni Oggetti — 6° Livello (Liv. 6)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 6 le infusioni conosciute e a 3 gli oggetti infusi attivi contemporaneamente. Slot: 4 di 1°, 2 di 2°." },
    { nome: "Genio del Flash (Liv. 7)", tipo: "Artefice", categoria: "classe", descrizione: "Usa la Reazione per aggiungere il Mod. INT a una prova di caratteristica o a un tiro salvezza proprio o di una creatura entro 9 m (usi pari a Mod. INT per Riposo Lungo). Slot: 4 di 1°, 2 di 2°." },
    { nome: "Incremento Caratteristica / Talento (Liv. 8)", tipo: "Artefice", categoria: "classe", descrizione: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento. Slot: 4 di 1°, 3 di 2°." },
    { nome: "Privilegio di Sottoclasse — 9° Livello (Liv. 9)", tipo: "Artefice", categoria: "classe", descrizione: "Sblocca il potenziamento di 9° livello della sottoclasse scelta. Slot: 4 di 1°, 3 di 2°, 2 di 3°." },
    { nome: "Esperto negli Oggetti Magici (Liv. 10)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 4 il limite di oggetti magici sintonizzati; dimezza tempi e riduce a un quarto i costi in oro per creare oggetti magici comuni o non comuni." },
    { nome: "Trucchetti Conosciuti — 10° Livello (Liv. 10)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 3 i trucchetti conosciuti da Artefice." },
    { nome: "Infusioni Oggetti — 10° Livello (Liv. 10)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 8 le infusioni conosciute, a 4 gli oggetti infusi attivi e aumenta a +2 i bonus numerici delle infusioni base. Slot: 4 di 1°, 3 di 2°, 2 di 3°." },
    { nome: "Oggetto Infonde-Incantesimi (Liv. 11)", tipo: "Artefice", categoria: "classe", descrizione: "A fine Riposo Lungo immette un incantesimo da Artefice di 1° o 2° livello (1 Azione) in un'arma o focus arcano; chi impugna l'oggetto può lanciarlo con 1 Azione un numero di volte pari a 2 x Mod. INT. Slot: 4 di 1°, 3 di 2°, 3 di 3°." },
    { nome: "Incremento Caratteristica / Talento (Liv. 12)", tipo: "Artefice", categoria: "classe", descrizione: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento. Slot: 4 di 1°, 3 di 2°, 3 di 3°." },
    { nome: "Slot Incantesimo — 4° Livello (Liv. 13)", tipo: "Artefice", categoria: "classe", descrizione: "Sblocca gli slot di 4° livello: 4 slot di 1°, 3 di 2°, 3 di 3°, 1 di 4°." },
    { nome: "Maestro degli Oggetti Magici (Liv. 14)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 5 il limite di oggetti magici sintonizzati e ignora i requisiti di classe, razza, incantesimo e livello per sintonizzarli o usarli." },
    { nome: "Infusioni Oggetti — 14° Livello (Liv. 14)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 10 le infusioni conosciute e a 5 gli oggetti infusi attivi contemporaneamente. Slot: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4°." },
    { nome: "Privilegio di Sottoclasse — 15° Livello (Liv. 15)", tipo: "Artefice", categoria: "classe", descrizione: "Sblocca la capacità suprema di 15° livello della sottoclasse scelta. Slot: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4°." },
    { nome: "Incremento Caratteristica / Talento (Liv. 16)", tipo: "Artefice", categoria: "classe", descrizione: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento. Slot: 4 di 1°, 3 di 2°, 3 di 3°, 2 di 4°." },
    { nome: "Slot Incantesimo — 5° Livello (Liv. 17)", tipo: "Artefice", categoria: "classe", descrizione: "Sblocca gli slot di 5° livello e porta a 3 quelli di 4°: 4 slot di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5°." },
    { nome: "Padrone degli Oggetti Magici (Liv. 18)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 6 il limite di oggetti magici sintonizzati contemporaneamente." },
    { nome: "Infusioni Oggetti — 18° Livello (Liv. 18)", tipo: "Artefice", categoria: "classe", descrizione: "Porta a 12 le infusioni conosciute e a 6 gli oggetti infusi attivi contemporaneamente. Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 1 di 5°." },
    { nome: "Incremento Caratteristica / Talento (Liv. 19)", tipo: "Artefice", categoria: "classe", descrizione: "+2 a una caratteristica, +1 a due caratteristiche oppure 1 Talento. Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°." },
    { nome: "Anima dell'Artificio (Liv. 20)", tipo: "Artefice", categoria: "classe", descrizione: "Ottiene +1 a tutti i Tiri Salvezza per ogni oggetto magico sintonizzato (fino a +6) e può usare la Reazione per porre fine a 1 infusione scendendo a 1 PF anziché a 0. Slot: 4 di 1°, 3 di 2°, 3 di 3°, 3 di 4°, 2 di 5°." },

    // --- SOTTOCLASSI DELL'ARTEFICE ---
    { nome: "Sottoclasse: Alchimista (Liv. 3)", tipo: "Artefice", categoria: "classe", descrizione: "Strumenti da alchimista. Incantesimi sempre preparati (es. Cura Ferite, Ristorare Inferiore). A fine Riposo Lungo crea 1 elisir gratis (extra con 1 slot qualsiasi; durano fino al prossimo Riposo Lungo, effetto attivo 1 min / 10 min / 1 ora): 1 Guarigione (2d4 + Mod. INT PF), 2 Rapidità (+3 m velocità, 1 min), 3 Resilienza (+1 CA, 10 min/1 min), 4 Audacia (+1d4 a colpire e TS, 1 min), 5 Volo (volo 3 m, 10 min), 6 Trasformazione (2d6 + Mod. INT PF temp., 1 ora)." },
    { nome: "Alchimia Magistrale (Alchimista, Liv. 5)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, aggiunge Mod. INT ai danni o cure di incantesimi con danni da fuoco/acido/veleno/necrotici o cure PF quando usa uno strumento/elisir proprio." },
    { nome: "Potenziamento Elisir & Resistenze (Alchimista, Liv. 9)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, potenzia gli elisir (+1d4 o +2d4 cure/PF temp. oppure +1 CA/velocità/bonus, durate invariate) e concede resistenza a 2 tipi di danno alchemico (es. acido e veleno)." },
    { nome: "Maestria Alchemica Suprema (Alchimista, Liv. 15)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, applica doppi effetti su 1 elisir (durata normale dell'elisir) oppure lancia Cura Ferite o Ristorare Inferiore senza slot Mod. INT volte (min. 1) per Riposo Lungo." },
    { nome: "Sottoclasse: Artigliere (Liv. 3)", tipo: "Artefice", categoria: "classe", descrizione: "Strumenti da falegname o fabbro. Incantesimi sempre preparati (es. Onde d'Urto/Scudo e Raggio Rovente/Frantumare). Con 1 Azione schiera 1 Cannone Arcano (Piccolo/Minuscolo, CA 18, PF = 5 x liv. Artefice, immune veleno/psichici; 1 gratis a fine Riposo Lungo, poi 1 slot qualsiasi; dura 1 ora). Con Azione Bonus attiva: Lanciafiamme (cono/linea 4,5 m, 2d8 fuoco, TS Des dimezza), Balista (attacco 36 m, 2d8 forza + spinta 1,5 m) o Protettore (1d8 + Mod. INT PF temp. entro 3 m)." },
    { nome: "Focus d'Attacco Arcano (Artigliere, Liv. 5)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, usa arma/bastone/strumento come focus e aggiunge 1d8 ai danni da incantesimo dell'Artefice lanciati tramite esso." },
    { nome: "Cannone Potenziato & Detonazione (Artigliere, Liv. 9)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, il Cannone fa 2d8 danni extra o +2d8 PF temp. extra (stesse durate) e con 1 Azione può esplodere (distruggendolo) per 3d6 danni da forza in raggio 6 m (TS Des dimezza)." },
    { nome: "Doppio Cannone & Copertura (Artigliere, Liv. 15)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, schiera fino a 2 Cannoni Arcani contemporaneamente e concede mezza copertura (+2 CA e TS Des) agli alleati entro 3 m da un cannone attivo." },
    { nome: "Sottoclasse: Mastro di Ferri (Liv. 3)", tipo: "Artefice", categoria: "classe", descrizione: "Strumenti da fabbro. Incantesimi sempre preparati (es. Scudo, Marchio del Cacciatore/Eroismo, Marca del Castigo/Riscaldare il Metallo). Usa INT per colpire e danni con armi magiche. Crea con 1 Azione un Difensore d'Acciaio (Medio, CA 15, PF = 2 + Mod. INT + 5 x liv. Artefice, vel. 12 m; ricostruito gratis a fine Riposo Lungo o con 1 slot 1°+ e 1 Azione): attacco 1d8 + Mod. INT forza, Reazione per svantaggio su attacco entro 1,5 m; Riparare cura 2d6 + Mod. INT PF." },
    { nome: "Attacco Extra (Mastro di Ferri, Liv. 5)", tipo: "Artefice", categoria: "classe", descrizione: "Quando esegui l'azione di Attacco nel tuo turno, puoi effettuare 2 attacchi anziché 1 (senza costi di slot)." },
    { nome: "Difensore Potenziato (Mastro di Ferri, Liv. 9)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, gli attacchi del Difensore d'Acciaio infliggono +2d6 danni da forza extra e Riparare o Cura Ferite su di lui cura +2d8 + Mod. INT PF extra." },
    { nome: "Difensore Superiore (Mastro di Ferri, Liv. 15)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, il Difensore ottiene +2 CA e +2d8 PF aggiuntivi, e la sua Reazione infligge 1d8 + Mod. INT danni da forza all'attaccante quando impone svantaggio." },
    { nome: "Sottoclasse: Armaiolo (Liv. 3)", tipo: "Artefice", categoria: "classe", descrizione: "Strumenti da fabbro. Incantesimi sempre preparati (es. Dardo Incantato/Tuononda, Specchio Oscuro/Frantumare). Armatura arcana (1 Azione o fine riposo; indossabile/toglibile in 1 Azione, nessun requisito Forza, funge da Focus Arcano, usa INT per attacchi integrati; cambio modello a Riposo Breve/Lungo con strumenti da fabbro): Guardiano (Guanto Fulminante mischia 1,5 m per 1d8 + Mod. INT fulmine + svantaggio vs altri bersagli fino all'inizio del tuo prossimo turno; Campo Protettivo con Azione Bonus = livello Artefice PF temp., Mod. INT usi min. 1 per Riposo Lungo) o Infiltratore (Lanciatore di Fulmini 27/90 m per 1d6 + Mod. INT fulmine + +1d6 con vantaggio; +1,5 m velocità e vantaggio a Furtività)." },
    { nome: "Attacco Extra (Armaiolo, Liv. 5)", tipo: "Artefice", categoria: "classe", descrizione: "Quando esegui l'azione di Attacco nel tuo turno, puoi effettuare 2 attacchi anziché 1 (senza costi di slot)." },
    { nome: "Armatura Potenziata (Armaiolo, Liv. 9)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, danni base salgono a 2d8 (Guardiano) o 2d6 (Infiltratore) + Mod. INT, Campo Protettivo aggiunge +1d8 PF temp. e +1 uso per Riposo Lungo, velocità Infiltratore sale a +3 m." },
    { nome: "Armatura Perfetta (Armaiolo, Liv. 15)", tipo: "Artefice", categoria: "classe", descrizione: "Senza slot extra, +1d8 danni da fulmine agli attacchi dell'armatura, resistenza a danni da fulmine e da forza indossandola, e raddoppia gli usi per Riposo Lungo del Campo Protettivo." },

    // --- INFUSIONI CHIAVE DELL'ARTEFICE ---
    { nome: "Infusione: Arma Potenziata", tipo: "Artefice", categoria: "classe", descrizione: "Arma non magica; +1 a tiri per colpire e danni (+2 al liv. 10), diventa magica (nessun costo in slot)." },
    { nome: "Infusione: Difesa Potenziata", tipo: "Artefice", categoria: "classe", descrizione: "Armatura o scudo non magico; +1 alla CA (+2 al liv. 10) (nessun costo in slot)." },
    { nome: "Infusione: Focus Arcano Potenziato", tipo: "Artefice", categoria: "classe", descrizione: "Verga, bastone, bacchetta o focus dedicato; +1 ai tiri per colpire con incantesimi (+2 al liv. 10) e ignora la mezza copertura (nessun costo in slot)." },
    { nome: "Infusione: Repulsore di Scudo", tipo: "Artefice", categoria: "classe", descrizione: "Scudo non magico (sintonia); +1 alla CA (+2 al liv. 10) e 4 cariche (recupera 1d4 all'alba): Reazione quando colpito in mischia per spingere fino a 4,5 m (1 carica) o infliggere 2d6 danni da forza (1 carica)." },
    { nome: "Infusione: Stivali del Sentiero", tipo: "Artefice", categoria: "classe", descrizione: "Stivali non magici (sintonia); +3 m velocità camminata (+4,5 m dal liv. 10) e teletrasporto fino a 4,5 m come Azione Bonus (1 volta per Riposo Lungo; 2 volte dal liv. 10)." },
    { nome: "Infusione: Manto di Protezione", tipo: "Artefice", categoria: "classe", descrizione: "Mantello o cappa non magica (sintonia); +1 CA e +1 a tutti i Tiri Salvezza (+2 CA e +2 TS dal liv. 10)." },
    { nome: "Infusione: Riproduzione di Oggetto Magico", tipo: "Artefice", categoria: "classe", descrizione: "Oggetto comune/non comune non consumabile (es. Borsa Conservante o Occhiali da Vista Notturna): replica magica funzionante finché attiva (nessuno slot)." },

    // --- TRUCCHETTI E INCANTESIMI DELL'ARTEFICE ---
    { nome: "Trucchetto: Fiamma Sacra", tipo: "Artefice", categoria: "classe", descrizione: "1d8 danni radianti (TS Des per negare; ignora copertura); scala a 2d8 al liv. 5, 3d8 al liv. 11, 4d8 al liv. 17." },
    { nome: "Trucchetto: Fiotto d'Acido", tipo: "Artefice", categoria: "classe", descrizione: "1d6 danni da acido su 1 creatura o 2 entro 1,5 m tra loro (TS Des per negare); scala a 2d6 al liv. 5, 3d6 al liv. 11, 4d6 al liv. 17." },
    { nome: "Trucchetto: Dardo di Fuoco", tipo: "Artefice", categoria: "classe", descrizione: "1d10 danni da fuoco con tiro per colpire a distanza con incantesimo (può incendiare oggetti non indossati); scala a 2d10 al liv. 5, 3d10 al liv. 11, 4d10 al liv. 17." },
    { nome: "Trucchetto: Raggio di Gelo", tipo: "Artefice", categoria: "classe", descrizione: "1d8 danni da freddo con tiro per colpire a distanza con incantesimo + riduce velocità di 3 m fino al prossimo turno; scala a 2d8 al liv. 5, 3d8 al liv. 11, 4d8 al liv. 17." },
    { nome: "Trucchetto: Riparare / Prestidigitazione / Mano Magica / Guida", tipo: "Artefice", categoria: "classe", descrizione: "Nessun danno: Riparare ripara oggetti/costrutti/cannoni senza slot; Prestidigitazione effetti minori (max 30 cm); Mano Magica manipolazione a distanza; Guida (Concentrazione) +1d4 a una prova di caratteristica." },
    { nome: "Incantesimi 1° Livello (Artefice)", tipo: "Artefice", categoria: "classe", descrizione: "Cura Ferite: 1d8 + Mod. INT PF (+1d8/slot sup.). Dardo Incantato: 3 dardi da 1d4 + 1 forza (+1 dardo/slot sup.). Unto: area scivolosa (TS Des) o 2d4 fuoco se incendiato (nessun aumento). Identificare / Allarme / Scudo della Fede (+2 CA, Conc.) / Ritirata Strategica (Conc.) / Cavalcatura (nessun danno/aumento). Extra sottoclassi: Scudo (+5 CA reazione), Onde d'Urto (2d8 forza/tuono, +1d8/slot sup.), Tuononda (2d8 tuono, +1d8/slot sup.), Eroismo (Mod. INT PF temp./turno, Conc.), Marchio del Cacciatore (+1d6 danni, Conc.)." },
    { nome: "Incantesimi 2° Livello (Artefice)", tipo: "Artefice", categoria: "classe", descrizione: "Riscaldare il Metallo: 2d8 fuoco (Conc., TS Cos; +1d8/slot sup.). Frantumare: 3d8 tuono (TS Cos; +1d8/slot sup.). Raggio Rovente: fino a 3 raggi da 2d6 fuoco (+1 raggio/slot sup.). Ristorare Inferiore / Vedere Invisibilità / Invisibilità (Conc., +1 bersaglio/slot sup.). Extra sottoclassi: Specchio Oscuro (3 duplicati illusori, 1 min), Marca del Castigo (+2d6 radianti in mischia, Conc.)." },
    { nome: "Incantesimi 3° Livello (Artefice)", tipo: "Artefice", categoria: "classe", descrizione: "Palla di Fuoco: 8d6 fuoco raggio 6 m (TS Des; +1d6/slot sup.). Fulmine: 8d6 fulmine linea 30 m x 1,5 m (TS Des; +1d6/slot sup.). Dissolvi Magie / Glifo di Interdizione / Respirare sott'Acqua / Volare (Conc.)." },
    { nome: "Incantesimi 4° Livello (Artefice)", tipo: "Artefice", categoria: "classe", descrizione: "Scudo di Fuoco: 2d8 fuoco/freddo in mischia entro 1,5 m + resistenza opposta (+1d8/slot sup.). Fabbricare / Libertà di Movimento / Evoca Costrutto (Conc., scala secondo incantesimo)." },
    { nome: "Incantesimi 5° Livello (Artefice)", tipo: "Artefice", categoria: "classe", descrizione: "Animare Oggetti (Conc.): fino a 10 oggetti (Minuscoli 1d4+4, Piccoli 1d8+2, Medi 2d6+1, Grandi 2d12+0; +2 oggetti/slot sup. se accessibile). Ristorazione Maggiore / Creazione / Cerchio di Teletrasporto / Conoscenza delle Leggende." },

    // --- ALTRE CLASSI E RAZZE ---
    { nome: "Ispirazione Bardica", tipo: "Bardo", categoria: "classe", descrizione: "Ispira un alleato permettendogli di aggiungere un d6 a un tiro a sua scelta." },
    { nome: "Imposizione delle Mani", tipo: "Paladino", categoria: "classe", descrizione: "Riserva di potere curativo che guarisce ferite o rimuove malattie." },
    { nome: "Attacco Furtivo", tipo: "Ladro", categoria: "classe", descrizione: "Infliggi danni extra quando colpisci un nemico distratto o hai vantaggio." },
    { nome: "Palla di Fuoco", tipo: "Mago", categoria: "classe", descrizione: "Lancia una sfera infuocata che esplode nell'area bersaglio." },
    { nome: "Scurovisione", tipo: "Elfo", categoria: "razza", descrizione: "Puoi vedere nell'oscurità fioca come se fosse luce viva." },
    { nome: "Resistenza Nanica", tipo: "Nano", categoria: "razza", descrizione: "Vantaggio ai tiri salvezza contro il veleno e resistenza ai danni da veleno." },
    { nome: "Soffio di Ghiaccio", tipo: "Dragonide Bianco", categoria: "razza", descrizione: "Emetti un soffio congelante in un cono che infligge danni da freddo." }
];

let profiloPGCache = {
    classe: "",
    razza: "",
    varianteRazza: ""
};

export function impostaProfiloPGAbilita(datiScheda) {
    if (!datiScheda || typeof datiScheda !== "object") return;
    profiloPGCache = {
        classe: String(datiScheda.classe || "").trim(),
        razza: String(datiScheda.razza || "").trim(),
        varianteRazza: String(datiScheda.varianteRazza || "").trim()
    };
    try {
        localStorage.setItem(STORAGE_KEY_SCHEDA_PG, JSON.stringify(profiloPGCache));
    } catch (_) {}
}

function leggiProfiloPGDaMemoriaOLocale(opzioni = {}) {
    if (opzioni && (opzioni.classe || opzioni.razza || opzioni.varianteRazza)) {
        return {
            classe: String(opzioni.classe || profiloPGCache.classe || "").trim(),
            razza: String(opzioni.razza || profiloPGCache.razza || "").trim(),
            varianteRazza: String(opzioni.varianteRazza || profiloPGCache.varianteRazza || "").trim()
        };
    }

    if (profiloPGCache.classe || profiloPGCache.razza || profiloPGCache.varianteRazza) {
        return { ...profiloPGCache };
    }

    try {
        const raw = localStorage.getItem(STORAGE_KEY_SCHEDA_PG);
        if (raw) {
            const parsed = JSON.parse(raw);
            profiloPGCache = {
                classe: String(parsed.classe || "").trim(),
                razza: String(parsed.razza || "").trim(),
                varianteRazza: String(parsed.varianteRazza || "").trim()
            };
            return { ...profiloPGCache };
        }
    } catch (_) {}

    // Fallback su eventuali variabili globali già presenti in pagina
    const globalePG = window.datiPersonaggioCorrente || window.schedaPGCorrente || window.pgAttuale || {};
    return {
        classe: String(globalePG.classe || "").trim(),
        razza: String(globalePG.razza || "").trim(),
        varianteRazza: String(globalePG.varianteRazza || "").trim()
    };
}

function corrispondeProfiloPG(item, profilo) {
    const tipo = String(item.tipo || "").toLowerCase().trim();
    const categoria = String(item.categoria || "").toLowerCase().trim();

    const classePG = profilo.classe.toLowerCase().trim();
    const razzaPG = profilo.razza.toLowerCase().trim();
    const variantePG = profilo.varianteRazza.toLowerCase().trim();

    const matchClasse = classePG !== "" && tipo === classePG;
    const matchRazza =
        (razzaPG !== "" && tipo === razzaPG) ||
        (variantePG !== "" && tipo === variantePG);

    // Se la categoria è esplicita (incluso "regole" della propria classe), rispetta la corrispondenza
    if (categoria === "classe" || categoria === "regole") return matchClasse;
    if (categoria === "razza") return matchRazza;
    return matchClasse || matchRazza;
}

export function apriSchermataAbilita(isMaster = false, opzioni = {}) {
    const masterMode = Boolean(isMaster);
    const profiloPG = leggiProfiloPGDaMemoriaOLocale(opzioni);

    let modalAbilita = document.getElementById("modal-abilita");

    if (!modalAbilita) {
        modalAbilita = document.createElement("div");
        modalAbilita.id = "modal-abilita";
        modalAbilita.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; overflow-y: auto;
            font-family: sans-serif;
        `;
        document.body.appendChild(modalAbilita);
    }

    const baseDisponibili = masterMode
        ? databaseAbilita
        : databaseAbilita.filter(item => corrispondeProfiloPG(item, profiloPG));

    const badgeProfiloHtml = !masterMode
        ? `<div style="margin-bottom: 12px; font-size: 13px; color: #ccc; background: #2a2a2a; padding: 8px 12px; border-radius: 6px; border: 1px solid #444;">
               <b>Il tuo profilo:</b>
               <span style="color: #ffcc00;">Classe: ${profiloPG.classe || "Non impostata"}</span> •
               <span style="color: #66ccff;">Razza: ${profiloPG.razza || "Non impostata"}${profiloPG.varianteRazza ? ` (${profiloPG.varianteRazza})` : ""}</span>
           </div>`
        : "";

    const contenutoHTML = `
        ${badgeProfiloHtml}
        <div style="display: flex; gap: 16px; margin-bottom: 16px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 180px;">
                <label for="ricerca-classe" style="display: block; margin-bottom: 5px; color: #4da6ff; font-weight: bold;">Cerca Classe / Tag:</label>
                <input type="text" id="ricerca-classe" placeholder="${masterMode ? "Es. Barbaro, Artefice..." : (profiloPG.classe || "Es. Barbaro...")}" style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
            <div style="flex: 1; min-width: 180px;">
                <label for="ricerca-razza" style="display: block; margin-bottom: 5px; color: #4da6ff; font-weight: bold;">Cerca Razza / Tag:</label>
                <input type="text" id="ricerca-razza" placeholder="${masterMode ? "Es. Elfo, Nano, Dragonide Bianco..." : (profiloPG.razza || "Es. Elfo...")}" style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
            <div style="flex: 1.2; min-width: 200px;">
                <label for="ricerca-testo-abilita" style="display: block; margin-bottom: 5px; color: #ffcc00; font-weight: bold;">Cerca Nome o Descrizione:</label>
                <input type="text" id="ricerca-testo-abilita" placeholder="Es. Furia, Scurovisione, Infusioni, Regole..." style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
        </div>

        <div id="risultati-ricerca-libera"></div>
    `;

    modalAbilita.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
            <h2 style="margin: 0;">${masterMode ? "Database Globale Abilità (Master)" : "Le Tue Abilità (Classe e Razza)"}</h2>
            <button id="chiudi-abilita" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
        </div>
        <div style="margin-top: 15px;">
            ${contenutoHTML}
        </div>
    `;

    modalAbilita.style.display = "block";

    document.getElementById("chiudi-abilita").addEventListener("click", () => {
        modalAbilita.style.display = "none";
    });

    const contenitoreRisultati = document.getElementById("risultati-ricerca-libera");
    const inputClasse = document.getElementById("ricerca-classe");
    const inputRazza = document.getElementById("ricerca-razza");
    const inputTesto = document.getElementById("ricerca-testo-abilita");

    function renderizzaLista() {
        const testoClasse = (inputClasse?.value || "").toLowerCase().trim();
        const testoRazza = (inputRazza?.value || "").toLowerCase().trim();
        const testoLibero = (inputTesto?.value || "").toLowerCase().trim();

        const filtrati = baseDisponibili.filter(item => {
            const tipoItem = String(item.tipo || "").toLowerCase();
            const catItem = String(item.categoria || "").toLowerCase();
            const nomeItem = String(item.nome || "").toLowerCase();
            const descItem = String(item.descrizione || "").toLowerCase();

            let okClasseORazza = true;
            if (testoClasse !== "" || testoRazza !== "") {
                const matchC = testoClasse !== "" && tipoItem.includes(testoClasse);
                const matchR = testoRazza !== "" && tipoItem.includes(testoRazza);
                if (testoClasse !== "" && testoRazza !== "") {
                    okClasseORazza = matchC || matchR;
                } else if (testoClasse !== "") {
                    okClasseORazza = matchC;
                } else {
                    okClasseORazza = matchR;
                }
            }

            const okLibero =
                testoLibero === "" ||
                nomeItem.includes(testoLibero) ||
                descItem.includes(testoLibero) ||
                tipoItem.includes(testoLibero) ||
                catItem.includes(testoLibero);

            return okClasseORazza && okLibero;
        });

        if (filtrati.length === 0) {
            contenitoreRisultati.innerHTML = `
                <p style="color: #aaa; font-size: 14px;">
                    ${!masterMode && (!profiloPG.classe && !profiloPG.razza)
                        ? "Apri prima la tua Scheda Personaggio così il browser salva la tua Classe e Razza, oppure aggiungi abilità in abilita-pg.js."
                        : "Nessuna abilità trovata con i filtri attuali."}
                </p>
            `;
            return;
        }

        contenitoreRisultati.innerHTML = filtrati.map(item => {
            const isRegola = item.categoria === "regole";
            const badgeCategoria = item.categoria
                ? `<span style="font-size: 11px; color: ${isRegola ? "#7bed9f" : "#ffcc00"}; background: #333; border: 1px solid #555; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">${item.categoria}</span>`
                : "";
            const coloreBordo = isRegola ? "#7bed9f" : "#4da6ff";
            return `
                <div class="abilita-filtro-item" data-tipo="${String(item.tipo || "").toLowerCase()}" style="margin-bottom: 15px; background: #2a2a2a; padding: 12px; border-radius: 5px; border-left: 4px solid ${coloreBordo};">
                    <h3 style="margin: 0 0 5px 0;">
                        ${item.nome}
                        <span style="font-size: 12px; color: #fff; background: #444; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">${item.tipo}</span>
                        ${badgeCategoria}
                    </h3>
                    <p style="margin: 0;">${item.descrizione}</p>
                </div>
            `;
        }).join("");
    }

    inputClasse?.addEventListener("input", renderizzaLista);
    inputRazza?.addEventListener("input", renderizzaLista);
    inputTesto?.addEventListener("input", renderizzaLista);

    renderizzaLista();
}
