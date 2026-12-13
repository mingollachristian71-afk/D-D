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
            font-family: sans-serif;
        `;

        modalEnciclopedia.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
                <h2>Enciclopedia del Mondo</h2>
                <button id="chiudi-enciclopedia" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
            </div>

            <!-- Barra di ricerca stile Ctrl+F -->
            <div style="margin: 15px 0;">
                <input type="text" id="input-ricerca-enciclopedia" placeholder="Cerca nell'enciclopedia (es. storia, divinità, regni...)" style="width: 100%; padding: 10px; font-size: 16px; border-radius: 5px; border: 1px solid #555; background: #333; color: white;">
            </div>

            <!-- Contenitore delle voci dell'enciclopedia -->
            <div id="contenitore-testo-enciclopedia">
                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px;">
                    <h3>Storia del Mondo</h3>
                    <h4 style="color: #ffaa00; margin: 10px 0 8px 0;">Il Mito della Creazione e della Grande Guerra</h4>
                    <p style="line-height: 1.55;">Si dice che a creare il <strong>Mondo conosciuto</strong> sia stato <strong>Sheridan, il Dio della Creazione</strong> il quale, dopo aver dato vita ai 3 dei primordiali <strong>Nai</strong> (Dio dell'Acqua e delle Maree), <strong>Nan</strong> (Dea della Terra) e <strong>Naga</strong> (Dio del Vento), ordinò loro di rendere il mondo abitabile.</p>
                    <p style="line-height: 1.55;">Dopo che i tre dei primordiali, con l'aiuto di Sheridan, ebbero completato l'opera, il Dio della Creazione donò la vita al mondo intero. Egli concesse piena libertà a coloro che erano nati sotto il suo volere di procreare e di plasmare il mondo come preferivano.</p>
                    <p style="line-height: 1.55;">Con il passare degli anni, il Dio della Creazione si vide costretto a generare nuove entità: gli dei maggiori e minori. Tuttavia, poco tempo dopo, qualcosa di inatteso prese forma dalla volontà stessa del Dio della Creazione e dalla necessità delle persone comuni: <strong>Equinox, il Dio della Morte</strong>.</p>
                    <p style="line-height: 1.55;">La verità che in pochi conoscono, tuttavia, è che Equinox non nacque per distruggere, né desiderò mai la sofferenza. In realtà, era un'entità nata dal benevolo bisogno di donare pace e riposo alle anime stanche, ponendo fine al dolore della mortalità. Ciononostante, Sheridan non sopportò l'idea che un'entità non prevista possedesse un potere così immenso e, divorato dall'invidia e dal rancore, gli mosse guerra. Equinox cercò in ogni modo di evitare il conflitto, ma fu trascinato con la forza in uno scontro devastante per difendere l'esistenza stessa dell'ordine naturale.</p>
                    <p style="line-height: 1.55;">Da quella che prese il nome di <strong>Grande Guerra</strong> scaturì uno scontro così feroce da lacerare la carne del mondo conosciuto. L'incredibile spaccatura nacque nel cielo e spalancò le porte a <strong>terribili mostri e creature aberranti</strong>, le cui piaghe infettarono la terra rendendo intere regioni <strong>del Mondo conosciuto</strong> del tutto inabitabili.</p>
                    <p style="line-height: 1.55;">Da quella Frattura, <strong>qualcosa di immenso e inarrestabile è nato</strong>... e spetta ora a chi è piccolo, nell'ombra, imbrigliare e gestire un potere immenso per ricucire ciò che è stato spezzato e restituire al mondo la stabilità che Sheridan ed Equinox hanno perduto.</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px;">
                    <h3>Divinità e Pantheon</h3>
                    <p style="color: #aaa; font-style: italic;">[Inserisci qui i nomi degli dei, i loro domini e i precetti dei fedeli]</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px;">
                    <h3>Geografia e Regni</h3>
                    <p style="color: #aaa; font-style: italic;">[Inserisci qui le descrizioni delle nazioni, delle città principali o delle terre sconosciute]</p>
                </div>

                <div class="enciclopedia-item" style="margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px;">
                    <h3>Fazioni e Gilde</h3>
                    <p style="color: #aaa; font-style: italic;">[Inserisci qui ordini cavallereschi, organizzazioni segrete o gilde di assassini]</p>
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
