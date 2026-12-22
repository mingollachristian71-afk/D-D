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
            font-family: sans-serif; text-align: left; box-sizing: border-box;
        `;

        modalEnciclopedia.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2 style="margin: 0; text-align: left;">Enciclopedia del Mondo</h2>
                <button id="chiudi-enciclopedia" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
            </div>

            <!-- Barra di ricerca stile Ctrl+F -->
            <div style="margin: 15px 0; display: flex; flex-wrap: wrap; gap: 10px;">
                <input type="text" id="input-ricerca-enciclopedia" placeholder="Cerca nell'enciclopedia (es. storia, divinità, Sheridan, Byron, Aisu, Dorado, regni, fazioni...)" style="flex: 1; min-width: 220px; padding: 10px; font-size: 16px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; text-align: left; box-sizing: border-box;">
            </div>

            <!-- Contenitore delle voci dell'enciclopedia -->
            <div id="contenitore-testo-enciclopedia" style="margin: 0; padding: 0; text-align: left;">
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <div style="display: flex; align-items: center; justify-content: flex-start; gap: 10px; flex-wrap: wrap;">
                        <h3 style="margin: 0; text-align: left;">Storia del Mondo</h3>
                        <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#lore</span>
                    </div>
                    <h4 style="color: #ffaa00; margin: 10px 0 8px 0; text-align: left;">Il Mito della Creazione e della Grande Guerra</h4>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; text-align: left;">Si dice che a creare il <strong>Mondo conosciuto</strong> sia stato <strong>Sheridan, il Dio della Creazione</strong> il quale, dopo aver dato vita ai 3 dei primordiali <strong>Nai</strong> (Dio dell'Acqua e delle Maree), <strong>Nan</strong> (Dea della Terra) e <strong>Naga</strong> (Dio del Vento), ordinò loro di rendere il mondo abitabile.</p>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; text-align: left;">Dopo che i tre dei primordiali, con l'aiuto di Sheridan, ebbero completato l'opera, il Dio della Creazione donò la vita al mondo intero. Egli concesse piena libertà a coloro che erano nati sotto il suo volere di procreare e di plasmare il mondo come preferivano.</p>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; text-align: left;">Con il passare degli anni, il Dio della Creazione si vide costretto a generare nuove entità: gli dei maggiori e minori. Tuttavia, poco tempo dopo, qualcosa di inatteso prese forma dalla volontà stessa del Dio della Creazione e dalla necessità delle persone comuni: <strong>Equinox, il Dio della Morte</strong>.</p>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; text-align: left;">La verità che in pochi conoscono, tuttavia, è che Equinox non nacque per distruggere, né desiderò mai la sofferenza. In realtà, era un'entità nata dal benevolo bisogno di donare pace e riposo alle anime stanche, ponendo fine al dolore della mortalità. Ciononostante, Sheridan non sopportò l'idea che un'entità non prevista possedesse un potere così immenso e, divorato dall'invidia e dal rancore, gli mosse guerra. Equinox cercò in ogni modo di evitare il conflitto, ma fu trascinato con la forza in uno scontro devastante per difendere l'esistenza stessa dell'ordine naturale.</p>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; text-align: left;">Da quella che prese il nome di <strong>Grande Guerra</strong> scaturì uno scontro così feroce da lacerare la carne del mondo conosciuto. L'incredibile spaccatura nacque nel cielo e spalancò le porte a <strong>terribili mostri e creature aberranti</strong>, le cui piaghe infettarono la terra rendendo intere regioni <strong>del Mondo conosciuto</strong> del tutto inabitabili.</p>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; text-align: left;">Da quella Frattura, <strong>qualcosa di immenso e inarrestabile è nato</strong>... e spetta ora a chi è piccolo, nell'ombra, imbrigliare e gestire un potere immenso per ricucire ciò che è stato spezzato e restituire al mondo la stabilità che Sheridan ed Equinox hanno perduto.</p>
                </div>

                <!-- DIVINITÀ E PANTHEON -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <div style="display: flex; align-items: center; justify-content: flex-start; gap: 10px; flex-wrap: wrap;">
                        <h3 style="margin: 0; text-align: left;">Divinità e Pantheon</h3>
                        <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#pantheon</span>
                    </div>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; color: #ccc; text-align: left;">Il Pantheon del Mondo conosciuto comprende la Creazione e la Morte (<strong>Sheridan</strong> ed <strong>Equinox</strong>), i <strong>Tre Dei Primordiali</strong> (<strong>Nai</strong>, <strong>Nan</strong> e <strong>Naga</strong>), i <strong>Sei Dei Maggiori</strong> e i <strong>Sei Dei Minori</strong>. Ogni divinità concede un'<em>Eredità Divina</em> (PF Temp e beneficio passivo/tattico) e una forma di <em>Oltre Limite</em> (danno autoinflitto e potere ad alto impatto).</p>
                </div>

                <!-- CREAZIONE E MORTE -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Sheridan – Il Dio della Creazione (Creazione / Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Creatore del Mondo conosciuto e generatore degli dei maggiori e minori. Ha dato origine al mondo e alla vita, ordinando ai tre dei primordiali Nai, Nan e Naga di renderlo abitabile e concedendo libertà di plasmare l'esistenza. Spinto però dall'invidia e dal rancore verso il potere inatteso di Equinox, ha scatenato la Grande Guerra che ha lacerato il cielo e aperto le porte alla Frattura.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Soffio della Genesi):</strong> PF Temp: <code>2d12 + Modificatore di Caratteristica</code>. Finché possiedi questi PF Temp, puoi usare un'Azione Bonus per tirare <code>1d4</code> e curare tutti gli alleati (entro 9 m / visibili) di PF effettivi pari al risultato ottenuto.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Dominio della Creazione):</strong> Danno Autoinflitto: <code>2d6</code> PF. Crei una barriera sferica del raggio di 9 m centrata su di te. Le creature (alleati e nemici) che si trovano all'interno non possono uscirne, mentre quelle all'esterno possono attraversarla per entrare solo superando una prova di caratteristica su Saggezza (contro la tua CD divina).</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Condizioni di Chiusura:</strong> La barriera (e con essa Oltre Limite) si disattiva immediatamente se l'Oracolo esce volontariamente dalla zona (non può essere spinto, trascinato o teletrasportato fuori in alcun modo) oppure se all'interno non rimane nessun altro alleato o nemico vivo oltre all'Oracolo stesso.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Potere nell'Arena:</strong> Finché l'Oracolo resta all'interno della barriera, dispone di 3 Azioni per turno invece di 1; può spendere ciascuna azione per attivare l'abilità di Eredità Divina di una qualsiasi delle divinità con cui ha stipulato un contratto (1 azione per ogni abilità).</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Equinox – Il Dio della Morte (Morte / Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Dio della Morte e del riposo finale. Nato dal bisogno benevolo delle persone comuni e dalla volontà stessa di Sheridan per donare pace alle anime stanche e porre fine al dolore della mortalità. Pur essendo una figura pura e compassionevole che cercò in ogni modo di evitare lo scontro, fu trascinato con la forza nella Grande Guerra dall'invidia di Sheridan per difendere l'ordine naturale.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Eco della Fine):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ogni volta che l'Oracolo ferisce un nemico con un'Azione, tira <code>1d4</code>: il risultato diventa un danno (necrotico o da forza a seconda della tua scelta) che subiscono tutti i nemici entro 5 m, incluso il bersaglio già colpito.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Sentenza di Equinox):</strong> Danno Autoinflitto: <code>1d6</code> PF.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Ritorsione su Attacco:</strong> Quando un nemico attacca te o un alleato entro 12 m, deve superare un Tiro Salvezza su Costituzione: se lo fallisce, subisce il doppio del danno che avrebbe inflitto all'alleato; se lo supera, l'attacco colpisce comunque l'alleato e il nemico subisce lo stesso identico ammontare di danno subito dall'alleato.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Sentenza Istantanea (Azione):</strong> Invece di attaccare, puoi usare la tua Azione per costringere un nemico a superare un Tiro Salvezza su Costituzione con CD 3: a questo tiro non si possono applicare modificatori, vantaggi o svantaggi (vale il valore puro del dado, quindi 1 e 2 falliscono). Se lo fallisce muore all'istante, se lo supera non subisce alcun effetto.</p>
                </div>

                <!-- DEI PRIMORDIALI -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Nai – Dio dell'Acqua e delle Maree (Dio Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Uno dei tre dei primordiali creati da Sheridan per rendere il Mondo conosciuto abitabile, plasmando mari, oceani e maree.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Marea Protettiva):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Dimezza i danni da fuoco, acido e da tutto ciò che l'acqua rimuove o da cui protegge (es. fiamme, sostanze corrosive/sporco o tossine lavabili). L'effetto vale per te e per un solo alleato scelto nel momento in cui viene bersagliato da uno di questi elementi (puoi proteggere un solo alleato nell'intervallo tra due tuoi turni). <em>Eccezione Fulmine:</em> se l'attacco protetto/bersagliato è di tipo fulmine, non applica svantaggio, ma chi ne è colpito subisce il doppio dei danni.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Onda Travolgente):</strong> Danno Autoinflitto: <code>1d6</code> PF. Scagli un'onda d'acqua lunga 9 m e larga 3 m. Tutti i bersagli investiti devono effettuare un Tiro Salvezza su Destrezza: se fallito, subiscono <code>2d8</code> danni e cadono proni (A Terra); se superato, subiscono <code>1d8</code> danni. In entrambi i casi, il bersaglio viene spinto all'indietro di un numero di metri pari ai metri rimanenti dell'onda (ad esempio, se viene colpito a 2 m dall'origine, viene spinto di 7 m) più 5 m extra. Se durante la spinta impatta contro un ostacolo, subisce <code>2d4</code> danni aggiuntivi.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Nan – Dea della Terra (Dea Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Una dei tre dei primordiali creati da Sheridan per rendere il Mondo conosciuto abitabile, dando forma a continenti, montagne, rocce e fondali.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Bastione di Pietra):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Tutti gli alleati, compreso te, ottengono +2 alla Classe Armatura (CA).</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Evocazione del Golem):</strong> Danno Autoinflitto: <code>1d6</code> PF. Evoca un Golem che resta attivo finché Oltre Limite è attiva. Appena attivato Oltre Limite, il Golem tira l'Iniziativa; i suoi movimenti e azioni sono decisi dall'Oracolo. <em>Azione (Attacco):</em> può effettuare un attacco che infligge <code>1d6</code> danni. <em>Azione Bonus (Pietrificazione):</em> può tentare di pietrificare un nemico, che deve superare un Tiro Salvezza su Costituzione con CD 3 (senza applicare modificatori, vantaggi o svantaggi); se fallisce, il bersaglio è Pietrificato. <em>Guardia del Corpo:</em> quando l'Oracolo viene bersagliato da un attacco, il Golem subisce l'attacco al posto dell'Oracolo (1 volta per intervallo tra i due turni del Golem).</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Naga – Dio del Vento (Dio Primordiale)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Uno dei tre dei primordiali creati da Sheridan per rendere il Mondo conosciuto abitabile, plasmando correnti d'aria, cieli, raffiche e tempeste di vento.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Raffica del Vento):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni +3 m al movimento, non puoi subire attacchi d'opportunità e tutti coloro che ti attaccano a distanza hanno Svantaggio al tiro per colpire.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Tempesta di Naga):</strong> Danno Autoinflitto: <code>1d6</code> PF. Scateni una tempesta di vento o un colpo turbinante che infligge <code>1d8</code> danni da vento e <code>1d4</code> danni taglienti alle creature nel suo raggio (entro 6 m). Le creature entro 6 m devono superare un Tiro Salvezza su Destrezza per uscire dalla tempesta; se non lo superano (o restano intrappolate senza superarlo), subiscono <code>1d4</code> danni taglienti.</p>
                </div>

                <!-- DEI MAGGIORI -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Byron – Il Signore delle Forze e della Guerra (Dio Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Divinità maggiore della forza bruta, del coraggio marziale e del fragore della battaglia, venerato da soldati, duellanti e comandanti.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Forza Inamovibile):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni Vantaggio a tutti gli attacchi in mischia e sei immune all'essere spinto, buttato A Terra o Trattenuto.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Furia della Legione):</strong> Danno Autoinflitto: <code>1d6</code> PF. Finché Oltre Limite è attiva, tu e i tuoi alleati infliggete <code>1d4</code> danni extra ai nemici.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Selia – La Regina della Notte e della Luna (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Divinità maggiore della notte, del chiarore lunare, dei segreti e dei sogni, legata all'osservazione silenziosa e al ritmo notturno del mondo.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Velo Lunare):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni Vantaggio alle prove di Furtività o Percezione al buio e nella penombra, e puoi vedere nel buio perdendo gli svantaggi che conseguono dal non vedere al buio.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Eclissi di Selia):</strong> Danno Autoinflitto: <code>1d6</code> PF. Crei una barriera/area di 6 m: al suo interno i nemici sono immersi nel buio, mentre tu e i tuoi alleati ottenete Scurovisione.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Ishtar – La Madre della Fertilità e della Vita (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Dea dell'agricoltura, della guarigione, dell'amore e della rinascita. Veglia sui raccolti e sulla prosperità delle comunità mortali, contrapponendosi all'influenza cupa di Equinox.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Benedizione della Crescita):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Quando attivi la capacità, tu e fino a 3 alleati entro 9 m recuperate immediatamente PF effettivi pari a <code>2d6 + Modificatore</code>. Finché mantieni i PF Temp, rigeneri 3 PF effettivi all'inizio di ogni tuo turno.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Sangue della Terra):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>2d6</code> danni radiosi extra in mischia. Inoltre, tu e tutti gli alleati entro 6 m guadagnate un bonus di <code>+1d6</code> a tutti i Tiri Salvezza fino al tuo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Echidna – Madre dei Mostri e delle Profondità (Divinità Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Una divinità primordiale e temuta, legata ai luoghi selvaggi, alle creature mostruose nascoste nelle caverne e ai mari più oscuri e inesplorati.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Scaglie degli Abissi):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Finché possiedi questi PF Temp, ottieni Resistenza ai danni contundenti, perforanti e taglienti da armi non magiche e chi ti colpisce in mischia subisce <code>2d4</code> danni da acido.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Morso dell'Abisso):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>2d6</code> danni da acido extra in mischia. Il nemico deve superare un Tiro Salvezza su Costituzione oppure rimane Incapace (Incapacitated) fino alla fine del suo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Solenis – Dea del Giorno e del Sole (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Divinità maggiore della luce diurna, del calore vitale, della verità e della chiarezza.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Raggio dell'Alba):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ai tuoi attacchi si aggiunge <code>1d6</code> danni radiosi; chi viene colpito deve superare un Tiro Salvezza su Costituzione (contro la tua CD divina) oppure subisce la condizione Accecato.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Vampa Solare):</strong> Danno Autoinflitto: <code>1d6</code> PF. Sei immune ai danni radiosi e da fuoco. Ogni volta che inizia il turno di qualsiasi nemico, quel nemico deve superare un Tiro Salvezza su Costituzione con CD 5 (senza applicare modificatori, vantaggi o svantaggi): se non lo supera, subisce la condizione Accecato.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Vespera – La Signora dei Cieli e dei Fulmini (Dea Maggiore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Dea delle tempeste, dei venti impetuosi e dei fulmini. Rappresenta la potenza imprevedibile della natura, temuta e rispettata dai marinai e da chiunque sfidi i cieli aperti.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Scudo Elettrico):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. La tua velocità raddoppia, ottieni 18 m e non provochi mai attacchi d'opportunità; se passi a meno di 1 m da un nemico durante il primo turno in cui questa abilità è attiva, quel nemico subisce <code>1d4</code> danni da fulmine.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Furia della Tempesta):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>2d6</code> danni da fulmine extra al bersaglio, e fulmini d'arco colpiscono fino a 2 altre creature entro 4,5 m infliggendo loro lo stesso danno.</p>
                </div>

                <!-- DEI MINORI -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Aisu – Il Custode del Ghiaccio (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Divinità minore delle nevi perenni, del freddo e della conservazione. Viene venerato dai popoli delle tundre e dai viandanti che affrontano le montagne invernali.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Armatura di Brina):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Ottieni Immunità al danno da freddo. Qualsiasi nemico che ti colpisce in mischia o si muove entro 1,5 m da te ha la propria velocità ridotta a 0 per quel turno.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Morsa Gelida):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d10</code> danni da freddo extra in mischia e il bersaglio è Pietrificato fino alla fine del suo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Fion – Il Bardo Celeste (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Dio minore dell'arte, della musica, della poesia e dell'eloquenza. Si dice che ispiri gli artisti e i bardi nei momenti di maggiore creatività.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Eco Armonico):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Rimuovi qualsiasi condizione di controllo mentale o di paura da te e da tutti gli alleati entro 9 m. Finché hai i PF Temp, tu e i tuoi alleati entro 9 m avete Vantaggio a tutti i tiri per colpire.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Ruggito Sonoro):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d10</code> danni extra in un cono di 4,5 m dietro al bersaglio. I nemici colpiti devono superare un Tiro Salvezza su Forza oppure vengono buttati A Terra.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Itoria – La Signora dei Sentieri e dei Mercanti (Dea Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Dea protettrice dei viaggiatori, delle carovane, delle strade e del commercio sicuro tra le città del mondo conosciuto.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Passo Fluido):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Sei immune a terreno difficile, paralisi e rallentamenti. Ottieni un bonus di +3 ai Tiri Salvezza su Destrezza.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Spostamento Rapido):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d8</code> danni perforanti o da forza extra in mischia e ti teletrasporti immediatamente fino a 9 m in uno spazio libero visibile senza provocare attacchi d'opportunità.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Linden – Lo Spirito dei Boschi Antichi (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Divinità minore protettrice delle foreste secolari, della natura incontaminata e dei druidi che traggono potere dalla terra.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Pelle di Legno):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Riduci tutti i danni subiti di un valore fisso pari al tuo Modificatore di Caratteristica (minimo 3) prima di applicarli ai PF Temp.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Impulso Selvaggio):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d8</code> danni da veleno extra in mischia e il bersaglio rimane Avvelenato (Poisoned) per 1 minuto (può ripetere il Tiro Salvezza alla fine di ogni suo turno).</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Sven – Il Fabbro delle Stelle (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Dio minore dell'artigianato, della metallurgia e del fuoco sacro. A lui si rivolgono i fabbri e i creatori di oggetti magici per ottenere manufatti perfetti.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Tempra Astrale):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code>. Le tue armi ignorano qualsiasi resistenza o immunità al danno, e aggiungi +2 fisso ai tiri per colpire e ai danni.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Mazzuolata della Forgia):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d10</code> danni contundenti o da fuoco extra in mischia e distruggi temporaneamente la guardia del nemico, riducendo la sua Classe Armatura di -2 fino all'inizio del tuo turno successivo.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Vestal – Il Custode del Focolare e della Famiglia (Dio Minore)</h4>
                    <p style="margin: 0 0 8px 0; line-height: 1.45; text-align: left;"><strong>Lore:</strong> Divinità minore protettrice della casa, dell'ospitalità, dei legami familiari e dei rifugi sicuri contro le avversità esterne.</p>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eredità Divina (Focolare Protetto):</strong> PF Temp: <code>1d12 + Modificatore di Caratteristica</code> a te. Tutti gli alleati entro 6 m da te guadagnano lo stesso identico ammontare di PF Temp che hai ottenuto tu.</p>
                    <p style="margin: 0; line-height: 1.45; text-align: left;"><strong>Oltre Limite (Sacrificio di Protezione):</strong> Danno Autoinflitto: <code>1d6</code> PF. Infliggi <code>1d8</code> danni radiosi extra in mischia. Finché Oltre Limite è attiva, puoi reindirizzare su di te gli attacchi diretti agli alleati entro 3 m senza consumare la tua Reazione.</p>
                </div>

                <!-- GEOGRAFIA E REGNI -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <div style="display: flex; align-items: center; justify-content: flex-start; gap: 10px; flex-wrap: wrap;">
                        <h3 style="margin: 0; text-align: left;">Geografia e Regni</h3>
                        <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#regni</span>
                    </div>
                    <p style="margin: 8px 0 0 0; line-height: 1.45; color: #ccc; text-align: left;">Le terre, le capitali, le fazioni attive, i personaggi di spicco e gli eventi dei regni del <strong>Mondo conosciuto</strong>.</p>
                </div>

                <!-- DORADO -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Dorado (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Fratellanza del Ghiaccio Eterno</strong> <em>(Esercito / Custodi)</em> – Guardiani delle tundre e dei passi montani legati ad Aisu: mantengono l'equilibrio nei territori gelidi e non intervengono nelle guerre del sud.</li>
                        <li><strong>Figli della Frattura</strong> <em>(Religiosi fanatici / Cultisti)</em> – Cultisti che venerano la spaccatura nel cielo e le creature aberranti, cercando di allargare la Frattura per "rifare" il mondo.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Comandante Vaelen della Fratellanza</strong> <em>(di stanza a Deridon)</em> – Veterano che guida le pattuglie ai confini della tundra e vigila sui movimenti sospetti vicino ai varchi montani.</li>
                        <li><strong>Reggente Kaelen di Luz</strong> – Governante pragmatico della capitale, costretto a bilanciare l'indipendenza del regno con l'aiuto militare della Fratellanza.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Luz</strong> <em>(Capitale)</em> – Centro politico ed economico del regno, costruito attorno a sorgenti geotermiche e grandi bracieri perenni che permettono la vita anche nelle notti più rigide.</li>
                        <li><strong>Deridon, Faricon, Sorm, Valeria, Crowlei</strong> <em>(Città principali)</em> – Insediamenti fortificati distribuiti lungo i passi montani, le coste ghiacciate e i confini della tundra, spesso presidiati dalla Fratellanza del Ghiaccio Eterno.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Veglia del Solstizio Gelido:</strong> Celebrazione annuale a Luz in cui si rinnova il patto di non ingerenza e difesa reciproca tra la corona e la Fratellanza del Ghiaccio Eterno.</li>
                        <li><strong>Le Sparizioni di Crowlei:</strong> Negli ultimi mesi diversi esploratori e carovane diretti verso il cuore della tundra non hanno fatto ritorno, alimentando voci su nuovi covi dei Figli della Frattura.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Grande Tundra e la Guerra Silenziosa:</strong> La distesa ghiacciata che occupa gran parte di Dorado non è affatto disabitata; al suo interno si combatte una guerra silenziosa tra le pattuglie della Fratellanza del Ghiaccio Eterno e le cellule nascoste dei Figli della Frattura, che sfruttano le bufere per spostarsi senza lasciare tracce.</li>
                        <li><strong>I Cristalli di Brina:</strong> Sotto il permafrost vicino a Sorm e Faricon si estraggono cristalli naturali che trattengono il freddo di Aisu; la Fratellanza li usa per forgiare armi e barriere, mentre i Figli della Frattura cercano di corromperli con l'energia delle aberrazioni.</li>
                    </ul>
                </div>

                <!-- DRAKORA -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Drakora (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Fratellanza del Ghiaccio Eterno</strong> <em>(Esercito / Custodi)</em> – Guardiani delle tundre e dei passi montani legati ad Aisu: mantengono l'equilibrio nei territori gelidi e non intervengono nelle guerre del sud.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Re/Reggente Alaric di Veld</strong> – Sovrano fiero e tradizionalista che governa Drakora puntando sull'alleanza strategica con la Fratellanza del Ghiaccio Eterno per mantenere inviolati i passi montani.</li>
                        <li><strong>Generale Soren "Scaglia di Brina"</strong> – Ex alto ufficiale della Fratellanza di Drakora, noto per aver guidato la difesa della città contro una creatura aberrante scesa dalle vette, ora ricordato con una grande statua nella capitale.</li>
                        <li><strong>Maestra Lyra di Ziloria</strong> – Custode degli archivi antichi e delle leggende sui draghi primordiali, convinta che sotto i ghiacci di Drakora dormano ancora antichi segreti legati alla creazione di Nan e Aisu.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Veld</strong> <em>(Capitale)</em> – Antica roccaforte incastonata tra picchi innevati e altopiani battuti dal vento, sede della corona di Drakora e del consiglio militare che coordina le difese montane insieme alla Fratellanza.</li>
                        <li><strong>Ziloria, Draconor, Fostil, Elden, Palven</strong> <em>(Città principali)</em> – Insediamenti fortificati distribuiti lungo le gole montane, le valli glaciali e i punti di vedetta più esposti del regno.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Giuramento delle Vette (a Veld):</strong> Cerimonia decennale in cui i signori delle cinque città e i capi della Fratellanza del Ghiaccio Eterno si riuniscono nella capitale per rinnovare la difesa congiunta dei valichi montani.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Nome dei Draghi e le Ossature di Draconor:</strong> Secondo le leggende locali, le montagne di Drakora furono plasmate da Nan e raffreddate dal soffio di Aisu; nei pressi di Draconor affiorano dal ghiaccio colossali ossature pietrificate che gli abitanti credono appartenere agli antichi draghi guardiani del mondo.</li>
                        <li><strong>Le Fucine d'Altura di Palven:</strong> Nonostante il clima rigido, a Palven e Ziloria si lavora un metallo speciale estratto dalle vene profonde delle montagne, temprato nel ghiaccio perenne della Fratellanza per creare armature leggere ma resistentissime al gelo e agli artigli delle aberrazioni.</li>
                        <li><strong>Neutralità Armata:</strong> Seguendo il principio di non ingerenza della Fratellanza del Ghiaccio Eterno, Drakora non partecipa alle guerre politiche dei regni del sud, ma chiunque tenti di attraversare i suoi passi con eserciti viene respinto senza eccezioni.</li>
                    </ul>
                </div>

                <!-- PRAKORA -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Prakora (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Fratellanza del Ghiaccio Eterno</strong> <em>(Esercito / Custodi)</em> – Guardiani delle tundre e dei passi montani legati ad Aisu: mantengono l'equilibrio nei territori gelidi e non intervengono nelle guerre del sud.</li>
                        <li><strong>Rondini del Crepuscolo</strong> <em>(Ladri / Infiltrati)</em> – Abili scassinatori e recuperatori che operano di notte per salvare prigionieri e sottrarre artefatti pericolosi.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Alto Custode Bram di Skar</strong> – Ufficiale della Fratellanza del Ghiaccio Eterno che coordina i posti di blocco verso la tundra e vigila affinché il contrabbando non porti artefatti instabili nell'entroterra.</li>
                        <li><strong>Governatore Orlov di Nol</strong> – Dignitario astuto della capitale, consapevole che le Rondini del Crepuscolo spesso sbrigano il lavoro sporco che la guardia ufficiale non può compiere apertamente.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Nol</strong> <em>(Capitale)</em> – Centro amministrativo e crocevia del regno, dove palazzi fortificati, mercati coperti e vicoli stretti creano un continuo gioco di potere alla luce del giorno e di operazioni clandestine al calar della sera.</li>
                        <li><strong>Dacha, Gorasto, Tiosta, Negamo, Portagor, Skar</strong> <em>(Città principali)</em> – Avamposti, centri d'estrazione e snodi commerciali distribuiti tra i confini settentrionali, l'entroterra e la costa: Portagor spicca come approdo marittimo esposto ai venti gelidi, mentre Skar e Dacha presidiano le zone più aspre verso la grande tundra.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Notte delle Lanterne Spente a Nol:</strong> Antica tradizione cittadina durante la quale le luci di molti distretti vengono abbassate per onorare i caduti del passato; le Rondini del Crepuscolo approfittano del buio per completare recuperi ad alto rischio, mentre la Fratellanza pattuglia i perimetri esterni.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>L'Equilibrio nella Grande Tundra:</strong> Nella porzione di grande tundra che tocca Prakora, la Fratellanza del Ghiaccio Eterno sorveglia le rotte visibili e i ghiacci aperti, mentre le Rondini del Crepuscolo sfruttano crepacci, grotte di ghiaccio e notti polari per infiltrarsi in vecchi rifugi abbandonati e recuperare oggetti pericolosi.</li>
                        <li><strong>Il Patto Tacito dei Vicoli:</strong> Nonostante i loro metodi opposti—la disciplina marziale della Fratellanza e la furtività delle Rondini—tra le due fazioni esiste un rispetto non detto quando si tratta di contenere le minacce nate dalla Frattura: la Fratellanza blocca le invasioni dal gelo, le Rondini sottraggono gli artefatti corrotti prima che finiscano in mano a cultisti.</li>
                        <li><strong>I Segnali di Ghiaccio:</strong> Lungo i sentieri tra Dacha, Gorasto, Tiosta e Negamo, i viaggiatori esperti sanno leggere i piccoli segni incisi sul ghiaccio o sui tronchi: alcuni indicano rifugi sicuri o avvisi di pericolo lasciati da guide locali e dalle Rondini del Crepuscolo.</li>
                    </ul>
                </div>

                <!-- MARENTIA -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Marentia (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Gilda dei Mille Sentieri</strong> <em>(Ladri / Mercanti / Guide)</em> – Rete vastissima di carovanieri, informatori e scassinatori legati a Itoria: vendono passaggi sicuri, mappe e segreti a chi paga.</li>
                        <li><strong>Borsa dei Dieci Veleno</strong> <em>(Ladri / Ricattatori)</em> – Sindacato criminale che controlla il contrabbando di droghe, schiavi e informazioni, eliminando chiunque intralci i loro affari.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Ammiraglio Torin</strong> – Comandante delle flotte costiere dei Dieci Veleni, incaricato di mantenere sicuri gli approdi e le rotte marittime di contrabbando pronte a partire ad est e circumnavigare l'intero mondo conosciuto.</li>
                        <li><strong>Capitana Mara di Peyston</strong> – Guida d'élite della Gilda dei Mille Sentieri, specializzata nella scorta fluviale e terrestre lungo i corsi d'acqua e i confini del regno.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Velanix</strong> <em>(Capitale)</em> – Grande città fortificata affacciata sul mare, centro amministrativo, militare e portuale di Marentia.</li>
                        <li><strong>Largion, Wingsert, Srofian, Rostarin, Peyston</strong> <em>(Città principali)</em> – Insediamenti e snodi fluviali/costieri distribuiti tra i confini settentrionali, l'entroterra e il grande fiume.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Contrabbando delle Chiuse:</strong> Indagini e scaramucce svolte dai Mille Sentieri lungo i corsi d'acqua attorno a Peyston e Srofian per smantellare traffici illegali gestiti dalla Borsa dei Dieci Veleno.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>L'Asse Fluviale e Costiero:</strong> Il grande fiume che attraversa Marentia e sbocca verso sud rende Peyston un punto nevralgico per le carovane protette dalla Gilda dei Mille Sentieri.</li>
                        <li><strong>Mercati d'Ombra sulle Acque:</strong> Dove arrivano navi mercantili e convogli fluviali si insinua spesso la Borsa dei Dieci Veleno, sfruttando magazzini e moli secondari per far passare contrabbando e dossier compromettenti.</li>
                        <li><strong>Avamposti di Confine:</strong> Largion e Peyston sorvegliano i settori più a nord, facendo da filtro per viaggiatori, mercanti e corrieri in arrivo dalle regioni limitrofe.</li>
                    </ul>
                </div>

                <!-- BELMONTE -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Belmonte (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Sorellanza del Germoglio Verde</strong> <em>(Religiosi / Druidi)</em> – Custodi devoti a Ishtar e Linden che curano le terre contaminate, rigenerano i campi e proteggono i raccolti.</li>
                        <li><strong>Gilda dei Mille Sentieri</strong> <em>(Ladri / Mercanti / Guide)</em> – Rete vastissima di carovanieri, informatori e scassinatori legati a Itoria: vendono passaggi sicuri, mappe e segreti a chi paga.</li>
                        <li><strong>Predatori della Tempesta Nera</strong> <em>(Esercito / Corsari)</em> – Incursori e pirati brutali che sfruttano le tempeste per affondare navi e saccheggiare città costiere.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Madre Sylva di Runis</strong> – Esponente della Sorellanza del Germoglio Verde, impegnata nella tutela delle terre fertili e fluviali attorno a Runis.</li>
                        <li><strong>Maestro Cassian di Tir</strong> – Coordinatore locale della Gilda dei Mille Sentieri nella capitale, abile a procurare mappe fluviali, guide e informazioni riservate.</li>
                        <li><strong>Capitano Draven "Pinna Nera" di Novora</strong> – Incursore legato ai Predatori della Tempesta Nera, noto per le razzie improvvise tra l'isola di Novora, Virni e le coste meridionali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Tir</strong> <em>(Capitale)</em> – Grande città cinta da mura e attraversata dal fiume, cuore politico e commerciale di Belmonte.</li>
                        <li><strong>Virni, Novora, Runis, Gramaz, Silph</strong> <em>(Città principali)</em> – Centri costieri, insulari, fluviali e di confine, tra cui l'isola di Novora, la penisola settentrionale di Virni e l'approdo meridionale di Silph.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Festa del Raccolto Fluviale a Tir:</strong> Celebrazione legata alla fertilità delle terre irrigate dal fiume, sostenuta dalla Sorellanza del Germoglio Verde per benedire le semine e i raccolti.</li>
                        <li><strong>L'Allarme delle Coste di Silph e Novora:</strong> Ondate di incursioni marittime guidate dai Predatori della Tempesta Nera che mettono alla prova le rotte costiere e insulari.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Le Due Arterie d'Acqua:</strong> I rami fluviali che solcano Belmonte e scendono verso Tir e Silph rendono il regno fertile e vitale per la Sorellanza del Germoglio Verde, ma offrono anche rotte rapide di cui approfitta la Gilda dei Mille Sentieri.</li>
                        <li><strong>Isole e Promontori:</strong> Tra Novora e Virni i venti e le maree favoriscono gli agguati dei Predatori della Tempesta Nera, costringendo i mercanti a pagare guide esperte della Gilda dei Mille Sentieri per evitare imboscate.</li>
                        <li><strong>Confine Orientale:</strong> Gramaz presidia il margine orientale del regno, fungendo da snodo di passaggio per chi viaggia tra le terre di Belmonte e l'area del grande fiume.</li>
                    </ul>
                </div>

                <!-- ORISTAM -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Oristam (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Accademia delle Cinque Vie</strong> <em>(Studiosi / Mercenari)</em> – Ordine di studiosi, duellanti e consiglieri che studia la Grande Guerra e il Pantheon senza schierarsi, vendendo consulenze e artefatti.</li>
                        <li><strong>Signori della Notte Vuota</strong> <em>(Religiosi / Corrotti)</em> – Setta che perverte la notte e i sogni di Selia per intrappolare le menti in incubi e rubare ricordi.</li>
                        <li><strong>Legione del Bastione di Pietra</strong> <em>(Esercito)</em> – Fanteria pesante e ingegneri legati a Nan che costruiscono trincee, mura e difese incrollabili nei punti critici del fronte.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Maestro Valerius di Mecraon</strong> – Studioso di alto rango dell'Accademia delle Cinque Vie nella capitale nonché ultimo dei grandi maghi ancora in vita, dedito all'analisi di reliquie e cronache della Grande Guerra.</li>
                        <li><strong>Comandante Branko di Format</strong> – Ufficiale della Legione del Bastione di Pietra di stanza presso i passaggi e i confini meridionali/occidentali, esperto in fortificazioni e difese.</li>
                        <li><strong>L'Onirico Senza Volto di Ignira</strong> – Figura inquietante legata ai Signori della Notte Vuota, sospettata di manipolare i sogni e sottrarre memorie tra le valli e i borghi settentrionali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Mecraon</strong> <em>(Capitale)</em> – Città fortificata nel cuore settentrionale del regno, sede del potere e centro di studi e amministrazione.</li>
                        <li><strong>Citra, Ignira, Gergaron, Format, Welsol, Bardon</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra la costa nord, i corsi d'acqua occidentali, i confini meridionali e il settore orientale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Simposio delle Cinque Vie a Mecraon:</strong> Incontro tra studiosi, duellanti e consiglieri dell'Accademia delle Cinque Vie per scambiare scoperte su artefatti antichi e stipulare contratti neutrali.</li>
                        <li><strong>Le Notti Senza Sogno di Ignira:</strong> Episodi ricorrenti di torpore innaturale e incubi condivisi che allarmano la popolazione locale e attirano l'attenzione degli studiosi su possibili attività dei Signori della Notte Vuota.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Bastioni e Valichi:</strong> La Legione del Bastione di Pietra trova in Oristam un terreno ideale per erigere opere difensive e presidiare i punti di accesso lungo i fiumi e le frontiere, come nei pressi di Format e Gergaron.</li>
                        <li><strong>Sapere Neutrale e Segreti:</strong> L'Accademia delle Cinque Vie mantiene la propria neutralità a Mecraon e Bardon, offrendo consulenze e ricerche anche quando emergono fenomeni legati ai Signori della Notte Vuota.</li>
                        <li><strong>Approdi a Nord:</strong> Citra affaccia sulle acque settentrionali, facendo da osservatorio e punto d'approdo lungo la costa nord del regno.</li>
                    </ul>
                </div>

                <!-- WESTEROS -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Westeros (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Sovrani del Sangue di Ferro</strong> <em>(Esercito / Tiranni)</em> – Esercito conquistatore che richiama l'orgoglio distorto di Sheridan, sottomettendo intere regioni con la forza bruta.</li>
                        <li><strong>Compagnia della Bilancia d'Oro</strong> <em>(Mercenari / Arbitri)</em> – Compagnia mercenaria che combatte per chi paga di più, ma rispetta i contratti alla lettera e media le tregue.</li>
                        <li><strong>Spade del Giuramento Spezzato</strong> <em>(Cavalieri)</em> – Cavalieri erranti che hanno rinunciato ai titoli nobiliari per difendere chi non ha voce né esercito.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Lord/Signore di Blix</strong> – Capo militare inflessibile legato ai Sovrani del Sangue di Ferro, che guida la forza del regno dalla grande roccaforte murata di Blix.</li>
                        <li><strong>Capitano mercenario Garrick di Korus</strong> – Esponente della Compagnia della Bilancia d'Oro, incaricato di far rispettare accordi commerciali e tregue lungo i moli e i passaggi occidentali.</li>
                        <li><strong>Sir Darian di Ildi</strong> – Cavalleressa errante delle Spade del Giuramento Spezzato che pattuglia l'entroterra tra Ildi e Alur, proteggendo villaggi e viandanti ignorati dalle campagne militari.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Blix</strong> <em>(Capitale)</em> – Ampia città fortificata cinta da mura e torri, centro del comando e del potere militare di Westeros.</li>
                        <li><strong>Vosin, Ildi, Alur, Korus, Rafito, Gakom</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra le frontiere settentrionali e orientali, il corso del grande fiume, il litorale occidentale e le coste meridionali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Parata di Ferro a Blix:</strong> Rassegna militare con cui i Sovrani del Sangue di Ferro mostrano la propria potenza e riaffermano il controllo sul regno.</li>
                        <li><strong>L'Arbitrato di Korus:</strong> Riunione tra mercanti, capi locali e mediatori della Compagnia della Bilancia d'Oro per risolvere dispute sui traffici fluviali e costieri senza spargimento di sangue.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Fiume e i Confini:</strong> Il grande corso d'acqua che attraversa Westeros verso sud-est funge sia da via di rifornimento sia da linea di tensione lungo i margini del regno, dove Vosin e Alur sorvegliano i settori più esposti.</li>
                        <li><strong>Approdi e Rotte Meridionali:</strong> Tra Korus, Rafito e Gakom il litorale alterna baie, insenature e tratti costieri battuti dalle correnti, offrendo terreno d'azione sia ai mercenari della Compagnia della Bilancia d'Oro sia alle missioni segrete delle Spade del Giuramento Spezzato.</li>
                        <li><strong>Cavalleria Fuori Rango:</strong> Anche dove l'autorità dei Sovrani del Sangue di Ferro è pesante, le Spade del Giuramento Spezzato operano in piccoli gruppi per soccorrere chi subisce abusi o requisizioni.</li>
                    </ul>
                </div>

                <!-- TARRAGON -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Tarragon (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Guardia del Focolare</strong> <em>(Esercito / Difensori)</em> – Milizie civiche e scudiere ispirate a Vestal che proteggono villaggi, rifugi e famiglie durante gli assedi e le invasioni.</li>
                        <li><strong>Vipera d'Ombra</strong> <em>(Assassini)</em> – Gilda di assassini spietati che elimina bersagli politici, giudici o testimoni per conto del miglior offerente senza alcun codice morale.</li>
                        <li><strong>Sussurro dei Vicoli</strong> <em>(Ladri / Assassini)</em> – Gilda urbana che gestisce il mercato nero delle città: non ha ideali buoni o cattivi, ma punisce severamente chi viola le regole del sottosuolo.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Comandante della Guardia di Wolfront</strong> – Ufficiale della Guardia del Focolare di stanza nella grande città murata di Wolfront, impegnata a difendere i quartieri e i rifugi civili dalle minacce interne ed esterne.</li>
                        <li><strong>La Vipera di Vozaga</strong> – Agente d'élite della Vipera d'Ombra che opera attorno al lago e agli snodi di Vozaga, colpendo bersagli scomodi con precisione letale.</li>
                        <li><strong>Il Mediatore dei Vicoli di Tretasia</strong> – Referente locale del Sussurro dei Vicoli, custode delle regole del mercato nero e delle vie clandestine verso il sud.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Wolfront</strong> <em>(Capitale)</em> – Grande città fortificata attraversata da corsi d'acqua, fulcro difensivo e amministrativo di Tarragon.</li>
                        <li><strong>Mest, Vozaga, Doin, Tretasia, Holmstrang</strong> <em>(Città principali)</em> – Insediamenti situati tra il settore settentrionale, l'area interna, i confini orientali, l'entroterra meridionale e il golfo.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Ronda dei Bracieri a Wolfront:</strong> Veglia civica organizzata dalla Guardia del Focolare per rafforzare la coesione dei quartieri e sorvegliare i punti d'accesso cittadini.</li>
                        <li><strong>I Delitti dell'Acqua Grigia:</strong> Una serie di eliminazioni mirate tra Vozaga e Holmstrang che mette in allarme le autorità e rivela l'intervento della Vipera d'Ombra e del Sussurro dei Vicoli.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Bacino e il Golfo:</strong> La confluenza dei corsi d'acqua attorno a Vozaga e l'ampia insenatura marittima che lambisce Holmstrang rendono Tarragon un crocevia vitale per i commerci e per le infiltrazioni.</li>
                        <li><strong>Legge del Sottosuolo:</strong> Nelle città più grandi e nei centri di passaggio come Mest, Doin e Tretasia, il Sussurro dei Vicoli mantiene un ordine spietato ma prevedibile nei bassifondi, entrando spesso in rotta di collisione con i contratti della Vipera d'Ombra.</li>
                        <li><strong>Difesa di Prossimità:</strong> A differenza di eserciti di conquista, la Guardia del Focolare punta sulla protezione diretta di case, mercati e rifugi, diventando il primo baluardo per gli abitanti.</li>
                    </ul>
                </div>

                <!-- CROWLEY -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Crowley (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Cavalieri del Vento Benedetto</strong> <em>(Cavalieri / Esploratori)</em> – Cavalieri su destrieri, legati a Naga, tengono aperte le rotte tra le regioni.</li>
                        <li><strong>Circolo delle Radici Antiche</strong> <em>(Druidi / Guardiani)</em> – Protettori delle foreste secolari devoti a Linden che impediscono il disboscamento selvaggio e l'espansione delle piaghe.</li>
                        <li><strong>Covi del Morso Abissale</strong> <em>(Ladri / Predoni)</em> – Banda di predoni e saccheggiatori legata alle profondità più oscure e ai mostri di Echidna, specializzata in imboscate e rapimenti.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Dama/Cavaliere di Moor</strong> – Esponente di spicco dei Cavalieri del Vento Benedetto legata alla grande città murata di Moor, impegnata a mantenere sicure le rotte marittime e costiere tra la terraferma e l'isola.</li>
                        <li><strong>Custode della Selva di Sirina</strong> – Druido del Circolo delle Radici Antiche attivo tra le aree boschive e fluviali vicino a Sirina, vigilante contro l'avanzata di piaghe e abbattimenti incontrollati.</li>
                        <li><strong>Il Predatore delle Scogliere di Krag</strong> – Capobanda dei Covi del Morso Abissale che organizza imboscate lungo i tratti costieri e le insenature attorno a Krag e Plun.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Moor</strong> <em>(Capitale)</em> – Grande città fortificata situata sull'isola omonima al largo della costa orientale, centro di controllo e snodo marittimo di Crowley.</li>
                        <li><strong>Sirina, Krag, Bisfans, Plun</strong> <em>(Città principali)</em> – Insediamenti distribuiti lungo i confini settentrionali/occidentali, la costa continentale, il margine sud-occidentale e il litorale sud-orientale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Staffetta del Vento:</strong> Corsa e pattugliamento periodico dei Cavalieri del Vento Benedetto per collegare i presidi costieri, Sirina e i punti d'imbarco verso Moor.</li>
                        <li><strong>La Marea Nera di Krag:</strong> Assalti coordinati dai Covi del Morso Abissale lungo la costa e i corsi d'acqua, contrastati dall'intervento rapido dei cavalieri e dei druidi del Circolo delle Radici Antiche.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>L'Isola di Moor e la Costa:</strong> Moor domina le acque al largo come una roccaforte insulare, mentre sulla terraferma Krag, Bisfans e Plun collegano i corsi d'acqua e il litorale in un territorio ricco di boschi, insenature e vie di passaggio.</li>
                        <li><strong>Boschi e Piaghe:</strong> Il Circolo delle Radici Antiche sorveglia con estrema attenzione le zone più verdi del regno, temendo che creature legate alle profondità o residui della Frattura possano corrompere il suolo.</li>
                        <li><strong>Agguati Lungo le Rotte:</strong> Le vie tra Bisfans, Plun e le coste sono bersaglio frequente dei Covi del Morso Abissale, rendendo fondamentale la rapidità dei Cavalieri del Vento Benedetto.</li>
                    </ul>
                </div>

                <!-- NATHEAS -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Natheas (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Ordine dell'Alba Solare</strong> <em>(Religiosi / Cavalieri)</em> – Cavalieri-sacerdoti legati a Solenis che pattugliano le strade e combattono le aberrazioni nate dalla Frattura.</li>
                        <li><strong>Fiamma della Forgia Oscura</strong> <em>(Artigiani / Sabotatori)</em> – Forgiatori corrotti che creano armi maledette, veleni ricavati dalle beste della Frattura e congegni d'assedio pensati per causare stragi.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Gran Cavaliere di Syadarlon</strong> – Esponente di spicco dell'Ordine dell'Alba Solare attivo nella grande città murata di Syadarlon, impegnato a mantenere sicure le vie interne e a contrastare le corruzioni nate dalla Frattura.</li>
                        <li><strong>Il Maestro delle Scaglie Nere di Tulga</strong> – Artefice clandestino legato alla Fiamma della Forgia Oscura, sospettato di sperimentare veleni tratti dalle bestie della Frattura e armi insidiose ai margini occidentali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Syadarlon</strong> <em>(Capitale)</em> – Grande città fortificata attraversata da un corso d'acqua, cuore politico, commerciale e difensivo di Natheas.</li>
                        <li><strong>Rintaro, Kintaro, Tulga, Masto, Kiolson, Pansal</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra le zone settentrionali e lacustri, i passaggi occidentali e meridionali, l'entroterra orientale e i corsi d'acqua verso est.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Veglia della Luce Alta a Syadarlon:</strong> Cerimonia promossa dall'Ordine dell'Alba Solare per benedire le vie principali del regno e richiamare i cittadini alla vigilanza contro le minacce della Frattura.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Crogiuolo Interno e le Vie d'Acqua:</strong> Con il grande centro fortificato di Syadarlon al centro e i corsi d'acqua che si diramano verso Kiolson e Pansal, Natheas è un nodo naturale per i commerci e per le ronde dell'Ordine dell'Alba Solare.</li>
                        <li><strong>Sabotaggio nell'Ombra:</strong> La Fiamma della Forgia Oscura evita lo scontro in campo aperto contro l'ordine solare, preferendo far circolare armi adulterate e veleni ricavati dalle bestie della Frattura attraverso i margini meno battuti tra Tulga e Masto.</li>
                        <li><strong>Bacini e Approdi Interni:</strong> A nord verso Rintaro gli specchi d'acqua e i corsi fluviali modellano il paesaggio e guidano gli spostamenti stagionali delle carovane.</li>
                    </ul>
                </div>

                <!-- HARNAFELD -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Harnafeld (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Marinai della Grande Marea</strong> <em>(Esercito navale / Esploratori)</em> – Flotte e naviganti legati a Nai che difendono le coste e i porti dalle creature abissali.</li>
                        <li><strong>Predatori della Tempesta Nera</strong> <em>(Esercito / Corsari)</em> – Incursori e pirati brutali che sfruttano le tempeste per affondare navi e saccheggiare città costiere.</li>
                        <li><strong>Falchi di Selia</strong> <em>(Ladri / Spie)</em> – Ladri e informatori legati alla notte di Selia che rubano ai signori corrotti e proteggono chi si nasconde nell'ombra.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Commodoro di Brak</strong> – Comandante navale dei Marinai della Grande Marea legato alla grande città fortificata di Brak, incaricato di presidiare il litorale e le rotte marittime orientali.</li>
                        <li><strong>Capitano delle Burrasche di Gulvan</strong> – Incursore temuto dei Predatori della Tempesta Nera attivo lungo la lunga penisola nord-orientale tra Oakhaven e Gulvan, abile a sfruttare le mareggiate per colpire di sorpresa.</li>
                        <li><strong>L'Occhio Notturno di Atherton</strong> – Informatore e ladro dei Falchi di Selia che opera tra Atherton e i porti costieri, sottraendo prove e beni a funzionari corrotti.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Brak</strong> <em>(Capitale)</em> – Grande città fortificata affacciata sul mare, centro navale, militare e amministrativo di Harnafeld.</li>
                        <li><strong>Atherton, Oakhaven, Gulvan, Fenshire</strong> <em>(Città principali)</em> – Insediamenti distribuiti lungo l'ampio litorale, la lunga penisola nord-orientale e il promontorio meridionale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Parata delle Flotte a Brak:</strong> Rassegna marittima organizzata dai Marinai della Grande Marea per coordinare la difesa costiera e scortare i convogli lungo il tratto di mare più esposto.</li>
                        <li><strong>Il Colpo della Penisola di Gulvan:</strong> Una serie di incursioni rapide condotte dai Predatori della Tempesta Nera tra Gulvan e Oakhaven, seguite da trafugamenti mirati ai danni di nobili corrotti ad opera dei Falchi di Selia.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Lunga Penisola e le Insenature:</strong> Harnafeld si allunga verso nord-est con una penisola stretta e frastagliata che culmina a Gulvan, mentre a sud Fenshire sporge su un tratto di costa ricco di baie e correnti; un terreno ideale tanto per le pattuglie navali quanto per gli agguati dei Predatori della Tempesta Nera.</li>
                        <li><strong>Spionaggio tra le Onde:</strong> I Falchi di Selia sfruttano le notti lunghe e i moli secondari lungo la costa e ad Atherton per raccogliere segreti sui traffici illeciti dei signori locali.</li>
                        <li><strong>Difesa dal Mare:</strong> Per i Marinai della Grande Marea, sorvegliare le acque attorno a Brak significa non solo respingere i corsari, ma anche intercettare eventuali creature abissali spinte verso riva.</li>
                    </ul>
                </div>

                <!-- XILOTH -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Xiloth (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Martelli celesti</strong> <em>(Artigiani / Cavalieri-Fabbri)</em> – Maestri forgiatori e guardie armate legati a Sven che armano gratuitamente gli avamposti di frontiera contro le creature oscure.</li>
                        <li><strong>Cacciatori di Anime Spezzate</strong> <em>(Assassini / Cacciatori)</em> – Cacciatori di taglie e assassini che danno la caccia agli Oracoli e a chi cerca di ricucire la Frattura.</li>
                        <li><strong>Gilda dei Mille Sentieri</strong> <em>(Ladri / Mercanti / Guide)</em> – Rete vastissima di carovanieri, informatori e scassinatori legati a Itoria: vendono passaggi sicuri, mappe e segreti a chi paga.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Maestro Forgiatore di Shazinselothe</strong> – Artigiano e capo armato dei Martelli celesti attivo nella grande città fortificata di Shazinselothe, impegnato a rifornire di armi e protezioni i presidi di confine.</li>
                        <li><strong>Il Segugio delle Fratture di Pell</strong> – Cacciatore di taglie legato ai Cacciatori di Anime Spezzate che sorveglia gli approdi e le rotte costiere attorno a Pell e Highfold alla ricerca di tracce degli Oracoli.</li>
                        <li><strong>Guida dei Fiumi di Brinstark</strong> – Esploratore e informatore della Gilda dei Mille Sentieri di stanza tra Brinstark e i corsi d'acqua occidentali, capace di condurre viaggiatori e corrieri attraverso i tratti più impervi.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Shazinselothe</strong> <em>(Capitale)</em> – Grande città fortificata nell'entroterra meridionale, fulcro produttivo, strategico e amministrativo di Xiloth.</li>
                        <li><strong>Brinstark, Stonehaven, Pell, Highfold, Wren</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra i confini settentrionali e nord-orientali, la penisola/approdo orientale, il litorale meridionale e l'estremità sud-occidentale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Forgia dei Confini a Shazinselothe:</strong> Consegna collettiva di armi e armature forgiate dai Martelli celesti destinata agli avamposti e ai punti più esposti del regno.</li>
                        <li><strong>La Caccia di Pell:</strong> Indagini e tensioni lungo la costa orientale vicino a Pell e Highfold, dove la presenza dei Cacciatori di Anime Spezzate mette in allerta viaggiatori, informatori della Gilda dei Mille Sentieri e chiunque nasconda un legame con la Frattura.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>I Fiumi Verso il Mare:</strong> Diversi corsi d'acqua scendono dal settore settentrionale di Xiloth verso la costa meridionale, creando valli e punti di guado che la Gilda dei Mille Sentieri sfrutta per vendere mappe, passaggi sicuri e notizie.</li>
                        <li><strong>Avamposti Armati:</strong> Grazie ai Martelli celesti, anche centri di confine e snodi come Stonehaven e Brinstark possono contare su equipaggiamenti resistenti pensati per reggere l'urto delle creature oscure.</li>
                        <li><strong>Estremità Costiere:</strong> Da Wren a sud-ovest fino a Pell a est, le coste frastagliate di Xiloth offrono ripari naturali a contrabbandieri, guide e cacciatori di taglie in movimento.</li>
                    </ul>
                </div>

                <!-- BRAVENSOL -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Bravensol (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Compagnia di Bravensol</strong> <em>(Scorta / Esercito leggero)</em> – Mercenari d'onore e guide legate a Itoria che scortano carovane, profughi e mercanti onesti.</li>
                        <li><strong>Guardia del Focolare</strong> <em>(Esercito / Difensori)</em> – Milizie civiche e scudiere ispirate a Vestal che proteggono villaggi, rifugi e famiglie durante gli assedi e le invasioni.</li>
                        <li><strong>Vipera d'Ombra</strong> <em>(Assassini)</em> – Gilda di assassini spietati che elimina bersagli politici, giudici o testimoni per conto del miglior offerente senza alcun codice morale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Capitano della Scorta di Orak</strong> – Ufficiale e guida di alto rango della Compagnia di Bravensol di stanza nella grande città murata di Orak, incaricato di organizzare convogli sicuri lungo le rotte fluviali e costiere.</li>
                        <li><strong>Custode della Milizia di Kael</strong> – Responsabile locale della Guardia del Focolare tra Kael e Nowing, impegnato a proteggere i centri abitati e le famiglie del sud.</li>
                        <li><strong>La Vipera di Valt</strong> – Agente d'ombra legato alla Vipera d'Ombra che si muove lungo il corso d'acqua tra Valt e Eisan, colpendo bersagli politici e informatori su commissione.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Orak</strong> <em>(Capitale)</em> – Grande città fortificata affacciata sul litorale orientale e attraversata dal fiume, cuore operativo e commerciale di Bravensol.</li>
                        <li><strong>Eisan, Valt, Zyphon, Kael, Nowing</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra l'entroterra occidentale e settentrionale, la costa nord-orientale, il litorale meridionale e i confini sud-occidentali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Convocazione delle Carovane a Orak:</strong> Riunione periodica in cui mercanti, guide della Compagnia di Bravensol e difensori della Guardia del Focolare pianificano le scorte e la sicurezza delle vie principali.</li>
                        <li><strong>Le Ombre sul Fiume di Valt:</strong> Una serie di eliminazioni mirate e sparizioni sospette lungo il fiume e tra Eisan e Valt, attribuite all'intervento silenzioso della Vipera d'Ombra.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>L'Identità del Regno e delle Scorte:</strong> Il nome stesso del regno riecheggia quello della Compagnia di Bravensol, le cui guide e mercenari d'onore usano il fiume che scende verso Orak e i passaggi interni come arterie vitali per convogli, profughi e merci.</li>
                        <li><strong>Costa e Insenature Orientali:</strong> Attorno a Orak e lungo il tratto di mare verso Zyphon, piccole isole e insenature offrono riparo alle imbarcazioni ma richiedono rotte ben calcolate per evitare agguati e imboscate.</li>
                        <li><strong>Rifugi e Contratti Nascosti:</strong> Mentre la Guardia del Focolare presidia i borghi e le comunità locali attorno a Kael e Nowing, la Vipera d'Ombra sfrutta i flussi di viaggiatori per infiltrarsi e colpire bersagli protetti.</li>
                    </ul>
                </div>

                <!-- IRONWALL -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Ironwall (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Legione del Bastione di Pietra</strong> <em>(Esercito)</em> – Fanteria pesante e ingegneri legati a Nan che costruiscono trincee, mura e difese incrollabili nei punti critici del fronte.</li>
                        <li><strong>Martelli celesti</strong> <em>(Artigiani / Cavalieri-Fabbri)</em> – Maestri forgiatori e guardie armate legati a Sven che armano gratuitamente gli avamposti di frontiera contro le creature oscure.</li>
                        <li><strong>Sovrani del Sangue di Ferro</strong> <em>(Esercito / Tiranni)</em> – Esercito conquistatore che richiama l'orgoglio distorto di Sheridan, sottomettendo intere regioni con la forza bruta.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Generale delle Mura di Grit</strong> – Comandante della Legione del Bastione di Pietra di stanza nella grande città murata di Grit, esperto di fortificazioni, trincee e difese d'assedio.</li>
                        <li><strong>Capo Forgiatore di Cornia</strong> – Maestro artigiano dei Martelli celesti attivo tra Cornia e Smaral, dedito alla produzione di armi e protezioni per gli avamposti esposti.</li>
                        <li><strong>Signore di Ferro di Simtek</strong> – Capo militare dai modi spietati legato ai Sovrani del Sangue di Ferro, impegnato a imporre il dominio del ferro lungo il litorale settentrionale e i confini.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Grit</strong> <em>(Capitale)</em> – Grande città fortificata nell'entroterra centro-occidentale, perno difensivo e militare di Ironwall.</li>
                        <li><strong>Simtek, Cornia, Krag, Clovanil, Smaral</strong> <em>(Città principali)</em> – Insediamenti distribuiti lungo la costa settentrionale, il centro-est, il litorale sud-occidentale, il margine meridionale e l'area sud-orientale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Rassegna delle Fortificazioni a Grit:</strong> Esercitazione e ispezione congiunta della Legione del Bastione di Pietra per consolidare mura, trincee e punti di difesa strategici.</li>
                        <li><strong>La Forgia del Ferro Rosso a Cornia:</strong> Grande distribuzione di armi e armature forgiate dai Martelli celesti verso i presidi periferici, in un clima di forte tensione per l'influenza dei Sovrani del Sangue di Ferro.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Una Muraglia di Pietra e Ferro:</strong> Il nome di Ironwall riflette la vocazione difensiva e marziale del territorio, dove la Legione del Bastione di Pietra e i Martelli celesti collaborano per armare e fortificare i punti chiave del regno.</li>
                        <li><strong>Due Anime del Potere Marziale:</strong> A Ironwall convivono in equilibrio precario la disciplina ingegneristica e difensiva della Legione del Bastione di Pietra e l'ambizione di conquista e sottomissione dei Sovrani del Sangue di Ferro.</li>
                        <li><strong>Fiumi e Coste Frastagliate:</strong> I corsi d'acqua che solcano il regno verso sud e le baie costiere tra Simtek, Krag e Clovanil modellano linee di difesa naturali e punti di sbarco sorvegliati.</li>
                    </ul>
                </div>

                <!-- LUKIS -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Lukis (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Marinai della Grande Marea</strong> <em>(Esercito navale / Esploratori)</em> – Flotte e naviganti legati a Nai che difendono le coste e i porti dalle creature abissali.</li>
                        <li><strong>Gilda dei Mille Sentieri</strong> <em>(Ladri / Mercanti / Guide)</em> – Rete vastissima di carovanieri, informatori e scassinatori legati a Itoria: vendono passaggi sicuri, mappe e segreti a chi paga.</li>
                        <li><strong>Covi del Morso Abissale</strong> <em>(Ladri / Predoni)</em> – Banda di predoni e saccheggiatori legata alle profondità più oscure e ai mostri di Echidna, specializzata in imboscate e rapimenti.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Capitano delle Acque Interne di Sura</strong> – Comandante e navigatore dei Marinai della Grande Marea legato alla città fortificata di Sura, impegnato a sorvegliare i grandi bracci d'acqua e i bacini interni.</li>
                        <li><strong>Guida dei Canali di Rith</strong> – Esperto conoscitore di sentieri e passaggi della Gilda dei Mille Sentieri attivo tra Rith e i laghi orientali, capace di condurre viaggiatori tra le acque e i confini.</li>
                        <li><strong>Il Predone delle Profondità di Kram</strong> – Capobanda dei Covi del Morso Abissale che organizza imboscate e rapimenti tra Kram, Bratel e le coste meridionali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Sura</strong> <em>(Capitale)</em> – Città fortificata al centro del regno, circondata da ampi bracci d'acqua e bacini che ne fanno un nodo strategico tra nord, sud, est e ovest.</li>
                        <li><strong>Bratel, Amior, Rith, Kram, Grupos</strong> <em>(Città principali)</em> – Insediamenti distribuiti lungo i canali e le sponde settentrionali, il settore orientale, il margine meridionale e l'approdo/isola a sud.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Pattuglia dei Grandi Bracci a Sura:</strong> Operazione coordinata delle flotte dei Marinai della Grande Marea per bonificare le acque interne e respingere le minacce provenienti dalle profondità.</li>
                        <li><strong>L'Agguato dei Canali di Kram:</strong> Una serie di assalti notturni condotti dai Covi del Morso Abissale tra Kram e Grupos, che spinge mercanti e viaggiatori ad affidarsi alle guide e alle rotte segrete della Gilda dei Mille Sentieri.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Un Regno Scolpito dalle Acque:</strong> Lukis è caratterizzato da lunghi bracci d'acqua, laghi e canali che dividono e collegano le sue terre attorno a Sura, rendendo fondamentale la navigazione tanto per i Marinai della Grande Marea quanto per la Gilda dei Mille Sentieri.</li>
                        <li><strong>Insicurezze tra le Acque:</strong> I tratti più isolati lungo le sponde e verso Bratel e Kram offrono nascondigli perfetti ai Covi del Morso Abissale, sempre in agguato per rapimenti e saccheggi legati alle profondità.</li>
                        <li><strong>Passaggi e Segreti:</strong> Attraverso laghi, guadi e vie secondarie tra Amior, Rith e Grupos, la Gilda dei Mille Sentieri vende mappe, passaggi sicuri e informazioni a chiunque sia disposto a pagare.</li>
                    </ul>
                </div>

                <!-- SOMBRA -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Sombra (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Falchi di Selia</strong> <em>(Ladri / Spie)</em> – Ladri e informatori legati alla notte di Selia che rubano ai signori corrotti e proteggono chi si nasconde nell'ombra.</li>
                        <li><strong>Rondini del Crepuscolo</strong> <em>(Ladri / Infiltrati)</em> – Abili scassinatori e recuperatori che operano di notte per salvare prigionieri e sottrarre artefatti pericolosi.</li>
                        <li><strong>Ordine dell'Alba Solare</strong> <em>(Religiosi / Cavalieri)</em> – Cavalieri-sacerdoti legati a Solenis che pattugliano le strade e combattono le aberrazioni nate dalla Frattura.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>L'Ombra di Noron</strong> – Agente e informatore dei Falchi di Selia attivo nella grande città fortificata di Noron, esperto nel raccogliere dossier sui potenti corrotti e nel proteggere chi cerca rifugio nel buio.</li>
                        <li><strong>Infiltrato delle Coste di Nostis</strong> – Recuperatore delle Rondini del Crepuscolo che opera tra Nostis e il promontorio sud-orientale per trafugare reliquie instabili e liberare prigionieri di nascosto.</li>
                        <li><strong>Preposto Solare di Midion</strong> – Cavaliere-sacerdote dell'Ordine dell'Alba Solare di stanza verso i confini settentrionali attorno a Midion e Paertio, impegnato a respingere le aberrazioni nate dalla Frattura.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Noron</strong> <em>(Capitale)</em> – Grande città fortificata situata nel settore centro-meridionale, centro amministrativo e nodo nevralgico di Sombra.</li>
                        <li><strong>Damianos, Koria, Midion, Paertio, Wert, Nostis</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra i confini occidentali e costieri, le aree settentrionali e interne, il margine orientale e la penisola sud-orientale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Veglia d'Ombra e Luce a Noron:</strong> Un appuntamento cittadino teso e simbolico in cui le ronde dell'Ordine dell'Alba Solare pattugliano le vie principali mentre informatori e ladri si muovono tra i vicoli.</li>
                        <li><strong>Il Recupero del Promontorio di Nostis:</strong> Un'operazione notturna delle Rondini del Crepuscolo e dei Falchi di Selia lungo la costa verso Nostis per sottrarre un artefatto pericoloso prima che finisca in mani sbagliate.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Contrasto tra Ombra e Luce:</strong> Pur portando un nome evocativo, Sombra non è dominata solo dal buio: mentre Falchi di Selia e Rondini del Crepuscolo sfruttano le notti e le insenature costiere tra Koria, Damianos e Nostis, l'Ordine dell'Alba Solare mantiene presidi di luce e vigilanza lungo i corsi d'acqua e le vie interne.</li>
                        <li><strong>Fiumi e Insenature Meridionali:</strong> Diversi corsi d'acqua scendono verso il litorale meridionale frastagliato attorno a Noron, creando baie, lingue di terra e punti d'approdo ideali per infiltrazioni e sorveglianza costiera.</li>
                        <li><strong>Passaggi Verso Est e Nord:</strong> Wert e Midion fungono da osservatori e snodi lungo i confini, dove si incrociano rotte commerciali, pattuglie e movimenti clandestini.</li>
                    </ul>
                </div>

                <!-- VARNOK -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Varnok (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Marinai della Grande Marea</strong> <em>(Esercito navale / Esploratori)</em> – Flotte e naviganti legati a Nai che difendono le coste e i porti dalle creature abissali.</li>
                        <li><strong>Predatori della Tempesta Nera</strong> <em>(Esercito / Corsari)</em> – Incursori e pirati brutali che sfruttano le tempeste per affondare navi e saccheggiare città costiere.</li>
                        <li><strong>Signori della Notte Vuota</strong> <em>(Religiosi / Corrotti)</em> – Setta che perverte la notte e i sogni di Selia per intrappolare le menti in incubi e rubare ricordi.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Ammiraglio delle Acque di Gulwedgor</strong> – Comandante dei Marinai della Grande Marea legato alla grande città murata di Gulwedgor, incaricato di difendere l'isola principale, le rotte marittime e le isole minori dalle creature abissali.</li>
                        <li><strong>Capitano delle Burrasche di Volt</strong> – Corsaro dei Predatori della Tempesta Nera che guida assalti marittimi dal promontorio meridionale di Volt e tra gli stretti verso Pretoria.</li>
                        <li><strong>Il Tessitore d'Incubi di Skia</strong> – Adepto dei Signori della Notte Vuota attivo tra l'isola settentrionale di Skia e le isole meridionali di Rjavo e Sostro, sospettato di indurre incubi e sottrarre ricordi ai naviganti isolati.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Gulwedgor</strong> <em>(Capitale)</em> – Grande città fortificata sull'isola principale di Varnok, centro marittimo, militare e amministrativo dell'arcipelago/territorio.</li>
                        <li><strong>Skia, Volt, Rjavo, Sostro, Pretoria</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra l'isola settentrionale (Skia), il capo meridionale dell'isola principale (Volt), l'isola meridionale (Rjavo e Sostro) e il tratto costiero/continentale orientale (Pretoria).</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Difesa delle Rotte di Gulwedgor:</strong> Operazione congiunta delle flotte dei Marinai della Grande Marea per proteggere i canali tra le isole e respingere le incursioni marittime.</li>
                        <li><strong>Le Notti d'Incubo dell'Arcipelago:</strong> Episodi inquietanti su Skia, Rjavo e Sostro in cui equipaggi e abitanti vengono tormentati da sogni alterati, legati alla presenza dei Signori della Notte Vuota che approfittano dell'isolamento marittimo.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Un Regno di Isole, Stretti e Coste:</strong> Varnok unisce un'ampia isola principale con Gulwedgor e Volt, isole minori come Skia a nord e Rjavo / Sostro a sud, oltre a una fascia costiera orientale con Pretoria; questo rende il dominio del mare decisivo quanto la terraferma.</li>
                        <li><strong>Tempeste e Correnti Insidiose:</strong> I canali e i tratti di mare attorno a Volt, Rjavo e Sostro sono spesso battuti da venti e maree che i Predatori della Tempesta Nera sfruttano per le loro razzie e che i Marinai della Grande Marea devono pattugliare senza tregua.</li>
                        <li><strong>Isolamento e Segreti:</strong> L'isolamento delle isole minori favorisce sia i traffici nascosti sia le pratiche dei Signori della Notte Vuota, rendendo le comunicazioni navali vitali per il controllo del regno.</li>
                    </ul>
                </div>

                <!-- BARBATIMO -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Barbatimo (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Sovrani del Sangue di Ferro</strong> <em>(Esercito / Tiranni)</em> – Esercito conquistatore che richiama l'orgoglio distorto di Sheridan, sottomettendo intere regioni con la forza bruta.</li>
                        <li><strong>Mano della Pietà</strong> <em>(Religiosi / Guaritori)</em> – Ordine monastico e ospitaliero che accoglie feriti, orfani e reduci della Grande Guerra senza chiedere nulla in cambio.</li>
                        <li><strong>Cacciatori di Anime Spezzate</strong> <em>(Assassini / Cacciatori)</em> – Cacciatori di taglie e assassini che danno la caccia agli Oracoli e a chi cerca di ricucire la Frattura.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Signore/Comandante di Ish'tih</strong> – Capo militare di ferro legato ai Sovrani del Sangue di Ferro attivo nella grande città fortificata di Ish'tih, impegnato a mantenere il controllo militare sul regno e sui suoi confini.</li>
                        <li><strong>Priore/Guaritore di Velenia</strong> – Esponente della Mano della Pietà di stanza tra Velenia e Marev, dedito ad accogliere e curare feriti, profughi e reduci colpiti da guerre e violenze.</li>
                        <li><strong>Il Cacciatore dei Confini di Deria</strong> – Inseguitore legato ai Cacciatori di Anime Spezzate che sorveglia i passaggi orientali e settentrionali attorno a Deria e Tarem in cerca di tracce degli Oracoli.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Ish'tih</strong> <em>(Capitale)</em> – Grande città fortificata nel settore centro-occidentale, fulcro del potere e del comando di Barbatimo.</li>
                        <li><strong>Tarem, Mert, Marev, Velenia, Deria</strong> <em>(Città principali)</em> – Insediamenti distribuiti lungo il litorale settentrionale e nord-occidentale, il margine occidentale, l'entroterra e il confine orientale.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Rassegna di Ferro a Ish'tih:</strong> Mobilitazione e dimostrazione di forza dei Sovrani del Sangue di Ferro nella capitale per ribadire la propria autorità sulle province.</li>
                        <li><strong>L'Accoglienza di Velenia:</strong> Raccolta e cura di feriti, orfani e viandanti provati dagli scontri e dalle tensioni di confine, portata avanti dalla Mano della Pietà nonostante il clima severo imposto dal dominio militare.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Durezza Militare e Carità Monastica:</strong> A Barbatimo il peso e l'ambizione dei Sovrani del Sangue di Ferro si scontrano idealmente con l'opera discreta ma instancabile della Mano della Pietà, che offre riparo e cure a chiunque sia rimasto ferito o sfollato.</li>
                        <li><strong>Litorale Occidentale e Vie Interne:</strong> Affacciato sul mare a ovest e nord-ovest tra Tarem, Mert e Ish'tih, con corsi d'acqua che scendono verso sud-est, il regno unisce tratti costieri a corridoi interni sorvegliati da guarnigioni e cacciatori.</li>
                        <li><strong>Frontiere Sorvegliate:</strong> Lungo i confini settentrionali e orientali verso Tarem e Deria, il passaggio di viaggiatori e figure legate alla Frattura è tenuto sotto stretta osservazione dai Cacciatori di Anime Spezzate.</li>
                    </ul>
                </div>

                <!-- TORMUND -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Tormund (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Coro dell'Eco Celeste</strong> <em>(Religiosi / Bardi)</em> – Cantori e araldi ispirati a Fion che usano musica e parola per tenere alto il morale e spezzare la paura nelle truppe girovagando per il Mondo conosciuto.</li>
                        <li><strong>Sentinelle del Riposo Eterno</strong> <em>(Religiosi)</em> – Sacerdoti e custodi legati al vero volto di Equinox che accompagnano i moribondi con dignità e contrastano chi profana i morti.</li>
                        <li><strong>Lame del Silenzio Eterno</strong> <em>(Assassini / Religiosi)</em> – Assassini religiosi che distorcono l'insegnamento di Equinox, trasformando la morte in uno strumento di terrore e controllo.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Araldo/Cantore di Karro</strong> – Esponente di spicco del Coro dell'Eco Celeste legato alla grande città murata di Karro, noto per sollevare il morale di guardie, truppe e viandanti con canti e cronache epiche.</li>
                        <li><strong>Custode delle Ceneri di Zubron</strong> – Sacerdote delle Sentinelle del Riposo Eterno attivo tra Zubron e i confini meridionali, impegnato a garantire un passaggio dignitoso ai morenti e a contrastare le profanazioni.</li>
                        <li><strong>La Lama Senza Respiro di Kaldoraf</strong> – Sicario rituale legato alle Lame del Silenzio Eterno che opera tra Kaldoraf e il litorale orientale, usando la paura e il silenzio come strumento di intimidazione.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Karro</strong> <em>(Capitale)</em> – Grande città fortificata situata nell'entroterra centro-settentrionale lungo il corso del fiume, centro del potere e punto d'incontro culturale e militare di Tormund.</li>
                        <li><strong>Znova, Sim, Tisk, Zubron, Kaldoraf</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra le aree settentrionali e costiere, i margini occidentali e meridionali e il settore orientale verso il mare.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Canto della tregua a Karro:</strong> Riunione e veglia musicale promossa dal Coro dell'Eco Celeste nella capitale per infondere coraggio, placare i timori e onorare chi ha perso la vita.</li>
                        <li><strong>Le Notte delle Lama Silente a Kaldoraf:</strong> Episodi di omicidi rituali e sparizioni mirate lungo il tratto orientale e fluviale, che spingono le Sentinelle del Riposo Eterno a sorvegliare con maggiore rigore sepolture e luoghi sacri.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Il Grande Fiume Verso Est:</strong> Il corso d'acqua che scende da nord, passa poco a ovest di Karro e piega verso est fino a sfociare a oriente costituisce una via di comunicazione e di controllo essenziale per il regno.</li>
                        <li><strong>Due Volti del Riposo:</strong> A Tormund il culto della fine si divide tra la pietà e il rispetto delle Sentinelle del Riposo Eterno, che vegliano sui morenti e sui defunti, e la deviazione fanatica delle Lame del Silenzio Eterno, che trasformano la morte in terrore.</li>
                        <li><strong>Voci e Frontiere:</strong> Tra Znova, Sim e Tisk, i cantori del Coro dell'Eco Celeste tengono vivi i racconti del Mondo conosciuto lungo le vie di passaggio e i confini.</li>
                    </ul>
                </div>

                <!-- VARNIZA -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <h4 style="color: #ffaa00; margin: 0 0 6px 0; text-align: left;">Varniza (Regno)</h4>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Fazioni:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Sentinelle del Riposo Eterno</strong> <em>(Religiosi)</em> – Sacerdoti e custodi legati al vero volto di Equinox che accompagnano i moribondi con dignità e contrastano chi profana i morti.</li>
                        <li><strong>Lame del Silenzio Eterno</strong> <em>(Assassini / Religiosi)</em> – Assassini religiosi che distorcono l'insegnamento di Equinox, trasformando la morte in uno strumento di terrore e controllo.</li>
                        <li><strong>Legione del Bastione di Pietra</strong> <em>(Esercito)</em> – Fanteria pesante e ingegneri legati a Nan che costruiscono trincee, mura e difese incrollabili nei punti critici del fronte.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Personaggi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Guardiano del Silenzio di Qhekid</strong> – Esponente delle Sentinelle del Riposo Eterno attivo nella grande città fortificata di Qhekid, impegnato a tutelare la pace dei defunti e a denunciare ogni violazione rituale.</li>
                        <li><strong>Il Sussurro delle Tombe di Ruk</strong> – Assassino devoto alle Lame del Silenzio Eterno che si muove tra Ruk e le aree settentrionali/occidentali, colpendo con fredda precisione per seminare timore.</li>
                        <li><strong>Comandante delle Mura di Lest</strong> – Ufficiale della Legione del Bastione di Pietra di stanza verso l'estremità orientale attorno a Lest e Ziloria, esperto nel rafforzare difese, trincee e punti di sbarramento.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Città:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Qhekid</strong> <em>(Capitale)</em> – Grande città fortificata nel settore sud-occidentale, fulcro amministrativo, difensivo e strategico di Varniza.</li>
                        <li><strong>Ruk, Ziloria, Lest, Clovanil, Smaral</strong> <em>(Città principali)</em> – Insediamenti distribuiti tra l'entroterra centro-settentrionale, la costa nord-orientale e orientale, l'area centrale e i confini meridionali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Eventi:</strong></p>
                    <ul style="margin: 0 0 8px 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>La Veglia delle Pietre a Qhekid:</strong> Cerimonia e ispezione congiunta in cui i difensori della Legione del Bastione di Pietra e i sacerdoti delle Sentinelle del Riposo Eterno rinsaldano le difese cittadine e la custodia dei luoghi del riposo.</li>
                        <li><strong>Le Ombre della Costa di Lest:</strong> Una serie di agguati silenziosi e tensioni lungo la fascia orientale tra Lest e Ziloria, che mettono in allerta le guarnigioni e le sentinelle locali.</li>
                    </ul>
                    <p style="margin: 0 0 6px 0; line-height: 1.45; text-align: left;"><strong>Curiosità:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.45;">
                        <li><strong>Fortificazioni e Confini Orientali:</strong> La Legione del Bastione di Pietra trova in Varniza un ampio territorio dove presidiare accessi, corsi d'acqua e tratti costieri tra Ziloria, Lest e Clovanil.</li>
                        <li><strong>Scontro Ideologico sul Fato:</strong> La presenza simultanea delle Sentinelle del Riposo Eterno e delle Lame del Silenzio Eterno crea un contrasto profondo tra chi onora il riposo naturale e chi piega la morte alla paura e al controllo.</li>
                        <li><strong>Crocevia Interno e Meridionale:</strong> Tra Smaral, Clovanil e Qhekid si incrociano vie interne e collegamenti verso le regioni limitrofe, rendendo il controllo dei passaggi cruciale per la sicurezza del regno.</li>
                    </ul>
                </div>

                <!-- FAZIONI E GILDE -->
                <div class="enciclopedia-item" style="margin-bottom: 18px; padding-bottom: 12px; margin-left: 0; padding-left: 0; text-align: left; border-bottom: 1px solid #333;">
                    <div style="display: flex; align-items: center; justify-content: flex-start; gap: 10px; flex-wrap: wrap;">
                        <h3 style="margin: 0; text-align: left;">Fazioni e Gilde</h3>
                        <span style="background: #333; color: #ffcc00; border: 1px solid #555; border-radius: 4px; padding: 2px 8px; font-size: 12px;">#fazioni</span>
                    </div>
                    <p style="margin: 8px 0 12px 0; line-height: 1.45; color: #ccc; text-align: left;">Ordini cavallereschi, organizzazioni, culti, sindacati e gilde del <strong>Mondo conosciuto</strong>, suddivisi tra fazioni buone, cattive e neutre.</p>

                    <h4 style="color: #ffaa00; margin: 10px 0 8px 0; text-align: left;">15 Fazioni e Gilde Buone</h4>
                    <ol style="margin: 0 0 14px 0; padding-left: 22px; line-height: 1.45;">
                        <li><strong>Ordine dell'Alba Solare</strong> <em>(Religiosi / Cavalieri)</em> – Cavalieri-sacerdoti legati a Solenis che pattugliano le strade e combattono le aberrazioni nate dalla Frattura.</li>
                        <li><strong>Guardia del Focolare</strong> <em>(Esercito / Difensori)</em> – Milizie civiche e scudiere ispirate a Vestal che proteggono villaggi, rifugi e famiglie durante gli assedi e le invasioni.</li>
                        <li><strong>Sorellanza del Germoglio Verde</strong> <em>(Religiosi / Druidi)</em> – Custodi devoti a Ishtar e Linden che curano le terre contaminate, rigenerano i campi e proteggono i raccolti.</li>
                        <li><strong>Cavalieri del Vento Benedetto</strong> <em>(Cavalieri / Esploratori)</em> – Cavalieri su destrieri, legati a Naga, tengono aperte le rotte tra le regioni.</li>
                        <li><strong>Compagnia di Bravensol</strong> <em>(Scorta / Esercito leggero)</em> – Mercenari d'onore e guide legate a Itoria che scortano carovane, profughi e mercanti onesti.</li>
                        <li><strong>Coro dell'Eco Celeste</strong> <em>(Religiosi / Bardi)</em> – Cantori e araldi ispirati a Fion che usano musica e parola per tenere alto il morale e spezzare la paura nelle truppe girovagando per il Mondo conosciuto.</li>
                        <li><strong>Martelli celesti</strong> <em>(Artigiani / Cavalieri-Fabbri)</em> – Maestri forgiatori e guardie armate legati a Sven che armano gratuitamente gli avamposti di frontiera contro le creature oscure.</li>
                        <li><strong>Sentinelle del Riposo Eterno</strong> <em>(Religiosi)</em> – Sacerdoti e custodi legati al vero volto di Equinox che accompagnano i moribondi con dignità e contrastano chi profana i morti.</li>
                        <li><strong>Falchi di Selia</strong> <em>(Ladri / Spie)</em> – Ladri e informatori legati alla notte di Selia che rubano ai signori corrotti e proteggono chi si nasconde nell'ombra.</li>
                        <li><strong>Legione del Bastione di Pietra</strong> <em>(Esercito)</em> – Fanteria pesante e ingegneri legati a Nan che costruiscono trincee, mura e difese incrollabili nei punti critici del fronte.</li>
                        <li><strong>Marinai della Grande Marea</strong> <em>(Esercito navale / Esploratori)</em> – Flotte e naviganti legati a Nai che difendono le coste e i porti dalle creature abissali.</li>
                        <li><strong>Circolo delle Radici Antiche</strong> <em>(Druidi / Guardiani)</em> – Protettori delle foreste secolari devoti a Linden che impediscono il disboscamento selvaggio e l'espansione delle piaghe.</li>
                        <li><strong>Mano della Pietà</strong> <em>(Religiosi / Guaritori)</em> – Ordine monastico e ospitaliero che accoglie feriti, orfani e reduci della Grande Guerra senza chiedere nulla in cambio.</li>
                        <li><strong>Rondini del Crepuscolo</strong> <em>(Ladri / Infiltrati)</em> – Abili scassinatori e recuperatori che operano di notte per salvare prigionieri e sottrarre artefatti pericolosi.</li>
                        <li><strong>Spade del Giuramento Spezzato</strong> <em>(Cavalieri)</em> – Cavalieri erranti che hanno rinunciato ai titoli nobiliari per difendere chi non ha voce né esercito.</li>
                    </ol>

                    <h4 style="color: #ffaa00; margin: 10px 0 8px 0; text-align: left;">10 Fazioni e Gilde Cattive</h4>
                    <ol style="margin: 0 0 14px 0; padding-left: 22px; line-height: 1.45;">
                        <li><strong>Figli della Frattura</strong> <em>(Religiosi fanatici / Cultisti)</em> – Cultisti che venerano la spaccatura nel cielo e le creature aberranti, cercando di allargare la Frattura per "rifare" il mondo.</li>
                        <li><strong>Sovrani del Sangue di Ferro</strong> <em>(Esercito / Tiranni)</em> – Esercito conquistatore che richiama l'orgoglio distorto di Sheridan, sottomettendo intere regioni con la forza bruta.</li>
                        <li><strong>Vipera d'Ombra</strong> <em>(Assassini)</em> – Gilda di assassini spietati che elimina bersagli politici, giudici o testimoni per conto del miglior offerente senza alcun codice morale.</li>
                        <li><strong>Covi del Morso Abissale</strong> <em>(Ladri / Predoni)</em> – Banda di predoni e saccheggiatori legata alle profondità più oscure e ai mostri di Echidna, specializzata in imboscate e rapimenti.</li>
                        <li><strong>Signori della Notte Vuota</strong> <em>(Religiosi / Corrotti)</em> – Setta che perverte la notte e i sogni di Selia per intrappolare le menti in incubi e rubare ricordi.</li>
                        <li><strong>Lame del Silenzio Eterno</strong> <em>(Assassini / Religiosi)</em> – Assassini religiosi che distorcono l'insegnamento di Equinox, trasformando la morte in uno strumento di terrore e controllo.</li>
                        <li><strong>Predatori della Tempesta Nera</strong> <em>(Esercito / Corsari)</em> – Incursori e pirati brutali che sfruttano le tempeste per affondare navi e saccheggiare città costiere.</li>
                        <li><strong>Fiamma della Forgia Oscura</strong> <em>(Artigiani / Sabotatori)</em> – Forgiatori corrotti che creano armi maledette, veleni ricavati dalle bestie della Frattura e congegni d'assedio pensati per causare stragi.</li>
                        <li><strong>Borsa dei Dieci Veleno</strong> <em>(Ladri / Ricattatori)</em> – Sindacato criminale che controlla il contrabbando di droghe, schiavi e informazioni, eliminando chiunque intralci i loro affari.</li>
                        <li><strong>Cacciatori di Anime Spezzate</strong> <em>(Assassini / Cacciatori)</em> – Cacciatori di taglie e assassini che danno la caccia agli Oracoli e a chi cerca di ricucire la Frattura.</li>
                    </ol>

                    <h4 style="color: #ffaa00; margin: 10px 0 8px 0; text-align: left;">5 Fazioni e Gilde Neutre</h4>
                    <ol style="margin: 0; padding-left: 22px; line-height: 1.45;">
                        <li><strong>Gilda dei Mille Sentieri</strong> <em>(Ladri / Mercanti / Guide)</em> – Rete vastissima di carovanieri, informatori e scassinatori legati a Itoria: vendono passaggi sicuri, mappe e segreti a chi paga.</li>
                        <li><strong>Accademia delle Cinque Vie</strong> <em>(Studiosi / Mercenari)</em> – Ordine di studiosi, duellanti e consiglieri che studia la Grande Guerra e il Pantheon senza schierarsi, vendendo consulenze e artefatti.</li>
                        <li><strong>Fratellanza del Ghiaccio Eterno</strong> <em>(Esercito / Custodi)</em> – Guardiani delle tundre e dei passi montani legati ad Aisu: mantengono l'equilibrio nei territori gelidi e non intervengono nelle guerre del sud.</li>
                        <li><strong>Compagnia della Bilancia d'Oro</strong> <em>(Mercenari / Arbitri)</em> – Compagnia mercenaria che combatte per chi paga di più, ma rispetta i contratti alla lettera e media le tregue.</li>
                        <li><strong>Sussurro dei Vicoli</strong> <em>(Ladri / Assassini)</em> – Gilda urbana che gestisce il mercato nero delle città: non ha ideali buoni o cattivi, ma punisce severamente chi viola le regole del sottosuolo.</li>
                    </ol>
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
            const elementiVoce = modalEnciclopedia.querySelectorAll('.enciclopedia-item');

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
