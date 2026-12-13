// encyclopedia.js - Gestisce l'Enciclopedia del mondo con ricerca istantanea

export function apriSchermataEnciclopedia() {
    let modalEnciclopedia = document.getElementById('modal-enciclopedia');

    if (!modalEnciclopedia) {
        modalEnciclopedia = document.createElement('div');
        modalEnciclopedia.id = 'modal-enciclopedia';
        modalEnciclopedia.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; overflow-y: auto;
            font-family: sans-serif; text-align: left;
        `;

        modalEnciclopedia.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 style="margin: 0; text-align: left;">Enciclopedia del Mondo</h2>
                <button id="chiudi-enciclopedia" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
            </div>

            <!-- Barra di ricerca stile Ctrl+F -->
            <div style="margin: 15px 0;">
                <input type="text" id="input-ricerca-enciclopedia" placeholder="Cerca nell'enciclopedia (es. storia, divinità, Sheridan, Byron, Aisu, Dorado, regni...)" style="width: 100%; padding: 10px; font-size: 16px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>

            <!-- Contenitore delle voci dell'enciclopedia -->
            <div id="contenitore-testo-enciclopedia" style="text-align: left;">
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h3 style="margin: 0 0 6px 0; text-align: left;">Storia del Mondo</h3>
                    <h4 style="color: #ffaa00; margin: 10px 0 8px 0; text-align: left;">Il Mito della Creazione e della Grande Guerra</h4>
                    <p style="margin: 0 0 10px 0; line-height: 1.55; text-align: left;">Si dice che a creare il <strong>Mondo conosciuto</strong> sia stato <strong>Sheridan, il Dio della Creazione</strong> il quale, dopo aver dato vita ai 3 dei primordiali <strong>Nai</strong> (Dio dell'Acqua e delle Maree), <strong>Nan</strong> (Dea della Terra) e <strong>Naga</strong> (Dio del Vento), ordinò loro di rendere il mondo abitabile.</p>
                    <p style="margin: 0 0 10px 0; line-height: 1.55; text-align: left;">Dopo che i tre dei primordiali, con l'aiuto di Sheridan, ebbero completato l'opera, il Dio della Creazione donò la vita al mondo intero. Egli concesse piena libertà a coloro che erano nati sotto il suo volere di procreare e di plasmare il mondo come preferivano.</p>
                    <p style="margin: 0 0 10px 0; line-height: 1.55; text-align: left;">Con il passare degli anni, il Dio della Creazione si vide costretto a generare nuove entità: gli dei maggiori e minori. Tuttavia, poco tempo dopo, qualcosa di inatteso prese forma dalla volontà stessa del Dio della Creazione e dalla necessità delle persone comuni: <strong>Equinox, il Dio della Morte</strong>.</p>
                    <p style="margin: 0 0 10px 0; line-height: 1.55; text-align: left;">La verità che in pochi conoscono, tuttavia, è che Equinox non nacque per distruggere, né desiderò mai la sofferenza. In realtà, era un'entità nata dal benevolo bisogno di donare pace e riposo alle anime stanche, ponendo fine al dolore della mortalità. Ciononostante, Sheridan non sopportò l'idea che un'entità non prevista possedesse un potere così immenso e, divorato dall'invidia e dal rancore, gli mosse guerra. Equinox cercò in ogni modo di evitare il conflitto, ma fu trascinato con la forza in uno scontro devastante per difendere l'esistenza stessa dell'ordine naturale.</p>
                    <p style="margin: 0 0 10px 0; line-height: 1.55; text-align: left;">Da quella che prese il nome di <strong>Grande Guerra</strong> scaturì uno scontro così feroce da lacerare la carne del mondo conosciuto. L'incredibile spaccatura nacque nel cielo e spalancò le porte a <strong>terribili mostri e creature aberranti</strong>, le cui piaghe infettarono la terra rendendo intere regioni <strong>del Mondo conosciuto</strong> del tutto inabitabili.</p>
                    <p style="margin: 0; line-height: 1.55; text-align: left;">Da quella Frattura, <strong>qualcosa di immenso e inarrestabile è nato</strong>... e spetta ora a chi è piccolo, nell'ombra, imbrigliare e gestire un potere immenso per ricucire ciò che è stato spezzato e restituire al mondo la stabilità che Sheridan ed Equinox hanno perduto.</p>
                </div>

                <!-- DIVINITÀ E PANTHEON -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h3 style="margin: 0 0 6px 0; text-align: left;">Divinità e Pantheon</h3>
                    <p style="margin: 0; line-height: 1.55; color: #ccc;">Il Pantheon del Mondo conosciuto comprende la Creazione e la Morte (<strong>Sheridan</strong> ed <strong>Equinox</strong>), i <strong>Tre Dei Primordiali</strong> (<strong>Nai</strong>, <strong>Nan</strong> e <strong>Naga</strong>), i <strong>Sei Dei Maggiori</strong> e i <strong>Sei Dei Minori</strong>. Ogni divinità concede un'<em>Eredità Divina</em> (PF Temp e beneficio passivo/tattico) e una forma di <em>Oltre Limite</em> (danno autoinflitto e potere ad alto impatto).</p>
                </div>

                <!-- CREAZIONE E MORTE -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Sheridan – Il Dio della Creazione (Creazione / Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Creatore del Mondo conosciuto e generatore degli dei maggiori e minori. Ha dato origine al mondo e alla vita, ordinando ai tre dei primordiali Nai, Nan e Naga di renderlo abitabile e concedendo libertà di plasmare l'esistenza. Spinto però dall'invidia e dal rancore verso il potere inatteso di Equinox, ha scatenato la Grande Guerra che ha lacerato il cielo e aperto le porte alla Frattura.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Soffio della Genesi):</strong> PF Temp: <code>2d12 + Modificatore di Caratteristica</code>. Finché possiedi questi PF Temp, puoi usare un'Azione Bonus per tirare <code>1d4</code> e curare tutti gli alleati (entro 9 m / visibili) di PF effettivi pari al risultato ottenuto.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Oltre Limite (Dominio della Creazione):</strong> Danno Autoinflitto: <code>2d6</code> PF. Crei una barriera sferica del raggio di 9 m centrata su di te. Le creature (alleati e nemici) che si trovano all'interno non possono uscirne, mentre quelle all'esterno possono attraversarla per entrare solo superando una prova di caratteristica su Saggezza (contro la tua CD divina).</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Condizioni di Chiusura:</strong> La barriera (e con essa Oltre Limite) si disattiva immediatamente se l'Oracolo esce volontariamente dalla zona (non può essere spinto, trascinato o teletrasportato fuori in alcun modo) oppure se all'interno non rimane nessun altro alleato o nemico vivo oltre all'Oracolo stesso.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Potere nell'Arena:</strong> Finché l'Oracolo resta all'interno della barriera, dispone di 3 Azioni per turno invece di 1; può spendere ciascuna azione per attivare l'abilità di Eredità Divina di una qualsiasi delle divinità con cui ha stipulato un contratto (1 azione per ogni abilità).</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Equinox – Il Dio della Morte (Morte / Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Dio della Morte e del riposo finale. Nato dal bisogno benevolo delle persone comuni e dalla volontà stessa di Sheridan per donare pace alle anime stanche e porre fine al dolore della mortalità. Pur essendo una figura pura e compassionevole che cercò in ogni modo di evitare lo scontro, fu trascinato con la forza nella Grande Guerra dall'invidia di Sheridan per difendere l'ordine naturale.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Eco della Fine):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ogni volta che l'Oracolo ferisce un nemico con un'Azione, tira <code>1d4</code>: il risultato diventa un danno (necrotico o da forza a seconda della tua scelta) che subiscono tutti i nemici entro 5 m, incluso il bersaglio già colpito.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Oltre Limite (Sentenza di Equinox):</strong> Danno Autoinflitto: <code>1d6</code> PF.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Ritorsione su Attacco:</strong> Quando un nemico attacca te o un alleato entro 12 m, deve superare un Tiro Salvezza su Costituzione: se lo fallisce, subisce il doppio del danno che avrebbe inflitto all'alleato; se lo supera, l'attacco colpisce comunque l'alleato e il nemico subisce lo stesso identico ammontare di danno subito dall'alleato.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Sentenza Istantanea (Azione):</strong> Invece di attaccare, puoi usare la tua Azione per costringere un nemico a superare un Tiro Salvezza su Costituzione con CD 3: a questo tiro non si possono applicare modificatori, vantaggi o svantaggi (vale il valore puro del dado, quindi 1 e 2 falliscono). Se lo fallisce muore all'istante, se lo supera non subisce alcun effetto.</p>
                </div>

                <!-- DEI PRIMORDIALI -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Nai – Dio dell'Acqua e delle Maree (Dio Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Uno dei tre dei primordiali creati da Sheridan per rendere il Mondo conosciuto abitabile, plasmando mari, oceani e maree.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Marea Protettiva):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Dimezza i danni da fuoco, acido e da tutto ciò che l'acqua rimuove o da cui protegge (es. fiamme, sostanze corrosive/sporco o tossine lavabili). L'effetto vale per te e per un solo alleato scelto nel momento in cui viene bersagliato da uno di questi elementi (puoi proteggere un solo alleato nell'intervallo tra due tuoi turni). <em>Eccezione Fulmine:</em> se l'attacco protetto/bersagliato è di tipo fulmine, non applica svantaggio, ma chi ne è colpito subisce il doppio dei danni.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Onda Travolgente):</strong> Danno Autoinflitto: <code>1d6</code> PF. Scagli un'onda d'acqua lunga 9 m e larga 3 m. Tutti i bersagli investiti devono effettuare un Tiro Salvezza su Destrezza: se fallito, subiscono <code>2d8</code> danni e cadono proni (A Terra); se superato, subiscono <code>1d8</code> danni. In entrambi i casi, il bersaglio viene spinto all'indietro di un numero di metri pari ai metri rimanenti dell'onda (ad esempio, se viene colpito a 2 m dall'origine, viene spinto di 7 m) più 5 m extra. Se durante la spinta impatta contro un ostacolo, subisce <code>2d4</code> danni aggiuntivi.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Nan – Dea della Terra (Dea Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Una dei tre dei primordiali creati da Sheridan per rendere il Mondo conosciuto abitabile, dando forma a continenti, montagne, rocce e fondali.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Bastione di Pietra):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Tutti gli alleati, compreso te, ottengono +2 alla Classe Armatura (CA).</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Evocazione del Golem):</strong> Danno Autoinflitto: <code>1d6</code> PF. Evoca un Golem che resta attivo finché Oltre Limite è attiva. Appena attivato Oltre Limite, il Golem tira l'Iniziativa; i suoi movimenti e azioni sono decisi dall'Oracolo. <em>Azione (Attacco):</em> può effettuare un attacco che infligge <code>1d6</code> danni. <em>Azione Bonus (Pietrificazione):</em> può tentare di pietrificare un nemico, che deve superare un Tiro Salvezza su Costituzione con CD 3 (senza applicare modificatori, vantaggi o svantaggi); se fallisce, il bersaglio è Pietrificato. <em>Guardia del Corpo:</em> quando l'Oracolo viene bersagliato da un attacco, il Golem subisce l'attacco al posto dell'Oracolo (1 volta per intervallo tra i due turni del Golem).</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Naga – Dio del Vento (Dio Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Uno dei tre dei primordiali creati da Sheridan per rendere il Mondo conosciuto abitabile, plasmando correnti d'aria, cieli, raffiche e tempeste di vento.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Raffica del Vento):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni +3 m al movimento, non puoi subire attacchi d'opportunità e tutti coloro che ti attaccano a distanza hanno Svantaggio al tiro per colpire.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Tempesta di Naga):</strong> Danno Autoinflitto: <code>1d6</code> PF. Scateni una tempesta di vento o un colpo turbinante che infligge <code>1d8</code> danni da vento e <code>1d4</code> danni taglienti alle creature nel suo raggio (entro 6 m). Le creature entro 6 m devono superare un Tiro Salvezza su Destrezza per uscire dalla tempesta; se non lo superano (o restano intrappolate senza superarlo), subiscono <code>1d4</code> danni taglienti.</p>
                </div>

                <!-- DEI MAGGIORI -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Byron – Il Signore delle Forze e della Guerra (Dio Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Divinità maggiore della forza bruta, del coraggio marziale e del fragore della battaglia, venerato da soldati, duellanti e comandanti.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Forza Inamovibile):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni Vantaggio a tutti gli attacchi in mischia e sei immune all'essere spinto, buttato A Terra o Trattenuto.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Furia della Legione):</strong> Danno Autoinflitto: <code>1d6</code> PF. Finché Oltre Limite è attiva, tu e i tuoi alleati infliggete <code>1d4</code> danni extra ai nemici.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Selia – La Regina della Notte e della Luna (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Divinità maggiore della notte, del chiarore lunare, dei segreti e dei sogni, legata all'osservazione silenziosa e al ritmo notturno del mondo.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Velo Lunare):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni Vantaggio alle prove di Furtività o Percezione al buio e nella penombra, e puoi vedere nel buio perdendo gli svantaggi che conseguono dal non vedere al buio.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Eclissi di Selia):</strong> Danno Autoinflitto: <code>1d6</code> PF. Crei una barriera/area di 6 m: al suo interno i nemici sono immersi nel buio, mentre tu e i tuoi alleati ottenete Scurovisione.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Ishtar – La Madre della Fertilità e della Vita (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Dea dell'agricoltura, della guarigione, dell'amore e della rinascita. Veglia sui raccolti e sulla prosperità delle comunità mortali, contrapponendosi all'influenza cupa di Equinox.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Benedizione della Crescita):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Quando attivi la capacità, tu e fino a 3 alleati entro 9 m recuperate immediatamente PF effettivi pari a <code>2d6 + Modificatore</code>. Finché mantieni i PF Temp, rigeneri 3 PF effettivi all'inizio di ogni tuo turno.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Sangue della Terra):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>2d6</code> danni radiosi extra in mischia. Inoltre, tu e tutti gli alleati entro 6 m guadagnate un bonus di <code>+1d6</code> a tutti i Tiri Salvezza fino al tuo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Echidna – Madre dei Mostri e delle Profondità (Divinità Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Una divinità primordiale e temuta, legata ai luoghi selvaggi, alle creature mostruose nascoste nelle caverne e ai mari più oscuri e inesplorati.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Scaglie degli Abissi):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Finché possiedi questi PF Temp, ottieni Resistenza ai danni contundenti, perforanti e taglienti da armi non magiche e chi ti colpisce in mischia subisce <code>2d4</code> danni da acido.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Morso dell'Abisso):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>2d6</code> danni da acido extra in mischia. Il nemico deve superare un Tiro Salvezza su Costituzione oppure rimane Incapace (Incapacitated) fino alla fine del suo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Solenis – Dea del Giorno e del Sole (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Divinità maggiore della luce diurna, del calore vitale, della verità e della chiarezza.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Raggio dell'Alba):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ai tuoi attacchi si aggiunge <code>1d6</code> danni radiosi; chi viene colpito deve superare un Tiro Salvezza su Costituzione (contro la tua CD divina) oppure subisce la condizione Accecato.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Vampa Solare):</strong> Danno Autoinflitto: <code>1d6</code> PF. Sei immune ai danni radiosi e da fuoco. Ogni volta che inizia il turno di qualsiasi nemico, quel nemico deve superare un Tiro Salvezza su Costituzione con CD 5 (senza applicare modificatori, vantaggi o svantaggi): se non lo supera, subisce la condizione Accecato.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Vespera – La Signora dei Cieli e dei Fulmini (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Dea delle tempeste, dei venti impetuosi e dei fulmini. Rappresenta la potenza imprevedibile della natura, temuta e rispettata dai marinai e da chiunque sfidi i cieli aperti.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Scudo Elettrico):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. La tua velocità raddoppia, ottieni 18 m e non provochi mai attacchi d'opportunità; se passi a meno di 1 m da un nemico durante il primo turno in cui questa abilità è attiva, quel nemico subisce <code>1d4</code> danni da fulmine.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Furia della Tempesta):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>2d6</code> danni da fulmine extra al bersaglio, e fulmini d'arco colpiscono fino a 2 altre creature entro 4,5 m infliggendo loro lo stesso danno.</p>
                </div>

                <!-- DEI MINORI -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Aisu – Il Custode del Ghiaccio (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Divinità minore delle nevi perenni, del freddo e della conservazione. Viene venerato dai popoli delle tundre e dai viandanti che affrontano le montagne invernali.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Armatura di Brina):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni Immunità al danno da freddo. Qualsiasi nemico che ti colpisce in mischia o si muove entro 1,5 m da te ha la propria velocità ridotta a 0 per quel turno.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Morsa Gelida):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d10</code> danni da freddo extra in mischia e il bersaglio è Pietrificato fino alla fine del suo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Fion – Il Bardo Celeste (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Dio minore dell'arte, della musica, della poesia e dell'eloquenza. Si dice che ispiri gli artisti e i bardi nei momenti di maggiore creatività.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Eco Armonico):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Rimuovi qualsiasi condizione di controllo mentale o di paura da te e da tutti gli alleati entro 9 m. Finché hai i PF Temp, tu e i tuoi alleati entro 9 m avete Vantaggio a tutti i tiri per colpire.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Ruggito Sonoro):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d10</code> danni extra in un cono di 4,5 m dietro al bersaglio. I nemici colpiti devono superare un Tiro Salvezza su Forza oppure vengono buttati A Terra.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Itoria – La Signora dei Sentieri e dei Mercanti (Dea Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Dea protettrice dei viaggiatori, delle carovane, delle strade e del commercio sicuro tra le città del mondo conosciuto.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Passo Fluido):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Sei immune a terreno difficile, paralisi e rallentamenti. Ottieni un bonus di +3 ai Tiri Salvezza su Destrezza.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Spostamento Rapido):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d8</code> danni perforanti o da forza extra in mischia e ti teletrasporti immediatamente fino a 9 m in uno spazio libero visibile senza provocare attacchi d'opportunità.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Linden – Lo Spirito dei Boschi Antichi (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Divinità minore protettrice delle foreste secolari, della natura incontaminata e dei druidi che traggono potere dalla terra.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Pelle di Legno):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Riduci tutti i danni subiti di un valore fisso pari al tuo Modificatore di Caratteristica (minimo 3) prima di applicarli ai PF Temp.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Impulso Selvaggio):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d8</code> danni da veleno extra in mischia e il bersaglio rimane Avvelenato (Poisoned) per 1 minuto (può ripetere il Tiro Salvezza alla fine di ogni suo turno).</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Sven – Il Fabbro delle Stelle (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Dio minore dell'artigianato, della metallurgia e del fuoco sacro. A lui si rivolgono i fabbri e i creatori di oggetti magici per ottenere manufatti perfetti.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Tempra Astrale):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Le tue armi ignorano qualsiasi resistenza o immunità al danno, e aggiungi +2 fisso ai tiri per colpire e ai danni.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Mazzuolata della Forgia):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d10</code> danni contundenti o da fuoco extra in mischia e distruggi temporaneamente la guardia del nemico, riducendo la sua Classe Armatura di -2 fino all'inizio del tuo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Vestal – Il Custode del Focolare e della Famiglia (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.5;"><strong>Lore:</strong> Divinità minore protettrice della casa, dell'ospitalità, dei legami familiari e dei rifugi sicuri contro le avversità esterne.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eredità Divina (Focolare Protetto):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code> a te. Tutti gli alleati entro 6 m da te guadagnano lo stesso identico ammontare di PF Temp che hai ottenuto tu.</p>
                    <p style="margin: 0; line-height: 1.5;"><strong>Oltre Limite (Sacrificio di Protezione):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d8</code> danni radiosi extra in mischia. Finché Oltre Limite è attiva, puoi reindirizzare su di te gli attacchi diretti agli alleati entro 3 m senza consumare la tua Reazione.</p>
                </div>

                <!-- GEOGRAFIA E REGNI -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h3 style="margin: 0 0 6px 0; text-align: left;">Geografia e Regni</h3>
                    <p style="margin: 0; line-height: 1.55; color: #ccc;">Le terre, le capitali, le fazioni attive, i personaggi di spicco e gli eventi dei regni del <strong>Mondo conosciuto</strong>.</p>
                </div>

                <!-- DORADO -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Dorado (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Fratellanza del Ghiaccio Eterno</strong> <em>(Esercito / Custodi)</em> – Guardiani delle tundre e dei passi montani legati ad Aisu: mantengono l'equilibrio nei territori gelidi e non intervengono nelle guerre del sud.</li>
                        <li><strong>Figli della Frattura</strong> <em>(Religiosi fanatici / Cultisti)</em> – Cultisti che venerano la spaccatura nel cielo e le creature aberranti, cercando di allargare la Frattura per "rifare" il mondo.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Comandante Vaelen della Fratellanza</strong> <em>(di stanza a Deridon)</em> – Veterano che guida le pattuglie ai confini della tundra e vigila sui movimenti sospetti vicino ai varchi montani.</li>
                        <li><strong>Reggente Kaelen di Luz</strong> – Governante pragmatico della capitale, costretto a bilanciare l'indipendenza del regno con l'aiuto militare della Fratellanza.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Luz</strong> <em>(Capitale)</em> – Centro politico ed economico del regno, costruito attorno a sorgenti geotermiche e grandi bracieri perenni che permettono la vita anche nelle notti più rigide.</li>
                        <li><strong>Deridon, Faricon, Sorm, Valeria, Crowlei</strong> <em>(Città principali)</em> – Insediamenti fortificati distribuiti lungo i passi montani, le coste ghiacciate e i confini della tundra, spesso presidiati dalla Fratellanza del Ghiaccio Eterno.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>La Veglia del Solstizio Gelido:</strong> Celebrazione annuale a Luz in cui si rinnova il patto di non ingerenza e difesa reciproca tra la corona e la Fratellanza del Ghiaccio Eterno.</li>
                        <li><strong>Le Sparizioni di Crowlei:</strong> Negli ultimi mesi diversi esploratori e carovane diretti verso il cuore della tundra non hanno fatto ritorno, alimentando voci su nuovi covi dei Figli della Frattura.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>La Grande Tundra e la Guerra Silenziosa:</strong> La distesa ghiacciata che occupa gran parte di Dorado non è affatto disabitata; al suo interno si combatte una guerra silenziosa tra le pattuglie della Fratellanza del Ghiaccio Eterno e le cellule nascoste dei Figli della Frattura, che sfruttano le bufere per spostarsi senza lasciare tracce.</li>
                        <li><strong>I Cristalli di Brina:</strong> Sotto il permafrost vicino a Sorm e Faricon si estraggono cristalli naturali che trattengono il freddo di Aisu; la Fratellanza li usa per forgiare armi e barriere, mentre i Figli della Frattura cercano di corromperli con l'energia delle aberrazioni.</li>
                    </ul>
                </div>

                <!-- DRAKORA -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Drakora (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Fratellanza del Ghiaccio Eterno</strong> <em>(Esercito / Custodi)</em> – Guardiani delle tundre e dei passi montani legati ad Aisu: mantengono l'equilibrio nei territori gelidi e non intervengono nelle guerre del sud.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Re/Reggente Alaric di Veld</strong> – Sovrano fiero e tradizionalista che governa Drakora puntando sull'alleanza strategica con la Fratellanza del Ghiaccio Eterno per mantenere inviolati i passi montani.</li>
                        <li><strong>Generale Soren "Scaglia di Brina"</strong> – Ex alto ufficiale della Fratellanza di Drakora, noto per aver guidato la difesa della città contro una creatura aberrante scesa dalle vette, ora ricordato con una grande statua nella capitale.</li>
                        <li><strong>Maestra Lyra di Ziloria</strong> – Custode degli archivi antichi e delle leggende sui draghi primordiali, convinta che sotto i ghiacci di Drakora dormano ancora antichi segreti legati alla creazione di Nan e Aisu.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Veld</strong> <em>(Capitale)</em> – Antica roccaforte incastonata tra picchi innevati e altopiani battuti dal vento, sede della corona di Drakora e del consiglio militare che coordina le difese montane insieme alla Fratellanza.</li>
                        <li><strong>Ziloria, Draconor, Fostil, Elden, Palven</strong> <em>(Città principali)</em> – Insediamenti fortificati distribuiti lungo le gole montane, le valli glaciali e i punti di vedetta più esposti del regno.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Il Giuramento delle Vette (a Veld):</strong> Cerimonia decennale in cui i signori delle cinque città e i capi della Fratellanza del Ghiaccio Eterno si riuniscono nella capitale per rinnovare la difesa congiunta dei valichi montani.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Il Nome dei Draghi e le Ossature di Draconor:</strong> Secondo le leggende locali, le montagne di Drakora furono plasmate da Nan e raffreddate dal soffio di Aisu; nei pressi di Draconor affiorano dal ghiaccio colossali ossature pietrificate che gli abitanti credono appartenere agli antichi draghi guardiani del mondo.</li>
                        <li><strong>Le Fucine d'Altura di Palven:</strong> Nonostante il clima rigido, a Palven e Ziloria si lavora un metallo speciale estratto dalle vene profonde delle montagne, temprato nel ghiaccio perenne della Fratellanza per creare armature leggere ma resistentissime al gelo e agli artigli delle aberrazioni.</li>
                        <li><strong>Neutralità Armata:</strong> Seguendo il principio di non ingerenza della Fratellanza del Ghiaccio Eterno, Drakora non partecipa alle guerre politiche dei regni del sud, ma chiunque tenti di attraversare i suoi passi con eserciti viene respinto senza eccezioni.</li>
                    </ul>
                </div>

                <!-- PRAKORA -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0;">Prakora (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Fratellanza del Ghiaccio Eterno</strong> <em>(Esercito / Custodi)</em> – Guardiani delle tundre e dei passi montani legati ad Aisu: mantengono l'equilibrio nei territori gelidi e non intervengono nelle guerre del sud.</li>
                        <li><strong>Rondini del Crepuscolo</strong> <em>(Ladri / Infiltrati)</em> – Abili scassinatori e recuperatori che operano di notte per salvare prigionieri e sottrarre artefatti pericolosi.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Alto Custode Bram di Skar</strong> – Ufficiale della Fratellanza del Ghiaccio Eterno che coordina i posti di blocco verso la tundra e vigila affinché il contrabbando non porti artefatti instabili nell'entroterra.</li>
                        <li><strong>Governatore Orlov di Nol</strong> – Dignitario astuto della capitale, consapevole che le Rondini del Crepuscolo spesso sbrigano il lavoro sporco che la guardia ufficiale non può compiere apertamente.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>Nol</strong> <em>(Capitale)</em> – Centro amministrativo e crocevia del regno, dove palazzi fortificati, mercati coperti e vicoli stretti creano un continuo gioco di potere alla luce del giorno e di operazioni clandestine al calar della sera.</li>
                        <li><strong>Dacha, Gorasto, Tiosta, Negamo, Portagor, Skar</strong> <em>(Città principali)</em> – Avamposti, centri d'estrazione e snodi commerciali distribuiti tra le terre fredde e la costa: Portagor spicca come approdo marittimo esposto ai venti gelidi, mentre Skar e Dacha presidiano le zone più aspre verso la grande tundra.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>La Notte delle Lanterne Spente a Nol:</strong> Antica tradizione cittadina durante la quale le luci di molti distretti vengono abbassate per onorare i caduti del passato; le Rondini del Crepuscolo approfittano del buio per completare recuperi ad alto rischio, mentre la Fratellanza pattuglia i perimetri esterni.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.5;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.5;">
                        <li><strong>L'Equilibrio nella Grande Tundra:</strong> Nella porzione di grande tundra che tocca Prakora, la Fratellanza del Ghiaccio Eterno sorveglia le rotte visibili e i ghiacci aperti, mentre le Rondini del Crepuscolo sfruttano crepacci, grotte di ghiaccio e notti polari per infiltrarsi in vecchi rifugi abbandonati e recuperare oggetti pericolosi.</li>
                        <li><strong>Il Patto Tacito dei Vicoli:</strong> Nonostante i loro metodi opposti—la disciplina marziale della Fratellanza e la furtività delle Rondini—tra le due fazioni esiste un rispetto non detto quando si tratta di contenere le minacce nate dalla Frattura: la Fratellanza blocca le invasioni dal gelo, le Rondini sottraggono gli artefatti corrotti prima che finiscano in mano a cultisti.</li>
                        <li><strong>I Segnali di Ghiaccio:</strong> Lungo i sentieri tra Dacha, Gorasto, Tiosta e Negamo, i viaggiatori esperti sanno leggere i piccoli segni incisi sul ghiaccio o sui tronchi: alcuni indicano rifugi sicuri o avvisi di pericolo lasciati da guide locali e dalle Rondini del Crepuscolo.</li>
                    </ul>
                </div>

                <!-- FAZIONI E GILDE -->
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; text-align: left;">
                    <h3 style="margin: 0 0 6px 0; text-align: left;">Fazioni e Gilde</h3>
                    <p style="color: #aaa; font-style: italic; margin: 0; text-align: left;">[Inserisci qui ordini cavallereschi, organizzazioni segrete o gilde di assassini]</p>
                </div>
            </div>
        `;

        document.body.appendChild(modalEnciclopedia);

        // Evento per chiudere la schermata
        document.getElementById('chiudi-enciclopedia').addEventListener('click', () => {
            modalEnciclopedia.style.display = 'none';
        });

        // Evento per la ricerca in tempo reale (stile Ctrl+F)
        const inputRicerca = document.getElementById('input-ricerca-enciclopedia');
        inputRicerca.addEventListener('input', (e) => {
            const testoCercato = e.target.value.toLowerCase();
            const elementiVoce = document.querySelectorAll('.enciclopedia-item');

            elementiVoce.forEach(item => {
                const testoVoce = item.textContent.toLowerCase();
                if (testoVoce.includes(testoCercato)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    } else {
        modalEnciclopedia.style.display = 'block';
    }
}
