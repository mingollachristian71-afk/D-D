import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getDatabase, ref, set, get, onValue, update, child } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
import { apriSchermataRegole } from './rules.js';
import { apriSchermataAbilita } from './abilities.js';
import { apriSchermataEnciclopedia } from './encyclopedia.js';
import { apriSchermataBestiario } from './bestiario.js';
import { apriSchermataAppunti, raccogliESalvaAppunti } from './appunti.js';
import { apriSchermataOggettiMaster } from './oggetti-master.js';
import { apriSchermataInventarioEroe } from './inventario-eroe.js';
import { apriSchermataSchedaEroe } from './scheda-eroe.js';
import { apriMappa } from './mappa.js';
import { apriSchermataDadi } from './dadi.js';

// Funzione per collegare i pulsanti quando la schermata di gioco è attiva
function inizializzaPulsantiGioco() {
    const btnEnciclopedia = document.getElementById('btn-enciclopedia');
    if (btnEnciclopedia) {
        btnEnciclopedia.onclick = () => {
            apriSchermataEnciclopedia();
        };
    }

    const btnAbilita = document.getElementById('btn-abilita');
    if (btnAbilita) {
        btnAbilita.onclick = () => {
            const isMaster = (mioNome === "Master");
            apriSchermataAbilita(isMaster);
        };
    }

    const btnRegole = document.getElementById('btn-regole');
    if (btnRegole) {
        btnRegole.onclick = () => {
            apriSchermataRegole();
        };
    }

    const btnBestiario = document.getElementById('btn-bestiario');
    if (btnBestiario) {
        btnBestiario.onclick = () => {
            apriSchermataBestiario();
        };
    }

    const btnAppunti = document.getElementById('btn-appunti');
    if (btnAppunti) {
        btnAppunti.onclick = () => {
            const isMaster = (mioNome === "Master");
            apriSchermataAppunti(database, stanzaIdDaUrl, mioNome, isMaster);
        };
    }

    // --- NUOVO PULSANTE DADI (Accessibile a tutti) ---
    const btnDadi = document.getElementById('btn-dadi');
    if (btnDadi) {
        btnDadi.onclick = () => {
            apriSchermataDadi();
        };
    }

    // --- NUOVO PULSANTE MAPPA (Accessibile a tutti) ---
    const btnMappa = document.getElementById('btn-mappa');
    if (btnMappa) {
        btnMappa.onclick = () => {
            apriMappa();
        };
    }

    // --- PULSANTI OGGETTI / INVENTARIO ---
    const btnOggettiMaster = document.getElementById('btn-oggetti-master');
    const btnInventarioEroe = document.getElementById('btn-inventario-eroe');
    const btnSchedaEroe = document.getElementById('btn-scheda-eroe');

    if (mioNome === "Master") {
        if (btnOggettiMaster) {
            btnOggettiMaster.style.display = 'inline-block';
            btnOggettiMaster.onclick = () => apriSchermataOggettiMaster();
        }
        if (btnInventarioEroe) {
            btnInventarioEroe.style.display = 'none';
        }
        if (btnSchedaEroe) {
            btnSchedaEroe.style.display = 'none';
        }
    } else {
        if (btnOggettiMaster) {
            btnOggettiMaster.style.display = 'none';
        }
        if (btnInventarioEroe) {
            btnInventarioEroe.style.display = 'inline-block';
            btnInventarioEroe.onclick = () => apriSchermataInventarioEroe(mioNome);
        }
        if (btnSchedaEroe) {
            btnSchedaEroe.style.display = 'inline-block';
            btnSchedaEroe.onclick = () => apriSchermataSchedaEroe(database, stanzaIdDaUrl, mioNome);
        }
    }
}
const firebaseConfig = {
    apiKey: "AIzaSyAZq5MjHGMUJm6r_zZWvToPl76vbwVVJnU",
    authDomain: "dnd-toolset-ac6d4.firebaseapp.com",
    databaseURL: "https://dnd-toolset-ac6d4-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "dnd-toolset-ac6d4",
    storageBucket: "dnd-toolset-ac6d4.firebasestorage.app",
    messagingSenderId: "647425557017",
    appId: "1:647425557017:web:17b1e903ef0e9e60e3e088",
    measurementId: "G-1F0K331B7Z"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const analytics = getAnalytics(app);

let isListening = false; 
let mioNome = localStorage.getItem('mioNomeDnd') || ""; 
const params = new URLSearchParams(window.location.search);
const stanzaIdDaUrl = params.get('stanza');

function nascondiTutteSchermate() {
    const schermate = ['home-screen', 'creazione-personaggio-screen', 'login-giocatore-screen', 'gioco-screen', 'disclaimer-screen'];
    schermate.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

// Gestione del pulsante del disclaimer
const btnChiudi = document.getElementById('btnChiudiDisclaimer');
if (btnChiudi) {
    btnChiudi.addEventListener('click', () => {
        const disclaimer = document.getElementById('disclaimer-screen');
        if (disclaimer) disclaimer.style.display = 'none';

        if (stanzaIdDaUrl) {
            if (mioNome === "Master" || mioNome !== "") {
                isListening = true;
                onValue(ref(database, 'stanze/' + stanzaIdDaUrl), (snapshot) => {
                    aggiornaUIStanza(snapshot.val(), stanzaIdDaUrl);
                });
            } else {
                const loginScr = document.getElementById('login-giocatore-screen');
                if (loginScr) loginScr.style.display = 'block';
            }
        } else {
            const homeScr = document.getElementById('home-screen');
            if (homeScr) homeScr.style.display = 'block';
        }
    });
}

if (mioNome === "Master" && stanzaIdDaUrl) {
    isListening = true;
    onValue(ref(database, 'stanze/' + stanzaIdDaUrl), (snapshot) => {
        aggiornaUIStanza(snapshot.val(), stanzaIdDaUrl);
    });
}

function aggiornaUIStanza(dati, stanzaId, linkStanza = "") {
    if (!dati || !dati.giocatori) return;
    
    const isMaster = (mioNome === "Master");
    nascondiTutteSchermate();

    if (dati.stato === 'attesa') {
        document.getElementById('home-screen').style.display = 'block';
        const lista = Object.entries(dati.giocatori).map(([nome, ruolo]) => {
            return `<li>${ruolo === "Master" ? "Master" : nome}</li>`;
        }).join('');

        const btnAvanzare = isMaster ? `<button id="btnAvanzaGioco">AVANZARE ALLA CREAZIONE PG</button>` : "";

        document.getElementById('home-screen').innerHTML = `
            <h1>${dati.nome}</h1>
            ${linkStanza ? `<p>Link d'invito: <b>${linkStanza}</b></p>` : ""}
            <h3>Giocatori presenti:</h3>
            <ul>${lista}</ul>
            <p>Stato in attesa dei giocatori...</p>
            ${btnAvanzare}
        `;

        const btnAvanza = document.getElementById('btnAvanzaGioco');
        if (btnAvanza) {
            btnAvanza.addEventListener('click', () => {
                update(ref(database, 'stanze/' + stanzaId), { stato: 'creazione' });
            });
        }
    } 
    else if (dati.stato === 'creazione') {
        if (isMaster) {
            document.getElementById('home-screen').style.display = 'block';
            const lista = Object.entries(dati.giocatori).map(([nome, ruolo]) => {
                return `<li>${ruolo === "Master" ? "Master" : nome} - ${dati.personaggi && dati.personaggi[nome] && dati.personaggi[nome].creato ? "✅ PG Creato" : "⏳ In creazione..."}</li>`;
            }).join('');

            document.getElementById('home-screen').innerHTML = `
                <h1>${dati.nome}</h1>
                ${linkStanza ? `<p>Link d'invito: <b>${linkStanza}</b></p>` : ""}
                <h3>Giocatori e Stato Personaggi:</h3>
                <ul>${lista}</ul>
                <p>Fase di creazione personaggio in corso...</p>
                <button id="btnVaiAlGioco">AVVIA LA SESSIONE DI GIOCO</button>
            `;

            const btnVaiGioco = document.getElementById('btnVaiAlGioco');
            if (btnVaiGioco) {
                btnVaiGioco.addEventListener('click', () => {
                    update(ref(database, 'stanze/' + stanzaId), { stato: 'gioco_attivo' });
                });
            }
        } else {
            const haCreatoPG = dati.personaggi && dati.personaggi[mioNome] && dati.personaggi[mioNome].creato;
            
            if (haCreatoPG) {
                document.getElementById('home-screen').style.display = 'block';
                document.getElementById('home-screen').innerHTML = `<h2>Personaggio salvato!</h2><p>In attesa che il Master avvii la sessione di gioco...</p>`;
            } else {
                document.getElementById('creazione-personaggio-screen').style.display = 'block';
            }
        }
    }
    else if (dati.stato === 'gioco_attivo') {
        nascondiTutteSchermate();
        const giocoScreen = document.getElementById('gioco-screen');
        if (giocoScreen) {
            giocoScreen.style.display = 'block';
            inizializzaPulsantiGioco();
        }
    }
}

document.getElementById('btnCreaAvventura').addEventListener('click', () => {
    const nomeAvventura = document.getElementById('nuovaAvventuraNome').value;
    const numGiocatori = document.getElementById('numeroGiocatori').value;
    if (nomeAvventura.trim() === "" || numGiocatori < 2) return alert("Inserisci dati validi!");

    mioNome = "Master";
    localStorage.setItem('mioNomeDnd', mioNome);

    const stanzaId = Date.now().toString(); 
    const stanzaRef = ref(database, 'stanze/' + stanzaId);
    const linkStanza = window.location.href.split('?')[0] + "?stanza=" + stanzaId;
    
    const datiIniziali = {
        nome: nomeAvventura,
        giocatori: { "Master": "Master" }, 
        stato: 'attesa'
    };

    set(stanzaRef, datiIniziali).then(() => {
        isListening = true;
        aggiornaUIStanza(datiIniziali, stanzaId, linkStanza);

        onValue(stanzaRef, (snapshot) => {
            const datiAggiornati = snapshot.val();
            if (datiAggiornati) {
                aggiornaUIStanza(datiAggiornati, stanzaId, linkStanza);
            }
        });
    });
});

document.getElementById('btnEntraStanza').addEventListener('click', () => {
    mioNome = document.getElementById('inputNomeGiocatore').value;
    if (mioNome.trim() === "") return alert("Inserisci un nome!");
    
    localStorage.setItem('mioNomeDnd', mioNome);

    document.getElementById('login-giocatore-screen').style.display = 'none';
    document.getElementById('home-screen').style.display = 'block';

    update(ref(database, 'stanze/' + stanzaIdDaUrl + '/giocatori'), { [mioNome]: "Giocatore" });

    if (!isListening) {
        isListening = true;
        onValue(ref(database, 'stanze/' + stanzaIdDaUrl), (snapshot) => {
            aggiornaUIStanza(snapshot.val(), stanzaIdDaUrl);
        });
    }
});

document.querySelectorAll('.stat').forEach(select => {
    select.addEventListener('change', (e) => {
        const val = e.target.value;
        document.querySelectorAll('.stat').forEach(s => {
            if (s !== e.target && s.value === val && val !== "") {
                alert("Valore già assegnato!");
                e.target.value = "";
            }
        });
    });
});

const TUTTE_LE_ABILITA = [
    "Acrobazia", "Addestramento Animali", "Arcano", "Atletica",
    "Furtività", "Indagare", "Inganno", "Intimidazione",
    "Intrattenere", "Medicina", "Natura", "Percezione",
    "Persuasione", "Rapidità di Mano", "Religione", "Intuizione",
    "Sopravvivenza", "Storia"
];

const abilitaClassi = {
    "Barbaro": {
        scelte: 2,
        lista: [
            "Addestramento Animali", "Atletica", "Intimidazione",
            "Natura", "Percezione", "Sopravvivenza"
        ]
    },
    "Bardo": {
        scelte: 3,
        lista: [...TUTTE_LE_ABILITA]
    },
    "Chierico": {
        scelte: 2,
        lista: [
            "Storia", "Intuizione", "Medicina", "Persuasione", "Religione"
        ]
    },
    "Druido": {
        scelte: 2,
        lista: [
            "Arcano", "Addestramento Animali", "Intuizione", "Medicina",
            "Natura", "Percezione", "Religione", "Sopravvivenza"
        ]
    },
    "Evocatore": {
        scelte: 2,
        lista: [
            "Addestramento Animali", "Arcano", "Intimidazione",
            "Intuizione", "Natura", "Percezione", "Sopravvivenza"
        ]
    },
    "Guerriero": {
        scelte: 2,
        lista: [
            "Acrobazia", "Addestramento Animali", "Atletica", "Intimidazione",
            "Intuizione", "Percezione", "Sopravvivenza", "Storia"
        ]
    },
    "Ladro": {
        scelte: 4,
        lista: [
            "Acrobazia", "Atletica", "Furtività", "Indagare",
            "Intrattenere", "Intuizione", "Percezione", "Persuasione",
            "Rapidità di Mano", "Inganno", "Falsificare"
        ]
    },
    "Mago": {
        scelte: 2,
        lista: [
            "Arcano", "Storia", "Indagare", "Intuizione", "Medicina", "Religione"
        ]
    },
    "Monaco": {
        scelte: 2,
        lista: [
            "Acrobazia", "Atletica", "Furtività", "Intimidazione",
            "Intuizione", "Religione", "Storia"
        ]
    },
    "Oracolo": {
        scelte: 2,
        lista: [
            "Religione", "Arcano", "Intuizione",
            "Persuasione", "Storia", "Percezione"
        ]
    },
    "Paladino": {
        scelte: 2,
        lista: [
            "Atletica", "Intimidazione", "Intuizione",
            "Medicina", "Religione", "Persuasione"
        ]
    },
    "Ranger": {
        scelte: 3,
        lista: [
            "Addestramento Animali", "Atletica", "Furtività", "Indagare",
            "Intuizione", "Natura", "Percezione", "Sopravvivenza"
        ]
    },
    "Stregone": {
        scelte: 2,
        lista: [
            "Arcano", "Inganno", "Intimidazione",
            "Intuizione", "Persuasione", "Religione"
        ]
    },
    "Warlock": {
        scelte: 2,
        lista: [
            "Arcano", "Storia", "Indagare", "Intimidazione",
            "Natura", "Religione", "Inganno"
        ]
    }
};

// Popolabile man mano che aggiungiamo le razze che concedono abilità extra o a scelta
const abilitaRazze = {};

const descrizioniClassi = {
    "Barbaro": `
        <h4>Barbaro</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 12 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +7 per ogni livello da barbaro dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Costituzione</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Addestramento Animali, Atletica, Intimidazione, Natura, Percezione e Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi; armi semplici e armi da guerra</p>
    `,
    "Bardo": `
        <h4>Bardo</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da bardo dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Destrezza e Carisma</p>
        <p><b>3 Competenze nelle Abilità tra:</b> ${TUTTE_LE_ABILITA.join(", ")}</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici, balestre a mano, spade corte, spade lunghe e stocchi</p>
        <p><b>Strumenti:</b> Tre strumenti musicali a tua scelta</p>
    `,
    "Chierico": `
        <h4>Chierico</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da chierico dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Storia, Intuizione, Medicina, Persuasione e Religione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi e armi semplici (alcuni Domini Divini sbloccano la competenza nelle armature pesanti e armi da guerra)</p>
    `,
    "Druido": `
        <h4>Druido</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da druido dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Intelligenza e Saggezza</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Addestrare Animali, Intuizione, Medicina, Natura, Percezione, Religione, Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi (i druidi non indossano armature o scudi fatti di metallo); bastoni ferrati, pugnali, dardi, giavellotti, lance, mazze, falcetti, fionde, cimitarre</p>
        <p><b>Strumenti:</b> Borsa da Erborista</p>
        <p><b>Linguaggi:</b> Druidico (linguaggio segreto dei druidi)</p>
    `,
    "Evocatore": `
        <h4>Evocatore</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Costituzione</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Addestrare Animali, Arcana, Intimidire, Intuizione, Natura, Percezione e Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici</p>
        <p><b>Privilegio di Classe:</b> L'evocatore può soggiogare delle creature per rievocarle in seguito; più il nemico è ferito più è facile il soggiogamento, ma è impossibile soggiogare persone anche se nemiche. Si possono usare un massimo di 3 soggiogamenti riusciti ogni giorno e si resettano ogni riposo lungo fino ad un massimo di 9 creature soggiogate. Una creatura soggiogata può sempre essere liberata in ogni momento anche in battaglia ma a discapito di un'azione bonus. Quando si evoca una creatura soggiogata si tira un d10 e il risultato equivale ai punti ferita aggiuntivi temporanei dati all'evocatore e dal momento che i pf aggiuntivi scendono a 0 la creatura viene dichiarata morta e non può più essere evocata fino al prossimo riposo lungo, ma se l'evocatore possiede 2 o più creature uguali (2 lupi, 2 scheletri, ecc.) può evocarle simultaneamente aggiungendo un d10 per i pf per ogni creatura evocata.</p>
    `,
    "Guerriero": `
        <h4>Guerriero</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 10 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +6 per ogni livello da guerriero dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Costituzione</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Acrobazia, Addestrare Animali, Atletica, Intimidire, Intuizione, Percezione, Sopravvivenza, Storia</p>
        <p><b>Competenze nelle Armi e Armature:</b> Tutte le armature (leggere, medie, pesanti), scudi; tutte le armi semplici e da guerra</p>
    `,
    "Ladro": `
        <h4>Ladro</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da ladro dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Destrezza e Intelligenza</p>
        <p><b>4 Competenze nelle Abilità tra:</b> Acrobazia, Atletica, Furtività, Indagare, Intrattenere, Intuizione, Percezione, Persuasione, Rapidità di Mano, Raggirare e Falsificare</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici, balestre a mano, spade corte, spade lunghe e stocchi</p>
        <p><b>Strumenti:</b> Strumenti da scasso</p>
        <p><b>Tiri Salvezza / Abilità - Competenza ed Esperienza:</b> Inizia con il Gergo dei Ladri (un linguaggio segreto)</p>
    `,
    "Mago": `
        <h4>Mago</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 6 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +4 per ogni livello da mago dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Intelligenza e Saggezza</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Storia, Indagare, Intuizione, Medicina e Religione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Nessuna armatura; pugnali, dardi, fionde, bastoni ferrati e balestre leggere</p>
    `,
    "Monaco": `
        <h4>Monaco</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da monaco dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Destrezza</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Acrobazia, Atletica, Furtività, Intimidire, Intuizione, Religione, Storia</p>
        <p><b>Competenze nelle Armi e Armature:</b> Nessuna armatura, nessun scudo; armi semplici e spade corte</p>
        <p><b>Strumenti:</b> Un tipo di strumenti da artigiano o uno strumento musicale a tua scelta</p>
    `,
    "Oracolo": `
        <h4>Oracolo</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + Modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per livello da Oracolo dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza, Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Religione, Arcano, Intuizione, Persuasione, Storia, Percezione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature Leggere, Armature Medie; Armi Semplici</p>
        <p><b>Strumenti:</b> 1 strumento da artigiano a scelta o Kit da Erboristeria</p>
        <p><b>Eredità Divina:</b> L'oracolo possiede il potere degli dei ovvero tramite un contratto stipulato con una divinità, può invocarla usando l'abilità "eredità divina" e dal momento che l'oracolo invoca una divinità diventa in grado di usare la tecnica riportata nella scheda enciclopedia della suddetta divinità.</p>
    `,
    "Paladino": `
        <h4>Paladino</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 10 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +6 per ogni livello da paladino dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Atletica, Intimidire, Intuizione, Medicina, Religione e Persuasione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Tutte le armature (leggere, medie, pesanti), scudi; armi semplici e armi da guerra</p>
    `,
    "Ranger": `
        <h4>Ranger</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 10 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +6 per ogni livello da ranger dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Forza e Destrezza</p>
        <p><b>3 Competenze nelle Abilità tra:</b> Addestrare Animali, Atletica, Furtività, Indagare, Intuizione, Natura, Percezione, Sopravvivenza</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere, armature medie, scudi; armi semplici e armi da guerra</p>
    `,
    "Stregone": `
        <h4>Stregone</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 6 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +4 per ogni livello da stregone dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Costituzione e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Inganno, Intimidire, Intuizione, Persuasione e Religione</p>
        <p><b>Competenze nelle Armi e Armature:</b> Nessuna armatura; dardi, pugnali, fionde, bastoni ferrati e balestre leggere</p>
    `,
    "Warlock": `
        <h4>Warlock</h4>
        <p><b>Punti Ferita al 1° Livello:</b> 8 + il tuo modificatore di Costituzione</p>
        <p><b>Punti Ferita ai Livelli Successivi:</b> +5 per ogni livello da warlock dopo il 1°</p>
        <p><b>Competenze nei Tiri Salvezza:</b> Saggezza e Carisma</p>
        <p><b>2 Competenze nelle Abilità tra:</b> Arcana, Storia, Indagare, Intimidire, Natura, Religione e Inganno</p>
        <p><b>Competenze nelle Armi e Armature:</b> Armature leggere; armi semplici</p>
    `
};

const descrizioniRazze = {
    "Nano": "<h4>Nano</h4><p><b>Bonus:</b> +2 Costituzione.</p>",
    "Elfo": "<h4>Elfo</h4><p><b>Bonus:</b> +2 Destrezza.</p>",
    "Halfling": "<h4>Halfling</h4><p><b>Bonus:</b> +2 Destrezza.</p>",
    "Umano": "<h4>Umano</h4><p><b>Bonus:</b> +1 a tutte le caratteristiche.</p>",
    "Dragonide Blu": "<h4>Dragonide Blu</h4><p><b>Bonus:</b> +2 Forza, +1 Carisma.</p>",
    "Dragonide Rosso": "<h4>Dragonide Rosso</h4><p><b>Bonus:</b> +2 Forza, +1 Carisma.</p>",
    "Dragonide Bianco": "<h4>Dragonide Bianco</h4><p><b>Bonus:</b> +2 Forza, +1 Carisma.</p>",
    "Gnomo": "<h4>Gnomo</h4><p><b>Bonus:</b> +2 Intelligenza.</p>",
    "Mezzelfo": "<h4>Mezzelfo</h4><p><b>Bonus:</b> +2 Carisma e +1 a due caratteristiche a scelta.</p>",
    "Mezzorco": "<h4>Mezzorco</h4><p><b>Bonus:</b> +2 Forza, +1 Costituzione.</p>",
    "Tiefling": "<h4>Tiefling</h4><p><b>Bonus:</b> +2 Carisma, +1 Intelligenza.</p>"
};

function aggiornaListaAbilitaScelta() {
    const classeSelezionata = document.getElementById('classePG').value;
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const container = document.getElementById('abilitaSceltaContainer');
    if (!container) return;

    const infoClasse = abilitaClassi[classeSelezionata];
    const infoRazza = abilitaRazze[razzaSelezionata];

    if (!infoClasse && !infoRazza) {
        container.style.display = 'none';
        container.innerHTML = "";
        return;
    }

    let html = `<h4>Abilità selezionabili</h4>`;

    if (infoClasse) {
        html += `<p><b>Da ${classeSelezionata} (scegline ${infoClasse.scelte}):</b></p><div style="display: flex; flex-wrap: wrap; gap: 10px;">`;
        infoClasse.lista.forEach(ab => {
            html += `<label style="cursor: pointer;"><input type="checkbox" class="chk-abilita-classe" value="${ab}"> ${ab}</label>`;
        });
        html += `</div>`;
    }

    if (infoRazza) {
        if (infoRazza.fisse && infoRazza.fisse.length > 0) {
            html += `<p style="margin-top: 10px;"><b>Da ${razzaSelezionata} (automatiche):</b> ${infoRazza.fisse.join(", ")}</p>`;
        }
        if (infoRazza.scelte && infoRazza.scelte > 0 && Array.isArray(infoRazza.lista)) {
            html += `<p style="margin-top: 10px;"><b>Da ${razzaSelezionata} (scegline ${infoRazza.scelte}):</b></p><div style="display: flex; flex-wrap: wrap; gap: 10px;">`;
            infoRazza.lista.forEach(ab => {
                html += `<label style="cursor: pointer;"><input type="checkbox" class="chk-abilita-razza" value="${ab}"> ${ab}</label>`;
            });
            html += `</div>`;
        }
    }

    container.innerHTML = html;
    container.style.display = 'block';

    if (infoClasse) {
        container.querySelectorAll('.chk-abilita-classe').forEach(chk => {
            chk.addEventListener('change', () => {
                const selezionate = container.querySelectorAll('.chk-abilita-classe:checked');
                if (selezionate.length > infoClasse.scelte) {
                    alert(`Puoi selezionare al massimo ${infoClasse.scelte} abilità per la classe ${classeSelezionata}!`);
                    chk.checked = false;
                }
            });
        });
    }

    if (infoRazza && infoRazza.scelte) {
        container.querySelectorAll('.chk-abilita-razza').forEach(chk => {
            chk.addEventListener('change', () => {
                const selezionate = container.querySelectorAll('.chk-abilita-razza:checked');
                if (selezionate.length > infoRazza.scelte) {
                    alert(`Puoi selezionare al massimo ${infoRazza.scelte} abilità per la razza ${razzaSelezionata}!`);
                    chk.checked = false;
                }
            });
        });
    }
}

function aggiornaBoxClasse(toggleSeGiaVisibile = false) {
    const classeSelezionata = document.getElementById('classePG').value;
    const box = document.getElementById('infoClasseBox');
    if (!box) return;

    if (!classeSelezionata) {
        box.innerHTML = "<p>Seleziona prima una classe dalla tendina!</p>";
        box.style.display = 'block';
        return;
    }

    if (descrizioniClassi[classeSelezionata]) {
        const eraGiaMostrataStessaClasse = (box.dataset.classeAttuale === classeSelezionata && box.style.display !== 'none');
        box.innerHTML = descrizioniClassi[classeSelezionata];
        box.dataset.classeAttuale = classeSelezionata;

        if (toggleSeGiaVisibile && eraGiaMostrataStessaClasse) {
            box.style.display = 'none';
        } else {
            box.style.display = 'block';
        }
    } else {
        box.innerHTML = `<p>Specifiche per <b>${classeSelezionata}</b> in arrivo.</p>`;
        box.style.display = 'block';
    }
}

document.getElementById('classePG').addEventListener('change', () => {
    aggiornaBoxClasse(false);
    aggiornaListaAbilitaScelta();
});

document.getElementById('razzaPG').addEventListener('change', () => {
    aggiornaListaAbilitaScelta();
});

document.getElementById('btnInfoClasse').addEventListener('click', () => {
    aggiornaBoxClasse(true);
});

document.getElementById('btnInfoRazza').addEventListener('click', () => {
    const razzaSelezionata = document.getElementById('razzaPG').value;
    const box = document.getElementById('infoRazzaBox');
    if (!razzaSelezionata) {
        box.innerHTML = "<p>Seleziona prima una razza dalla tendina!</p>";
        box.style.display = 'block';
        return;
    }
    if (descrizioniRazze[razzaSelezionata]) {
        box.innerHTML = descrizioniRazze[razzaSelezionata];
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    }
});

document.getElementById('btnSalvaPG').addEventListener('click', () => {
    const nomePG = document.getElementById('nomePG').value;
    const descrizionePG = document.getElementById('descrizionePG').value;
    const obiettivoPG = document.getElementById('obiettivoPG').value;
    const classePG = document.getElementById('classePG').value;
    const razzaPG = document.getElementById('razzaPG').value;

    if (nomePG.trim() === "" || classePG === "" || razzaPG === "") {
        return alert("Inserisci almeno il nome del personaggio, la classe e la razza!");
    }

    const selectStats = document.querySelectorAll('#caratteristiche-container .stat');
    const caratteristiche = {
        forza: selectStats[0].value,
        costituzione: selectStats[1].value,
        destrezza: selectStats[2].value,
        intelligenza: selectStats[3].value,
        saggezza: selectStats[4].value,
        carisma: selectStats[5].value
    };

    const abilitaClasseSelezionate = Array.from(document.querySelectorAll('.chk-abilita-classe:checked')).map(c => c.value);
    const abilitaRazzaSelezionate = Array.from(document.querySelectorAll('.chk-abilita-razza:checked')).map(c => c.value);
    const abilitaRazzaFisse = (abilitaRazze[razzaPG] && abilitaRazze[razzaPG].fisse) ? abilitaRazze[razzaPG].fisse : [];

    const pgRef = ref(database, 'stanze/' + stanzaIdDaUrl + '/personaggi/' + mioNome);
    
    set(pgRef, {
        nomePG: nomePG,
        descrizione: descrizionePG,
        obiettivo: obiettivoPG,
        classe: classePG,
        razza: razzaPG,
        abilita: [...new Set([...abilitaRazzaFisse, ...abilitaClasseSelezionate, ...abilitaRazzaSelezionate])],
        statistiche: caratteristiche,
        creato: true
    }).then(() => {
        alert("Personaggio salvato con successo!");
        document.getElementById('creazione-personaggio-screen').style.display = 'none';
        document.getElementById('home-screen').style.display = 'block';
        document.getElementById('home-screen').innerHTML = `<h2>Personaggio salvato!</h2><p>In attesa che l'avventura si avvii...</p>`;
    }).catch((error) => {
        alert("Errore durante il salvataggio: " + error.message);
    });
});
