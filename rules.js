// rules.js - Gestisce la schermata delle regole, la ricerca per testo e il filtro per tag

const REGOLA_SEZIONI = [
    {
        titolo: "Iniziativa e Turni",
        tag: "combattimento",
        testo: `All'inizio di uno scontro, ogni partecipante tira 1d20 + Modificatore di Destrezza per stabilire l'ordine dei turni. In ogni round si agisce in ordine decrescente, dal risultato più alto al più basso. In caso di parità tra alleati decidono i giocatori tra loro; se il pareggio coinvolge dei nemici o un nemico, decide il Master.`
    },
    {
        titolo: "Struttura del Turno e Movimento",
        tag: "combattimento",
        testo: `Nel tuo turno puoi dividere il Movimento come preferisci (ad esempio prima e dopo l'azione) fino alla tua velocità base (es. 9 m). Il terreno difficile costa il doppio (2 m per 1 m percorso), alzarsi da Prono costa metà del tuo movimento e Scatto aggiunge un ulteriore movimento pari alla tua velocità attuale (con una azione Azione).

Hai a disposizione 1 Azione principale, 1 Azione Bonus (solo per azioni espressamente consentite come Azione Bonus da abilità, incantesimi, talenti, oggetti o regole dedicate—non per azioni standard generiche), 1 Reazione per round (si recupera all'inizio del tuo turno) e una semplice interazione gratuita con l'ambiente (come estrarre un'arma o aprire una porta non chiusa).`
    },
    {
        titolo: "Attacco d'Opportunità",
        tag: "combattimento",
        testo: `Se un nemico che puoi vedere esce volontariamente dalla tua portata in mischia (solitamente 1,5 m) muovendosi senza aver usato Disimpegno, puoi usare la tua Reazione per effettuare 1 singolo attacco in mischia contro di lui subito prima che lasci la portata.`
    },
    {
        titolo: "Azioni Principali Disponibili in Combattimento",
        tag: "combattimento",
        testo: `Durante il tuo turno puoi spendere la tua Azione per compiere una delle seguenti azioni:
- Attacco: effettui un attacco in mischia o a distanza con un'arma o senz'armi (o più attacchi, se hai la capacità Attacco Extra).
- Lanciare un Incantesimo / Potere: lanci un incantesimo o attivi un potere con tempo di lancio pari a 1 Azione.
- Scatto: ottieni un movimento aggiuntivo pari alla tua velocità attuale per il turno in corso.
- Disimpegno: il tuo movimento non provoca Attacchi d'Opportunità per il resto del turno attuale.
- Schivata: fino all'inizio del tuo prossimo turno, ogni tiro per colpire contro di te ha Svantaggio (se puoi vedere l'attaccante) e hai Vantaggio ai Tiri Salvezza su Destrezza. Perdi questo beneficio se vieni incapacitato o se la tua velocità scende a 0.
- Aiuto: assisti un alleato. Gli concedi Vantaggio alla sua prossima prova di caratteristica (se puoi aiutarlo concretamente) oppure al suo prossimo tiro per colpire contro un bersaglio entro 1,5 metri da te, purché l'attacco avvenga prima dell'inizio del tuo prossimo turno.
- Nascondersi: effettui una prova di Destrezza (Furtività) per provare a celarti (richiede copertura o oscurità/condizioni adeguate per non essere visto).
- Usare un Oggetto: attivi un oggetto, bevi una pozione o interagisci con un elemento che richiede più di una semplice interazione gratuita.`
    },
    {
        titolo: "Attacco e Danni",
        tag: "combattimento",
        testo: `Per effettuare un attacco, tiri 1d20 + Modificatore di Caratteristica + Bonus di Competenza (se sei competente con quell'arma o attacco) e confronti il risultato con la Classe Armatura (CA) del bersaglio. Di norma si usa Forza per gli attacchi in mischia e Destrezza per gli attacchi a distanza.
- Esito dell'attacco: se il totale eguaglia o supera la CA del bersaglio, l'attacco colpisce. Un 1 naturale sul d20 è sempre un fallimento automatico; un 20 naturale è un Colpo Critico, che colpisce sempre e permette di tirare due volte i dadi di danno dell'attacco (aggiungendo una sola volta il modificatore).
- Calcolo dei danni: quando colpisci, tiri i dadi di danno dell'arma o dell'abilità e aggiungi il relativo Modificatore di Caratteristica (gli incantesimi di solito non aggiungono il modificatore ai danni).`
    },
    {
        titolo: "Tiri Salvezza (TS)",
        tag: "combattimento",
        testo: `Quando un effetto, una trappola, un veleno o un incantesimo ti costringe a resistere a una minaccia improvvisa o come effetto nella descrizione di una incantesimo, effettui un Tiro Salvezza sulla caratteristica richiesta.
Formula: 1d20 + Modificatore di Caratteristica (aggiungi il Bonus di Competenza solo se sei competente nei Tiri Salvezza di quella caratteristica).

-Esito: se il totale eguaglia o supera la Classe di Difficoltà (CD) dell'effetto, il Tiro Salvezza riesce e ne eviti gli effetti o ne riduci l'impatto (ad esempio subendo danni dimezzati, secondo quanto indicato dalla descrizione dell'effetto). Se è inferiore, subisci l'effetto completo.
Competenza nei Tiri Salvezza per classe:
Barbaro: Forza, Costituzione
Bardo: Destrezza, Carisma
Chierico: Saggezza, Carisma
Druido: Intelligenza, Saggezza
Guerriero: Forza, Costituzione
Ladro: Destrezza, Intelligenza
Mago: Intelligenza, Saggezza
Monaco: Forza, Destrezza
Paladino: Saggezza, Carisma
Ramingo: Forza, Destrezza
Stregone: Costituzione, Carisma
Warlock: Saggezza, Carisma
Evocatore: Intelligenza, Saggezza
Oracolo: Costituzione, Forza`
    },
    {
        titolo: "Allineamento (Legale, Neutrale, Caotico — Buono, Neutrale, Malvagio)",
        tag: "ruolo",
        testo: `L'allineamento descrive in modo sintetico l'etica morale e l'attitudine verso l'ordine o la libertà di un personaggio o di una creatura. Non è una gabbia rigida: le azioni contano più dell'etichetta e il Master può far evolvere l'allineamento in base alle scelte in gioco.

Asse dell'ordine (leggi, tradizioni, gerarchie):
- Legale (L): rispetta codici, giuramenti, contratti o una struttura rigorosa (statale, militare, religiosa o personale).
- Neutrale (N): cerca un equilibrio pratico tra regole e libertà, adattandosi al contesto senza fanatismi.
- Caotico (C): privilegia autonomia, impulso e cambiamento, diffidando delle autorità imposte.

Asse morale (altruismo, interesse personale, crudeltà):
- Buono (B): protegge gli innocenti, riduce la sofferenza e antepone il bene comune al guadagno.
- Neutrale (N): bada soprattutto a sé, ai propri cari o all'equilibrio, senza cercare gratuitamente il male.
- Malvagio (M): persegue potere, profitto o dominio a spese degli altri, con scarso o nullo rimorso.

Le 9 combinazioni:
- Legale Buono: paladini della legge, giudici giusti, guardiani dell'onore.
- Neutrale Buono: benefattori pragmatici che fanno il bene anche aggirando regole ingiuste.
- Caotico Buono: ribelli altruisti, avventurieri dal cuore d'oro, spiriti liberi.
- Legale Neutrale: burocrati, soldati disciplinati, custodi di equilibri e patti.
- Neutrale Puro: osservatori, druidi o mercenari che scelgono caso per caso.
- Caotico Neutrale: imprevedibili, giocatori d'azzardo, anime libere legate solo a sé stesse.
- Legale Malvagio: tiranni, inquisitori spietati, sindacati che rispettano il codice interno.
- Neutrale Malvagio: opportunisti senza scrupoli, assassini a contratto, egoisti puri.
- Caotico Malvagio: distruttori, signori della guerra, creature guidate da furia o sadismo.

- Barbaro: spesso Caotico (Caotico Buono, Caotico Neutrale, Caotico Malvagio), legato all'istinto e alla furia.
- Bardo: spesso Caotico o Neutrale (Caotico Buono, Caotico Neutrale, Neutrale Buono), più libero e imprevedibile.
- Chierico: qualunque allineamento, spesso legato alla divinità o al dominio scelto (es. Legale Buono, Neutrale Buono, Legale Malvagio).
- Druido: tende al Neutrale (Neutrale Puro, Neutrale Buono, Caotico Neutrale) per via dell'equilibrio naturale.
- Guerriero: qualunque allineamento, con forte presenza di Legale Neutrale, Legale Buono o Neutrale.
- Ladro: spesso Caotico o Neutrale (Caotico Neutrale, Caotico Buono, Neutrale Malvagio), attento all'opportunità.
- Mago: qualunque allineamento, spesso Neutrale o Legale (Neutrale Puro, Legale Neutrale, Neutrale Malvagio) per studio e metodo.
- Monaco: tende al Legale (Legale Neutrale, Legale Buono, Legale Malvagio) per disciplina e codice.
- Paladino: tende al Legale o al Buono (Legale Buono, Neutrale Buono, Legale Neutrale), ma dipende dal Giuramento.
- Ranger: spesso Neutrale o Buono (Neutrale Buono, Neutrale Puro, Caotico Buono), legato al territorio.
- Stregone: qualunque allineamento, spesso Caotico o Neutrale (Caotico Neutrale, Caotico Buono, Neutrale Malvagio).
- Warlock: qualunque allineamento, spesso influenzato dal Patto (es. Neutrale, Caotico Neutrale, Legale Malvagio, Caotico Malvagio).
- Oracolo: tende al Legale o al Buono oppure a discrezione del tavolo.
- Evocatore: tende al Neutrale.`
    },
    {
        titolo: "Copertura",
        tag: "combattimento",
        testo: `Quando un ostacolo si frappone tra te e un attaccante (o l'origine di un effetto), ottieni un bonus difensivo alla CA e ai Tiri Salvezza su Destrezza. Se ci sono più ostacoli, i bonus non si sommano: si applica sempre e solo la copertura più alta.
- Copertura Minima (+2 CA e +2 TS Destrezza): l'ostacolo copre almeno un quarto del corpo (es. un muretto basso, mobili o un'altra creatura sulla linea di tiro).
- Copertura Moderata (+5 CA e +5 TS Destrezza): l'ostacolo copre circa metà del corpo (es. il tronco di un grande albero, una feritoia o una porta socchiusa).
- Copertura Totale: sei completamente nascosto dietro un ostacolo solido (es. un muro pieno) e non puoi essere bersagliato direttamente da attacchi o incantesimi. Gli effetti ad area possono comunque colpirti se il loro raggio aggira l'ostacolo.`
    },
    {
        titolo: "Vantaggio e Svantaggio",
        tag: "combattimento",
        testo: `Quando una regola, un incantesimo o una situazione ti concede Vantaggio o ti impone Svantaggio su un tiro per colpire, una prova di caratteristica o un Tiro Salvezza, applichi la modifica prima di tirare i dadi:
- Vantaggio: lanci 2d20 e tieni il risultato più alto (aggiungendo poi modificatori e bonus come di consueto).
- Svantaggio: lanci 2d20 e tieni il risultato più basso (aggiungendo poi modificatori e bonus come di consueto).
- Non cumulabili: più fonti di Vantaggio non fanno tirare più di 2d20; lo stesso vale per più fonti di Svantaggio.
- Annullamento: se una prova ha sia Vantaggio sia Svantaggio (a prescindere dal numero di fonti attive per ciascuno), i due effetti si annullano a vicenda e tiri 1d20 normale.`
    },
    {
        titolo: "Condizioni",
        tag: "combattimento",
        testo: `Le condizioni alterano le capacità di una creatura e durano finché non termina la loro durata o non viene rimosso l'effetto che le ha causate. Se una condizione ha una durata o una regola specifica sull'effetto, prevale sempre quanto indicato dalla fonte.
- Accecato: non puoi vedere e fallisci automaticamente qualsiasi prova di caratteristica che richieda la vista. I tiri per colpire contro di te hanno Vantaggio e i tuoi tiri per colpire hanno Svantaggio.
- Afferrato: la tua velocità diventa 0 e non puoi beneficiare di alcun bonus alla velocità. La condizione termina se chi ti afferra viene incapacitato o se un effetto ti allontana dalla sua portata.
- Affascinato: non puoi attaccare chi ti ha affascinato né bersagliarlo con effetti o capacità nocive. Chi ti ha affascinato ha Vantaggio alle prove di caratteristica per interagire socialmente con te.
- Atterrito (Spaventato): finché la fonte della paura è nel tuo campo visivo, hai Svantaggio alle prove di caratteristica e ai tiri per colpire, e non puoi avvicinarti volontariamente alla fonte.
- Incapacitato: non puoi compiere Azioni né Reazioni (e di norma nemmeno Azioni Bonus legate a un'azione).
- Incoscio: sei Incapacitato, lasci cadere ciò che tieni in mano e sei A Terra. La tua velocità diventa 0, fallisci automaticamente i Tiri Salvezza su Forza e Destrezza, i tiri per colpire contro di te hanno Vantaggio e qualsiasi attacco che ti colpisce da entro 1,5 m è un Colpo Critico automatico.
- Invisibile: non puoi essere visto senza l'aiuto della magia o di sensi speciali (come Percezione Cieca). Ai fini del nascondersi sei considerato pesantemente oscurato; i tuoi tiri per colpire hanno Vantaggio e i tiri per colpire contro di te hanno Svantaggio.
- Paralizzato: sei Incapacitato e non puoi muoverti né parlare. Fallisci automaticamente i Tiri Salvezza su Forza e Destrezza, i tiri per colpire contro di te hanno Vantaggio e qualsiasi attacco che ti colpisce da entro 1,5 m è un Colpo Critico automatico.
- Prono (A Terra): l'unica opzione di movimento che hai è strisciare (a meno che non ti alzi, spendendo metà del tuo movimento). Hai Svantaggio ai tuoi tiri per colpire. Un tiro per colpire contro di te ha Vantaggio se l'attaccante è entro 1,5 m, altrimenti ha Svantaggio.
- Stordito: sei Incapacitato, puoi muoverti solo barcollando/a fatica e puoi parlare solo a fatica. Fallisci automaticamente i Tiri Salvezza su Forza e Destrezza, mentre i tiri per colpire contro di te hanno Vantaggio.
- Trattenuto: la tua velocità diventa 0 e non puoi beneficiare di alcun bonus alla velocità. I tiri per colpire contro di te hanno Vantaggio, i tuoi tiri per colpire hanno Svantaggio e hai Svantaggio ai Tiri Salvezza su Destrezza.`
    },
    {
        titolo: "Regole Boss Finale (Leggendarie & Tana)",
        tag: "boss-finale",
        testo: `Le meccaniche del boss finale aumentano la minaccia e il ritmo dello scontro tramite azioni extra, resistenze ai tiri salvezza e pericoli legati alla tana.
- Azioni Leggendarie — Come funzionano: il boss dispone di un numero fisso di Azioni Leggendarie (di solito 3) che può spendere alla fine del turno di un'altra creatura, permettendogli di compiere azioni extra a discrezione del master.
- Azioni Leggendarie — Recupero: recupera tutte le Azioni Leggendarie spese all'inizio del proprio turno.
- Azioni Leggendarie — Regole chiave: può compiere una sola Azione Leggendaria alla volta, solo quando non è Incapacitato, e non può usarle all'inizio del proprio turno. Esempi tipici: Rilevare/Percepire (1 azione), Attacco (1–2 azioni), Movimento senza attacchi d'opportunità (1 azione) o un effetto/incantesimo potente (2–3 azioni).
- Resistenze Leggendarie — Effetto: se il boss fallisce un tiro salvezza, può scegliere di superarlo comunque.
- Resistenze Leggendarie — Cariche: ha un limite giornaliero o a combattimento (es. 3/giorno) e si ricarica al termine di un riposo lungo (o secondo la regola della campagna).
- Regole della Tana — Iniziativa 20: quando il boss combatte nella propria tana, a iniziativa 20 (perdendo eventuali parità) può attivare un effetto di tana, senza poter ripetere lo stesso effetto due round di fila.
- Regole della Tana — Esempi: tremore o caduta detriti con TS Destrezza, zone di oscurità o nebbia, evocazione di minion o elementali, alterazione del terreno oppure campi antimagia o pericoli ambientali.
- Regole della Tana — Effetti Regionali: modificano l'ambiente attorno alla tana (es. clima alterato, corruzione, allucinazioni lievi o pericoli ambientali) e svaniscono entro ore o giorni se il boss muore.`
    },
    {
        titolo: "Movimento e Viaggio",
        tag: "esplorazione",
        testo: `Durante l'esplorazione fuori dal combattimento, il gruppo sceglie un ritmo di marcia per viaggiare o esplorare. Se il gruppo è diviso o ha velocità diverse, il passo effettivo è determinato dalla creatura più lenta.
- Passo Veloce: copri più distanza nell'unità di tempo (di solito circa un terzo in più rispetto al passo normale), ma subisci -5 alla Percezione Passiva per l'attenzione ridotta all'ambiente.
- Passo Normale: velocità di viaggio standard senza penalità alla Percezione Passiva né bonus per muoversi in furtività.
- Passo Lento: velocità ridotta (di solito circa due terzi del normale), ma puoi muoverti in furtività e restare più attento a trappole, pericoli e tracce (senza subire il -5 tipico della fretta).`
    },
    {
        titolo: "Percezione e Investigazione",
        tag: "esplorazione",
        testo: `Per individuare oggetti nascosti, passaggi segreti, trappole, indizi durante l'esplorazione o prove abilità come arrampicarsi, rubare un oggetto, ecc... (a discrezione del master), effettui una prova di caratteristica (1d20 + Modificatore e Bonus di Competenza, se competente) con CD scelto dal master in base alla difficolta della prova e a quanto è competente il personaggio che la esegue.
- Percezione (Saggezza): indica quanto sei attento con i sensi (vista, udito, olfatto) a ciò che accade intorno a te, come un nemico nascosto, un rumore sospetto o un segnale d'allarme.
- Indagare / Investigazione (Intelligenza): indica la capacità di esaminare a fondo un luogo, un oggetto o un indizio, dedurre meccanismi o trappole e collegare informazioni.
- Valori Passivi: se non stai compiendo una ricerca attiva, il Master può usare il punteggio passivo (in genere 10 + Modificatore e Bonus di Competenza, se competente, più eventuali bonus o malus applicabili, come il -5 del Passo Veloce) per verificare se cogli un dettaglio spontaneamente.`
    },
    {
        titolo: "Gestione della Luce e della Visione",
        tag: "esplorazione",
        testo: `La luce determina come le creature percepiscono l'ambiente e i bersagli intorno a sé.
- Luce Viva: illuminazione piena e normale (come luce solare diretta, torce ben posizionate o lanterne). La maggior parte delle creature può vedere chiaramente senza penalità.
- Penombra (Luce Scura): crea Oscurità Leggera (come all'alba, al tramonto o ai margini della luce di una torcia). Le creature che fanno affidamento sulla vista subiscono Svantaggio alle prove di Saggezza (Percezione) basate sulla vista (e possono tentare di nascondersi più facilmente).
- Oscurità: buio totale e crea Oscurità Pesante (come di notte senza luna, in sotterranei chiusi o aree di buio magico). Una creatura in Oscurità Pesante o che guarda dentro di essa è trattata come Accecata ai fini della vista, salvo sensi speciali adeguati.
- Scurovisione: permette di vedere nell'oscurità non magica entro un raggio indicato (es. 18 m) come se ci fosse Penombra, e la Penombra come se fosse Luce Viva. Non permette di distinguere i colori nell'oscurità (solo tonalità di grigio) e non funziona nell'oscurità magica salvo indicazioni specifiche.
- Visione Vera: permette di vedere nell'oscurità normale e magica, individuare creature e oggetti invisibili, percepire automaticamente le illusioni visive e i relativi Tiri Salvezza, e scorgere la forma originale di mutaforma o creature trasformate magicamente.`
    },
    {
        titolo: "Riposo e Recupero",
        tag: "esplorazione",
        testo: `Durante l'esplorazione i personaggi hanno bisogno di fermarsi per recuperare energie, curarsi e gestire le scorte. Un riposo viene interrotto se si affronta almeno 1 ora di attività faticosa (come combattere, lanciare incantesimi offensivi/impegnativi o viaggiare a lungo).
- Riposo Breve: una pausa di almeno 1 ora dedicata ad attività leggere. Puoi spendere uno o più Dadi Vita per recuperare Punti Ferita (tirando il dado + modificatore di Costituzione per ciascuno) e ricaricare le abilità o risorse che si ripristinano a ogni riposo breve.
- Riposo Lungo: un periodo di almeno 8 ore (di cui almeno 6 ore di sonno o riposo profondo e il resto di attività leggere), concedibile al massimo una volta ogni 24 ore. Ripristina tutti i Punti Ferita massimi, recupera metà dei Dadi Vita totali (minimo 1 dado, arrotondato per difetto) e ricarica le risorse di classe e gli incantesimi esauriti.`
    },
    {
        titolo: "Slot e Risorse",
        tag: "incantesimi",
        testo: `L'utilizzo di incantesimi, rituali o capacità speciali consuma risorse dedicate del personaggio, come slot incantesimo, punti potere o usi limitati per riposo.
- Consumo e recupero: quando attivi un potere che richiede una risorsa, riduci il contatore corrispondente. Le risorse si ripristinano seguendo la regola dell'abilità o del potere (ad esempio a ogni Riposo Breve, a ogni Riposo Lungo o all'inizio del turno/combattimento).
- Lancio con slot di livello superiore: quando lanci un incantesimo usando uno slot incantesimo di livello più alto rispetto al suo livello base, l'incantesimo può ottenere effetti potenziati (più danni, più bersagli o durata maggiore), solo se la sua descrizione lo prevede.
- Trucchetti / Poteri base: gli incantesimi o le capacità minori a volontà (come i trucchetti) non consumano slot incantesimo e possono essere usati tutte le volte che vuoi.`
    },
    {
        titolo: "Componenti ed Esecuzione",
        tag: "incantesimi",
        testo: `L'attivazione di un incantesimo o di un potere richiede spesso uno o più tipi di componenti, indicati nella sua descrizione, e il rispetto del tempo di lancio previsto. Non puoi lanciare un potere se sei Incapacitato o se non puoi soddisfare le sue componenti.
- Verbali (V): richiedono di pronunciare formule, parole di potere o canti udibili. Non puoi soddisfare questa componente se sei Silenzato o impossibilitato a emettere suoni.
- Somatici (S): richiedono gesti precisi e fluidi con almeno una mano libera (o con la stessa mano usata per i componenti materiali, se la regola lo consente). Se hai entrambe le mani occupate o immobilizzate, non puoi compierli.
- Materiali (M): richiedono oggetti fisici, reagenti, una borsa delle componenti o un focus (arcano, divino o di classe). Se il potere indica un costo in monete o specifica che il componente viene consumato, devi possedere esattamente quell'oggetto.`
    },
    {
        titolo: "Concentrazione e Interruzione",
        tag: "incantesimi",
        testo: `Alcuni incantesimi e poteri richiedono Concentrazione per restare attivi per tutta la loro durata.
- Limite simultaneo: puoi mantenere attiva una sola Concentrazione alla volta. Se lanci o attivi un altro effetto che richiede Concentrazione, l'effetto precedente termina subito.
- Danni e CD: se subisci danni mentre mantieni la Concentrazione, devi effettuare un Tiro Salvezza su Costituzione per non perderla. La CD è pari a 10 oppure alla metà dei danni subiti (arrotondata per difetto), scegliendo il valore più alto tra i due (se subisci più fonti di danno separate, effettui un TS per ciascuna).
- Interruzione immediata: perdi la Concentrazione anche se diventi Incapacitato o Incoscio, oppure se il Master stabilisce che un evento ambientale improvviso o violento rompe la tua concentrazione.`
    },
    {
        titolo: "Incremento Punti Ferita ad Ogni Livello",
        tag: "incantesimi",
        testo: `Quando sali di livello (a partire dal 2° livello), aumenti i tuoi Punti Ferita massimi utilizzando il metodo fisso per media protetta.
- Formula: aggiungi un valore fisso pari alla metà del dado di classe + 1 (+4 per d6, +5 per d8, +6 per d10, +7 per d12), sommandovi il tuo Modificatore di Costituzione.
- Minimo garantito: anche se il tuo Modificatore di Costituzione è negativo e riduce il totale, guadagni sempre almeno 1 Punto Ferita a ogni passaggio di livello.
- Variazione di Costituzione: se il tuo punteggio di Costituzione cambia in modo permanente (ad esempio tramite un aumento di caratteristica) e altera il modificatore, aggiorna i tuoi PF massimi in base al tuo livello totale.`
    },
    {
        titolo: "Incremento Caratteristiche o Talenti (ASI)",
        tag: "generali",
        testo: `Quando raggiungi determinati livelli nella tua classe (di base i livelli 4, 8, 12, 16 e 19, salvo livelli aggiuntivi previsti da specifiche classi), ottieni un miglioramento significativo del personaggio scegliendo una delle seguenti opzioni:
- Incremento di una caratteristica (+2): aumenti di 2 punti un singolo punteggio di caratteristica, fino a un massimo di 20.
- Incremento di due caratteristiche (+1 / +1): aumenti di 1 punto due diversi punteggi di caratteristica, sempre fino a un massimo di 20 ciascuno.
- Talento: al posto dell'aumento di caratteristica, scegli 1 Talento di cui soddisfi gli eventuali prerequisiti, ottenendo nuove capacità speciali o bonus meccanici.`
    },
    {
        titolo: "Capacità di Carico Massima",
        tag: "generali",
        testo: `Il peso totale di armi, armature, zaini, oggetti e monete trasportati determina il carico del personaggio.
- Limite di carico: la capacità massima trasportabile senza penalità è pari a Punteggio di Forza x 7,5 kg (oppure Punteggio di Forza x 15 libbre, in base all'unità adottata nella scheda).
- Superamento del carico (Carico Pesante): se il peso totale supera il limite di carico, subisci una riduzione della velocità di movimento di 6 m (o fino a 0 m se il peso è eccessivo a giudizio del Master) e hai Svantaggio a tutte le prove di caratteristica, ai Tiri Salvezza e ai tiri per colpire basati su Forza o Destrezza.`
    },
    {
        titolo: "Punti Ferita a Zero",
        tag: "generali",
        testo: `Quando i tuoi Punti Ferita scendono a 0, cadi immediatamente Inconscio (e perdi l'eventuale Concentrazione attiva). Finché rimani a 0 Punti Ferita, all'inizio di ciascun tuo turno effettui un Tiro Salvezza contro la Morte tirando 1d20 puro (senza aggiungere modificatori di caratteristica o Bonus di Competenza, salvo effetti specifici).
- 10 o superiore: ottieni 1 Successo contro la morte.
- 9 o inferiore: ottieni 1 Fallimento contro la morte.
- 20 Naturale: ti rialzi immediatamente con 1 Punto Ferita (e azzeri i successi e fallimenti contro la morte).
- 1 Naturale: conta come 2 Fallimenti automatici.
- Se muori: il personaggio cessa di agire, non può compiere azioni, movimenti, reazioni o tiri salvezza e non può essere riportato in vita tramite normali cure o riposi; il corpo resta sul posto e il ritorno in vita richiede eventualmente magie o effetti specifici previsti dal gioco.`
    },
    {
        titolo: "Trucchetti di Attacco a Distanza e Tiro per Colpire",
        tag: "trucchetti",
        testo: `Trucchetti di livello 0 a volontà basati su tiro per colpire a distanza o in mischia diretta:
- Dardo di Fuoco [Componenti: V, S]: si usa in combattimento a distanza con tiro per colpire contro una creatura o un oggetto infiammabile; fa danno da fuoco (base 1d10) e può incendiare oggetti non indossati/trasportati.
- Deflagrazione Occulta [Componenti: V, S]: si usa in combattimento a distanza con tiro per colpire; infligge danno da forza (base 1d10), eventuale effetto extra se previsto da invocazioni/poteri; non fa altri danni base.
- Frusta di Spine [Componenti: V, S, M]: si usa in combattimento in mischia con tiro per colpire; infligge danno perforante (base 1d6) e può avvicinare il bersaglio fino a 3 m (o secondo regola) se di taglia adeguata.
- Lenza Elettrizzante [Componenti: V]: si usa in combattimento in mischia con tiro per colpire contro una creatura con armatura metallica o in condizioni adatte; fa danno da fulmine (base 1d8) e può impedire reazioni fino al prossimo turno.
- Pietra Magica [Componenti: V, S]: si usa per incantare fino a tre sassolini; puoi lanciarli o usarli con fionda a distanza con tiro per colpire e fanno danno contundente magico (1d6 + modificatore di caratteristica da incantatore).
- Produrre Fiamma [Componenti: V, S]: si usa per creare una fiamma nella mano che fa luce e può essere lanciata a distanza con tiro per colpire; infligge danno da fuoco (base 1d8).
- Raggio di Gelo [Componenti: V, S]: si usa in combattimento a distanza con tiro per colpire; infligge danno da freddo (base 1d8) e riduce la velocità del bersaglio di 3 m fino all'inizio del tuo prossimo turno.
- Stretta Folgorante [Componenti: V, S]: si usa in combattimento in mischia con tiro per colpire (con vantaggio se il bersaglio indossa armatura metallica); infligge danno da fulmine (base 1d8) e impedisce reazioni fino al prossimo turno.`
    },
    {
        titolo: "Trucchetti Offensivi su Tiro Salvezza e Area",
        tag: "trucchetti",
        testo: `Trucchetti di livello 0 a volontà che impongono un Tiro Salvezza o colpiscono un'area/gruppo:
- Beffa Crudele [Componenti: V]: si usa in combattimento contro una creatura che può sentirti; il bersaglio fa un Tiro Salvezza su Saggezza, se fallisce subisce danno psichico (base 1d4) e ha svantaggio al prossimo tiro per colpire prima della fine del suo prossimo turno.
- Creare Falò [Componenti: V, S]: si usa in combattimento o nell'accampamento per creare un falò in uno spazio a vista; se una creatura entra o termina il turno lì, fa un Tiro Salvezza su Destrezza e, se fallisce, subisce danno da fuoco (base 1d8).
- Ferocia Primordiale [Componenti: V, S]: si usa in combattimento corpo a corpo assumendo tratti ferini per un attacco; infligge danno tagliente, perforante o contundente (base 1d12, a seconda dell'adattamento).
- Fiamma Sacra [Componenti: V, S]: si usa in combattimento contro un bersaglio a vista entro gittata; il bersaglio fa un Tiro Salvezza su Destrezza (ignorando la copertura) e, se fallisce, subisce danno radiante (base 1d8).
- Fiotto Acido [Componenti: V, S]: si usa in combattimento contro uno o due bersagli vicini; il bersaglio fa un Tiro Salvezza su Destrezza e, se fallisce, subisce danno da acido (base 1d6).
- Infestazione [Componenti: V, S, M]: si usa in combattimento su un bersaglio a vista; il bersaglio fa un Tiro Salvezza su Costituzione, se fallisce subisce danno da veleno (base 1d6) e si muove in una direzione casuale nel suo prossimo turno.
- Morsa del Gelo [Componenti: V, S]: si usa in combattimento contro un bersaglio entro gittata; il bersaglio fa un Tiro Salvezza su Costituzione, se fallisce subisce danno da freddo (base 1d6) e ha svantaggio al prossimo tiro per colpire con arma prima della fine del tuo turno.
- Parola Radiosa [Componenti: V]: si usa in combattimento contro una o più creature vicine a vista; i bersagli fanno un Tiro Salvezza su Costituzione e, se falliscono, subiscono danno radiante (base 1d6) e non possono effettuare reazioni fino alla fine del loro prossimo turno.
- Rintocco dei Morti [Componenti: V, S]: si usa in combattimento contro un bersaglio a vista entro gittata; il bersaglio fa un Tiro Salvezza su Saggezza, se fallisce subisce danno necrotico (base 1d8, oppure 1d12 se ha già perso Punti Ferita).
- Rombo di Tuono [Componenti: V, S]: si usa in combattimento per emettere un'onda sonora intorno a te; le creature vicine fanno un Tiro Salvezza su Costituzione e, se falliscono, subiscono danno da tuono (base 1d6) e si sente il fragore a distanza; non fa altri danni.
- Scheggia della Mente [Componenti: V]: si usa in combattimento contro un bersaglio a vista entro gittata; il bersaglio fa un Tiro Salvezza su Intelligenza, se fallisce subisce danno psichico (base 1d6) e sottrae 1d4 al suo prossimo Tiro Salvezza prima della fine del tuo turno.
- Spruzzo Velenoso [Componenti: V, S]: si usa in combattimento contro un bersaglio vicino; il bersaglio fa un Tiro Salvezza su Costituzione e, se fallisce, subisce danno da veleno (base 1d12).
- Tuono Dirompente [Componenti: V, S]: si usa in combattimento su un punto entro gittata; le creature nell'area fanno un Tiro Salvezza su Costituzione e, se falliscono, subiscono danno da tuono (base 1d6).
- Turbine di Spade [Componenti: V, S]: si usa in combattimento creando lame spettrali che ruotano intorno a te; le creature adiacenti fanno un Tiro Salvezza su Destrezza e, se falliscono, subiscono danno tagliente (base 1d6).`
    },
    {
        titolo: "Trucchetti per Attacchi in Mischia con Arma",
        tag: "trucchetti",
        testo: `Trucchetti di livello 0 a volontà che potenziano o modificano l'uso di un'arma in mischia:
- Lama Roboante [Componenti: S, M (un'arma in mischia)]: si usa durante un attacco in mischia con arma; infligge il normale danno dell'arma e, se il bersaglio si muove volontariamente prima del tuo prossimo turno, subisce danno da tuono extra (base 1d8).
- Lama Verdefiamma [Componenti: S, M (un'arma in mischia)]: si usa durante un attacco in mischia con arma; infligge il normale danno dell'arma e fa scoccare fiamme su una seconda creatura adiacente (danno da fuoco pari al modificatore da incantatore, e bonus extra ai livelli superiori).
- Randello Incantato [Componenti: V, S, M]: si usa per infondere energia magica in un bastone o randello in mano; ti permette di usare la caratteristica da incantatore per colpire e per i danni (1d8 + modificatore, oppure secondo la versione).`
    },
    {
        titolo: "Trucchetti di Utilità, Controllo e Supporto",
        tag: "trucchetti",
        testo: `Trucchetti di livello 0 a volontà per supporto, controllo, luce, comunicazione ed effetti minori:
- Amicizia [Componenti: S, M]: si usa in dialogo/interazione sociale su una creatura non ostile; concede vantaggio alle prove sociali verso quel bersaglio per una breve durata (spesso con il rischio che si accorga dell'effetto dopo); non fa danni.
- Artificio Druidico [Componenti: V, S]: si usa in ambienti naturali o in scena per creare piccoli effetti naturali (prevedere il meteo locale, far sbocciare un fiore, produrre un lieve odore o una piccola scintilla); non fa danni.
- Colpo Accurato [Componenti: S]: si usa in combattimento per mirare o prepararti; concede vantaggio al primo tiro per colpire contro un bersaglio nel turno successivo (secondo la regola adottata); non fa danni diretti.
- Controllare Fiamme [Componenti: S]: si usa su fiamme non magiche entro gittata per espanderle, ridurle, spostarle o crearne/spegnerne di piccole; non fa danni diretti.
- Elementalismo [Componenti: V, S]: si usa per effetti minori legati agli elementi (aria, terra, fuoco, acqua) come brezza, polvere, fumo, gocce d'acqua o scintille; non fa danni.
- Folata [Componenti: V, S]: si usa per muovere oggetti leggeri o spingere leggermente una creatura di taglia piccola/media con Tiro Salvezza su Forza; non fa danni.
- Guida [Componenti: V, S]: si usa fuori o dentro il combattimento toccando una creatura consenziente prima di una prova di caratteristica; aggiunge 1d4 a una prova (secondo la regola adottata); non fa danni.
- Illusione Minore [Componenti: S, M]: si usa per creare un suono o un'immagine statica semplice entro gittata; può distrarre o ingannare chi indaga; non fa danni.
- Interdizione alle Lame [Componenti: V, S]: si usa in combattimento per prepararti a difenderti; riduce o concede resistenza ai danni fisici da arma fino al turno successivo (secondo la regola in uso); non fa danni diretti.
- Luce [Componenti: V, M]: si usa su un oggetto non indossato/trasportato per farlo irradiare luce viva (e penombra oltre); serve per illuminare e non fa danni.
- Luci Danzanti [Componenti: V, S, M]: si usa per creare piccole luci fluttuanti entro gittata e spostarle; serve per illuminare o fare segnali e non fa danni.
- Mano Magica [Componenti: V, S]: si usa per creare una mano spettrale a distanza; può aprire porte/contenitori, afferrare oggetti leggeri o azionare leve, ma non può attaccare; non fa danni.
- Messaggio [Componenti: V, S, M]: si usa per comunicare a distanza sussurrando a un bersaglio entro gittata che può risponderti in privato; non fa danni.
- Modellare Acqua [Componenti: S, M]: si usa per spostare, congelare, sciogliere o cambiare forma a una quantità limitata d'acqua non incantata; non fa danni diretti.
- Modellare Terra [Componenti: S, M]: si usa per scavare, spostare o modellare terra o pietra non incantata entro gittata; non fa danni diretti.
- Prestidigitazione [Componenti: V, S]: si usa per piccoli effetti pratici o scenici (pulire/sporcare, accendere/spegnere piccole fiamme, raffreddare/scaldare/insaporire piccole porzioni, creare piccoli marchi o suoni); non fa danni.
- Resistenza [Componenti: V, S, M]: si usa toccando una creatura consenziente prima di un Tiro Salvezza; aggiunge 1d4 a un Tiro Salvezza (secondo la regola adottata); non fa danni.
- Riparare [Componenti: V, S, M]: si usa su un oggetto rotto (una crepa, strappo o pezzo spezzato entro i limiti del trucchetto) per ricomporlo; non fa danni.
- Salvare i Morenti [Componenti: V, S]: si usa toccando una creatura a 0 Punti Ferita; la stabilizza automaticamente (senza curarla); non fa danni.
- Scheggia della Mente [Componenti: V]: si usa in combattimento contro un bersaglio a vista entro gittata; il bersaglio fa un Tiro Salvezza su Intelligenza, se fallisce subisce danno psichico (base 1d6) e sottrae 1d4 al suo prossimo Tiro Salvezza prima della fine del tuo turno.`
    },
    {
        titolo: "Talenti Generali",
        tag: "talenti",
        testo: `- Allerta: aumenta l'Iniziativa, impedisce di essere sorpresi e riduce il vantaggio dei nemici nascosti contro di te; serve all'inizio degli scontri e contro imboscate; non fa danni.
- Attacco Poderoso: potenzia i colpi con armi pesanti o in mischia aggiungendo danno o bonus offensivi secondo la regola adottata; serve in combattimento corpo a corpo e aumenta il danno dell'arma colpendo.
- Mobile: aumenta la velocità di movimento, permette di muoversi sul terreno difficile durante lo Scatto senza penalità ed evita gli Attacchi d'Opportunità dalle creature che hai attaccato in mischia nel turno; serve per entrare, colpire e arretrare; non fa danni.
- Resiliente: concede Competenza nei Tiri Salvezza di una caratteristica scelta; serve per coprire una debolezza nei Tiri Salvezza (come Costituzione o Saggezza); non fa danni.
- Robustezza: aumenta i Punti Ferita massimi di +2 per ogni livello del personaggio; serve per aumentare la resistenza e i PF totali; non fa danni.
- Osservatore: aumenta Percezione Passiva e Investigazione Passiva e migliora la lettura del labiale; serve nell'esplorazione e nella ricerca di dettagli o trappole; non fa danni.`
    },
    {
        titolo: "Talenti di Classe — Marziali e Mischia",
        tag: "talenti",
        testo: `Talenti disponibili per Barbaro, Guerriero, Paladino, Ranger, Ladro e Monaco:
- Barbaro:
- Robustezza: aumenta i Punti Ferita massimi di +2 per ogni livello; serve per reggere più colpi in prima linea; non fa danni.
- Allerta: migliora l'Iniziativa ed evita di essere colti alla sprovvista; serve a inizio scontro e contro imboscate; non fa danni.
- Attacco Poderoso: potenzia gli attacchi pesanti in mischia; serve in combattimento corpo a corpo e aumenta il danno dell'arma colpendo.
- Adepto Elementale: consente di superare le resistenze a un tipo di danno elementale scelto e migliora i dadi di danno bassi di quel tipo; serve contro nemici resistenti a quell'elemento e aumenta/stabilizza il danno elementale.
- Guerriero:
- Adepto Marziale: insegna una manovra da combattimento e concede un dado di superiorità da spendere per potenziare attacchi o manovre; serve in combattimento tattico e aggiunge il danno del dado di superiorità quando la manovra infligge danni.
- Duellante Difensivo: permette di usare la Reazione con un'arma fine per aggiungere il Bonus di Competenza alla CA contro un attacco in mischia; serve per difendersi in corpo a corpo; non fa danni.
- Allerta: migliora l'Iniziativa e la reattività all'inizio del combattimento; serve per agire presto; non fa danni.
- Robustezza: aumenta i Punti Ferita massimi di +2 per ogni livello; serve per sostenere la resistenza in battaglia; non fa danni.
- Paladino:
- Resiliente: aggiunge Competenza ai Tiri Salvezza di una caratteristica scelta; serve per resistere a effetti mentali o fisici; non fa danni.
- Attacco Poderoso: aumenta l'efficacia offensiva con armi pesanti o in mischia; serve in corpo a corpo e incrementa il danno dell'arma colpendo.
- Maestro dello Scudo: migliora la difesa e il controllo con lo scudo (bonus ai TS su Destrezza, reazioni difensive o spinte); serve in prima linea con scudo; non fa danni diretti.
- Incantatore da Guerra: aiuta a mantenere la Concentrazione e a gestire i lanci in mischia o di reazione; serve quando hai incantesimi attivi in combattimento; non fa danni diretti.
- Ranger:
- Cecchino: potenzia i tiri a distanza riducendo copertura o penalità di gittata e aumentando l'efficacia offensiva; serve negli attacchi a distanza e aumenta il danno dell'arma quando colpisce.
- Mobile: aumenta la velocità e facilita lo sganciamento in mischia senza Attacchi d'Opportunità; serve per riposizionarsi rapidamente; non fa danni.
- Osservatore: potenzia Percezione Passiva e Investigazione Passiva; serve per seguire tracce, scovare insidie e osservare; non fa danni.
- Adepto Marziale: aggiunge una manovra e un dado di superiorità per azioni tattiche; serve in combattimento e aggiunge il danno della manovra se previsto.
- Ladro:
- Mobile: aumenta la velocità e permette di muoversi senza provocare Attacchi d'Opportunità dalle creature attaccate in mischia; serve per colpire e arretrare in sicurezza; non fa danni.
- Prodigio: aggiunge competenza o maestria su abilità o strumenti; serve per potenziare abilità chiave come Furtività, Rapidità di Mano o Indagare; non fa danni.
- Fortunato: fornisce punti fortuna per ritirare tiri falliti; serve per salvare attacchi, prove o Tiri Salvezza; non fa danni.
- Resiliente: aggiunge Competenza ai Tiri Salvezza di una caratteristica scelta; serve per migliorare la tenuta ai TS; non fa danni.
- Monaco:
- Adepto Marziale: concede una manovra e un dado di superiorità per colpi e tattiche in combattimento; serve in mischia e aggiunge il danno del dado di superiorità quando la manovra infligge danni.
- Mobile: aumenta la velocità e consente di muoversi più liberamente evitando Attacchi d'Opportunità dopo un attacco in mischia; serve per entrare e uscire dal combattimento; non fa danni.
- Allerta: aumenta l'Iniziativa e riduce il rischio di essere colti alla sprovvista; serve a inizio scontro; non fa danni.
- Resiliente: aggiunge Competenza nei Tiri Salvezza di una caratteristica scelta; serve per rafforzare la difesa ai TS; non fa danni.`
    },
    {
        titolo: "Talenti di Classe — Incantatori e Supporto",
        tag: "talenti",
        testo: `Talenti disponibili per Artefice, Bardo, Chierico, Druido, Evocatore, Oracolo, Warlock, Mago e Stregone:
- Artefice:
- Prodigio: concede competenza o maestria (raddoppio del Bonus di Competenza) in abilità o strumenti; serve per migliorare l'uso degli strumenti da artigiano o abilità chiave; non fa danni.
- Incantatore da Guerra: dà vantaggio ai Tiri Salvezza su Costituzione per mantenere la Concentrazione e permette di lanciare incantesimi con le mani occupate o come reazione; serve in mischia e quando mantieni effetti attivi; non fa danni diretti.
- Sentinella: ostacola o blocca i nemici che provano a muoversi o ad attaccare bersagli vicini; serve per difendere posizioni e alleati e consente un attacco in mischia di reazione con il normale danno dell'arma.
- Osservatore: aumenta Percezione Passiva e Investigazione Passiva e migliora la lettura del labiale; serve per analizzare indizi, meccanismi o ambienti; non fa danni.
- Bardo:
- Fonte d'Ispirazione: durante un riposo breve o lungo permette di ispirare gli alleati concedendo Punti Ferita Temporanei; serve per rinforzare il gruppo prima o dopo gli scontri; non fa danni.
- Attore: migliora inganno, recitazione e imitazione di voci o comportamenti; serve nelle interazioni sociali e nelle infiltrazioni; non fa danni.
- Prodigio: aggiunge competenza o maestria in abilità o strumenti; serve per ampliare le capacità pratiche del personaggio; non fa danni.
- Fortunato: fornisce punti fortuna per ritirare tiri decisivi; serve quando un tiro cruciale va male; non fa danni.
- Chierico:
- Incantatore da Guerra: facilita il mantenimento della Concentrazione e l'uso di incantesimi in mischia o di reazione; serve per proteggere incantesimi attivi e lanciare in corpo a corpo; non fa danni diretti.
- Resiliente: concede Competenza nei Tiri Salvezza di una caratteristica scelta; serve per difendersi da effetti pericolosi; non fa danni.
- Guaritore: potenzia le cure e la stabilizzazione tramite kit da guaritore, permettendo di recuperare PF a un alleato una volta per riposo; serve per curare e rialzare i compagni; non fa danni.
- Maestro dello Scudo: migliora la protezione e il controllo usando uno scudo; serve in difesa ravvicinata; non fa danni diretti.
- Druido:
- Incantatore da Guerra: aiuta a mantenere la Concentrazione e a lanciare incantesimi in situazioni impegnative; serve per tenere attivi incantesimi di controllo o supporto; non fa danni diretti.
- Adepto Elementale: supera le resistenze a un tipo di danno elementale e migliora i dadi di danno bassi di quel tipo; serve con incantesimi elementali e aumenta/stabilizza il danno elementale.
- Resiliente: aggiunge Competenza nei Tiri Salvezza di una caratteristica scelta; serve per resistere a effetti fisici o mentali; non fa danni.
- Osservatore: aumenta Percezione Passiva e Investigazione Passiva; serve nell'esplorazione e nel controllo dell'ambiente; non fa danni.
- Evocatore:
- Incantatore da Guerra: facilita il mantenimento della Concentrazione e il lancio in combattimento; serve per non perdere gli effetti attivi mentre sei sotto pressione; non fa danni diretti.
- Iniziato alla Magia: aggiunge trucchetti e un incantesimo di 1° livello da una lista scelta; serve per ampliare le opzioni magiche o di supporto e può infliggere danni solo se scegli un trucchetto o incantesimo offensivo.
- Adepto Elementale: potenzia un tipo di danno elementale ignorando resistenze e migliorando i dadi bassi; serve quando usi poteri o evocazioni legate a quell'elemento.
- Fortunato: concede punti fortuna per ritirare tiri importanti; serve nei momenti critici; non fa danni.
- Oracolo:
- Osservatore: potenzia Percezione Passiva e Investigazione Passiva; serve per cogliere presagi, indizi e dettagli nascosti; non fa danni.
- Fortunato: dà punti fortuna per ritirare tiri; serve per influenzare esiti decisivi; non fa danni.
- Fonte d'Ispirazione: concede Punti Ferita Temporanei agli alleati durante un riposo; serve per proteggere il gruppo; non fa danni.
- Resiliente: aggiunge Competenza nei Tiri Salvezza di una caratteristica scelta; serve per resistere a effetti avversari; non fa danni.
- Warlock:
- Iniziato alla Magia: aggiunge trucchetti e un incantesimo di 1° livello; serve per avere più risorse magiche e infligge danni solo se scegli un trucchetto o incantesimo d'attacco.
- Incantatore da Guerra: migliora i Tiri Salvezza su Costituzione per la Concentrazione e l'uso della magia in mischia o di reazione; serve per mantenere incantesimi attivi; non fa danni diretti.
- Cecchino con gli Incantesimi: aumenta la gittata degli incantesimi d'attacco, ignora parte della copertura e permette di usare attacchi magici a distanza; serve per colpire a distanza e potenzia i danni solo tramite il tiro/incantesimo usato.
- Attore: migliora inganno, recitazione e imitazione; serve nelle trattative, nei travestimenti e nell'inganno; non fa danni.
- Mago:
- Incantatore da Guerra: dà vantaggio ai TS su Costituzione per mantenere la Concentrazione e facilita i lanci in mischia o di reazione; serve per proteggere gli incantesimi a concentrazione; non fa danni diretti.
- Prodigio: aggiunge competenza o maestria in abilità o strumenti; serve per potenziare abilità come Arcano, Indagare o Storia; non fa danni.
- Adepto Elementale: ignora le resistenze a un tipo di danno elementale e migliora i dadi bassi di quel tipo; serve per massimizzare il danno elementale.
- Cecchino con gli Incantesimi: estende la gittata degli incantesimi d'attacco e riduce la copertura del bersaglio; serve per colpire bersagli coperti o lontani.
- Stregone:
- Incantatore da Guerra: aiuta a mantenere la Concentrazione e a lanciare in mischia o di reazione; serve per non perdere incantesimi attivi; non fa danni diretti.
- Adepto Elementale: potenzia un tipo di danno elementale ignorando resistenze e migliorando i dadi bassi; serve con incantesimi elementali.
- Robustezza: aumenta i Punti Ferita massimi di +2 per ogni livello; serve per compensare dadi vita più bassi; non fa danni.
- Iniziato alla Magia: aggiunge trucchetti e un incantesimo di 1° livello; serve per ampliare la magia disponibile.`
    },
    {
        titolo: "Talenti di Razza",
        tag: "talenti",
        testo: `- Umano:
- Prodigio: aggiunge competenza o maestria in abilità o strumenti; serve per coprire più ruoli; non fa danni.
- Fortunato: fornisce punti fortuna per ritirare tiri; serve nei momenti chiave; non fa danni.
- Resiliente: aggiunge Competenza nei Tiri Salvezza di una caratteristica scelta; serve per rafforzare i TS; non fa danni.
- Nano:
- Resiliente: aggiunge Competenza nei Tiri Salvezza di una caratteristica scelta; serve per resistere meglio; non fa danni.
- Maestro dello Scudo: migliora difesa, spinte e protezione con lo scudo; serve in mischia; non fa danni diretti.
- Robustezza: aumenta i Punti Ferita massimi di +2 per ogni livello; serve per aumentare la resistenza fisica; non fa danni.
- Elfo:
- Precisione Elfica: permette di lanciare un terzo dado quando hai Vantaggio su tiri per colpire basati su Destrezza, Intelligenza, Saggezza o Carisma; serve per aumentare precisione e probabilità di critico con Vantaggio; non fa danni propri.
- Osservatore: potenzia Percezione Passiva e Investigazione Passiva; serve per vigilare e individuare dettagli; non fa danni.
- Mobile: aumenta la velocità e riduce gli impacci nel movimento in mischia; serve per muoversi con agilità; non fa danni.
- Halfling:
- Fortuna Generosa: permette di far ritirare agli alleati vicini un 1 naturale su tiro per colpire, prova di caratteristica o Tiro Salvezza; serve per aiutare il gruppo nei tiri sfortunati; non fa danni.
- Mobile: aumenta la velocità e agevola il movimento in combattimento; serve per spostarsi agilmente; non fa danni.
- Fortunato: fornisce punti fortuna per ritirare tiri; serve per cambiare l'esito di tiri importanti; non fa danni.
- Gnomo:
- Resiliente: aggiunge Competenza nei Tiri Salvezza di una caratteristica scelta; serve per difendersi da effetti pericolosi; non fa danni.
- Prodigio: aggiunge competenza o maestria in abilità o strumenti; serve per migliorare abilità o strumenti; non fa danni.
- Iniziato alla Magia: aggiunge trucchetti e un incantesimo di 1° livello; serve per aggiungere piccoli trucchi o magie.
- Mezzelfo:
- Attore: migliora inganno, recitazione e imitazione; serve nelle interazioni sociali; non fa danni.
- Prodigio: aggiunge competenza o maestria in abilità o strumenti; serve per ampliare le competenze; non fa danni.
- Osservatore: potenzia Percezione Passiva e Investigazione Passiva; serve per cogliere dettagli e intenzioni; non fa danni.
- Mezzorco:
- Robustezza: aumenta i Punti Ferita massimi di +2 per ogni livello; serve per resistere in mischia; non fa danni.
- Attacco Poderoso: potenzia gli attacchi pesanti in mischia; serve in combattimento e aumenta il danno dell'arma colpendo.
- Fonte d'Ispirazione: concede Punti Ferita Temporanei agli alleati durante un riposo; serve per dare supporto al gruppo; non fa danni.
- Dragonide:
- Adepto Elementale: supera le resistenze a un tipo di danno elementale e migliora i dadi di danno bassi di quel tipo; serve con danni elementali.
- Robustezza: aumenta i Punti Ferita massimi di +2 per ogni livello; serve per aumentare la tenuta fisica; non fa danni.
- Resiliente: aggiunge Competenza nei Tiri Salvezza di una caratteristica scelta; serve per difendersi nei TS; non fa danni.
- Tiefling:
- Iniziato alla Magia: aggiunge trucchetti e un incantesimo di 1° livello; serve per aggiungere magia.
- Adepto Elementale: supera le resistenze a un tipo di danno elementale e migliora i dadi bassi di quel tipo; serve per potenziare il danno elementale.
- Attore: migliora inganno, recitazione e imitazione; serve nelle interazioni sociali; non fa danni.`
    },
    {
        titolo: "Abilità basate su Forza e Destrezza",
        tag: "abilita",
        testo: `- Atletica (Forza): serve per arrampicarsi, nuotare, saltare, sfondare porte, spingere o trattenere un bersaglio in lotta.
- Acrobazia (Destrezza): serve per mantenere l'equilibrio, cadere o atterrare in piedi, liberarsi da prese/costrizioni o passare con agilità in spazi stretti e ostacoli.
- Furtività (Destrezza): serve per muoversi senza fare rumore o nascondersi alla vista di nemici, guardie o trappole sensibili al movimento/suono.
- Rapidità di Mano (Destrezza): serve per borseggiare, nascondere o estrarre oggetti di nascosto, disarmare o eseguire giochi di prestigio manuali.
- Falsificare (Intelligenza o Destrezza, a seconda dell'uso): serve per creare, alterare o riconoscere documenti, firme, sigilli o documenti d'identità falsi.`
    },
    {
        titolo: "Abilità basate su Intelligenza",
        tag: "abilita",
        testo: `- Arcano (Intelligenza): serve per riconoscere incantesimi, oggetti magici, simboli arcani, piani d'esistenza, costrutti o creature legate alla magia.
- Falsificare (Intelligenza o Destrezza, a seconda dell'uso): serve per creare, alterare o riconoscere documenti, firme, sigilli o documenti d'identità falsi.
- Indagare (Intelligenza): serve per esaminare a fondo una scena o un oggetto, cercare indizi, dedurre come funziona un meccanismo o una trappola e collegare informazioni.
- Natura (Intelligenza): serve per riconoscere piante, animali, ambienti selvaggi, fenomeni atmosferici e pericoli naturali.
- Religione (Intelligenza): serve per riconoscere divinità, riti, simboli sacri, non morti, culti, gerarchie ecclesiastiche e tradizioni religiose.
- Storia (Intelligenza): serve per ricordare eventi storici, personaggi del passato, antiche battaglie, leggi, regni o tradizioni culturali.`
    },
    {
        titolo: "Abilità basate su Saggezza",
        tag: "abilita",
        testo: `- Addestramento Animali (Saggezza): serve per calmare, guidare, addestrare o interpretare il comportamento di animali e cavalcature.
- Intuizione (Saggezza): serve per capire se qualcuno mente, nasconde un secondo fine, è nervoso o sta per agire in un certo modo durante una conversazione.
- Medicina (Saggezza): serve per stabilizzare una creatura a 0 Punti Ferita, capire come o quando è avvenuta una morte e prestare soccorso o curare ferite/malattie sul piano pratico.
- Percezione (Saggezza): serve per notare dettagli, rumori, odori, presenze nascoste, segnali d'allarme o insidie nell'ambiente circostante.
- Sopravvivenza (Saggezza): serve per seguire tracce, orientarsi, cacciare, pescare, trovare acqua o riparo e prevedere rischi naturali in viaggio.`
    },
    {
        titolo: "Abilità basate su Carisma",
        tag: "abilita",
        testo: `- Inganno (Carisma): serve per mentire, fingere, nascondere la verità, assumere false identità o trarre in inganno qualcuno con parole e atteggiamenti.
- Intimidazione (Carisma): serve per minacciare, spaventare o piegare qualcuno alla tua volontà tramite presenza fisica, tono di voce o minacce.
- Intrattenere (Carisma): serve per recitare, cantare, suonare, ballare, raccontare storie o catturare l'attenzione di un pubblico.
- Persuasione (Carisma): serve per convincere, negoziare, fare appello alla ragione o chiedere un favore in modo sincero, diplomatico o convincente.`
    }
];

function escapaHTML(testo) {
    return String(testo || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formattaTestoAllineatoSinistra(testo) {
    return String(testo || "")
        .split(/\r?\n/)
        .map(riga => riga.replace(/^[ \t]+/, ""))
        .join("\n");
}

function renderizzaRegoleHtml(sezioni) {
    return sezioni.map(sez => `
        <div class="regola-item" data-tag="${escapaHTML(sez.tag.toLowerCase())}" style="background: linear-gradient(180deg, #2c2d35 0%, #23242b 100%); border: 1px solid #454857; border-left: 4px solid #ffcc00; border-radius: 8px; padding: 14px 16px; margin-bottom: 14px; margin-left: 0; text-align: left; box-shadow: 0 4px 12px rgba(0,0,0,0.28);">
            <div style="display: flex; align-items: center; justify-content: flex-start; gap: 10px; flex-wrap: wrap;">
                <h3 style="margin: 0; color: #ff9900; text-align: left; letter-spacing: 0.2px;">${escapaHTML(sez.titolo)}</h3>
                <span style="background: #332a14; color: #ffcc00; border: 1px solid #a67c00; border-radius: 4px; padding: 2px 8px; font-size: 12px; font-weight: bold;">#${escapaHTML(sez.tag)}</span>
            </div>
            <p style="white-space: pre-line; margin: 9px 0 0 0; padding: 0; color: #f1f3f5; text-align: left; line-height: 1.48; font-size: 14px;">${escapaHTML(formattaTestoAllineatoSinistra(sez.testo))}</p>
        </div>
    `).join("");
}

export function apriSchermataRegole() {
    let modalRegole = document.getElementById('modal-regole');

    if (!modalRegole) {
        modalRegole = document.createElement('div');
        modalRegole.id = 'modal-regole';
        modalRegole.style.cssText = `
            position: fixed; top: 8%; left: 9%; width: 82%; height: 84%;
            background: linear-gradient(180deg, #23242b 0%, #1b1c22 100%); color: #fff; padding: 20px;
            border: 1px solid #485066; border-radius: 10px;
            box-shadow: 0 12px 36px rgba(0,0,0,0.65); z-index: 1000; overflow-y: auto;
            font-family: sans-serif; text-align: left;
        `;

        modalRegole.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #454857; padding-bottom: 10px;">
                <h2 style="margin: 0; color: #ffcc00; text-align: left;">Manuale delle Regole</h2>
                <button id="chiudi-regole" style="background: linear-gradient(180deg, #d9534f 0%, #9b2926 100%); color: #fff; border: 1px solid #e05a62; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>

            <!-- Barre di ricerca: testo e tag -->
            <div style="margin: 14px 0 10px 0; display: flex; flex-wrap: wrap; gap: 10px;">
                <input type="text" id="input-ricerca-regole" placeholder="Cerca regola (es. iniziativa, copertura, furtività...)" style="flex: 2; min-width: 220px; padding: 10px; font-size: 15px; border-radius: 5px; border: 1px solid #485066; background: #1b1d24; color: #fff; text-align: left; box-sizing: border-box;">
                <input type="text" id="input-ricerca-tag" placeholder="Filtra per tag (es. combattimento, esplorazione, incantesimi, generali, trucchetti, talenti, abilita)" style="flex: 1; min-width: 180px; padding: 10px; font-size: 15px; border-radius: 5px; border: 1px solid #8cc8ff; background: #182230; color: #fff; text-align: left; box-sizing: border-box;">
            </div>

            <!-- Filtri rapidi per tag -->
            <div id="barre-tag-regole" style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px;">
                ${["", "combattimento", "boss-finale", "esplorazione", "incantesimi", "generali", "trucchetti", "talenti", "abilita"].map(t =>
                    `<button type="button" class="btn-tag-regola" data-tag="${t}" style="background: #1b1d24; border: 1px solid #485066; color: #eee; border-radius: 14px; padding: 3px 10px; font-size: 12px; cursor: pointer;">${t ? `#${t}` : "Tutti"}</button>`
                ).join("")}
            </div>

            <!-- Contenuto delle regole -->
            <div id="contenitore-testo-regole" style="margin: 0; padding: 0; text-align: left;">
                ${renderizzaRegoleHtml(REGOLA_SEZIONI)}
            </div>
        `;

        document.body.appendChild(modalRegole);

        document.getElementById('chiudi-regole').addEventListener('click', () => {
            modalRegole.style.display = 'none';
        });

        const inputRicerca = document.getElementById('input-ricerca-regole');
        const inputTag = document.getElementById('input-ricerca-tag');

        const filtraRegole = () => {
            const testoCercato = (inputRicerca.value || "").toLowerCase().trim();
            const tagCercato = (inputTag.value || "").toLowerCase().replace(/^#/, "").trim();
            const elementiRegole = modalRegole.querySelectorAll('.regola-item');

            elementiRegole.forEach(item => {
                const testoRegola = item.textContent.toLowerCase();
                const tagRegola = (item.getAttribute('data-tag') || "").toLowerCase();

                const corrispondeTesto = !testoCercato || testoRegola.includes(testoCercato);
                const corrispondeTag = !tagCercato || tagRegola.includes(tagCercato);

                item.style.display = (corrispondeTesto && corrispondeTag) ? 'block' : 'none';
            });
        };

        inputRicerca.addEventListener('input', filtraRegole);
        inputTag.addEventListener('input', filtraRegole);

        modalRegole.querySelectorAll('.btn-tag-regola').forEach(btn => {
            btn.addEventListener('click', () => {
                inputTag.value = btn.dataset.tag || "";
                filtraRegole();
            });
        });
    } else {
        modalRegole.style.display = 'block';
    }
}
