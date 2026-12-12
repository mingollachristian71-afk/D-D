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
    }
];

function escapaHTML(testo) {
    return String(testo || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderizzaRegoleHtml(sezioni) {
    return sezioni.map(sez => `
        <div class="regola-item" data-tag="${escapaHTML(sez.tag.toLowerCase())}" style="margin-bottom: 18px; padding-bottom: 12px; border-bottom: 1px solid #333;">
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <h3 style="margin: 0;">${escapaHTML(sez.titolo)}</h3>
                <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#${escapaHTML(sez.tag)}</span>
            </div>
            <p style="white-space: pre-line; margin-top: 8px; line-height: 1.45;">${escapaHTML(sez.testo)}</p>
        </div>
    `).join("");
}

export function apriSchermataRegole() {
    let modalRegole = document.getElementById('modal-regole');

    if (!modalRegole) {
        modalRegole = document.createElement('div');
        modalRegole.id = 'modal-regole';
        modalRegole.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; overflow-y: auto;
            font-family: sans-serif;
        `;

        modalRegole.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 style="margin: 0;">Manuale delle Regole</h2>
                <button id="chiudi-regole" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
            </div>

            <!-- Barre di ricerca: testo e tag -->
            <div style="margin: 15px 0; display: flex; flex-wrap: wrap; gap: 10px;">
                <input type="text" id="input-ricerca-regole" placeholder="Cerca regola (es. iniziativa, copertura, condizioni...)" style="flex: 2; min-width: 220px; padding: 10px; font-size: 16px; border-radius: 5px; border: 1px solid #555; background: #333; color: white;">
                <input type="text" id="input-ricerca-tag" placeholder="Filtra per tag (es. combattimento)" style="flex: 1; min-width: 180px; padding: 10px; font-size: 16px; border-radius: 5px; border: 1px solid #555; background: #333; color: white;">
            </div>

            <!-- Contenuto delle regole -->
            <div id="contenitore-testo-regole">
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
    } else {
        modalRegole.style.display = 'block';
    }
}
