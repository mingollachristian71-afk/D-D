// bestiario.js - Gestisce il Bestiario dei mostri e dei Draghi Divini con statistiche e ricerca

export const CREATURE_BESTIARIO = [
    {
        nome: "1. Ratto dei Miasmi",
        descrizione: "Ratti giganti che proliferano nelle rovine umide e prive di luce.",
        gs: "GS 1/8 (25 PE)",
        soggiogamento: "1",
        pf: "7",
        ca: "12",
        velocita: "9m, Scalare 6m",
        sensi: "Scurovisione 18m",
        difese: "Resistenze: Danno da Veleno",
        abilita: "Morso Infetto: +4 al colpire, portata 1,5m. TS su Costituzione (CD 10) o Avvelenato per 1 minuto (ogni turno esegue un tiro salvezza).",
        danni: "Morso Infetto: 1d4 + 2 Perforante.",
        bottino: "1x Dente d'Ossidiana (1 MO), 1x Sacca Biliare Tossica (usabile con Kit Velenaro)."
    },
    {
        nome: "2. Formica Astrale Operaria",
        descrizione: "Insetti corazzati grandi come cani che scavano gallerie nella roccia contaminata dalle schegge della guerra.",
        gs: "GS 1/4 (50 PE)",
        soggiogamento: "1",
        pf: "18",
        ca: "14",
        velocita: "9m, Scavare 4,5m",
        sensi: "Percezione Cieca 9m",
        difese: "Nessuna",
        abilita: "Chela Tagliente: +4 al colpire, portata 1,5m.",
        danni: "Chela Tagliente: 1d6 + 2 Tagliente.",
        bottino: "2x Piastre di Chitina Grezza, 1x Cristallo di Terra Fusa (2 MO)."
    },
    {
        nome: "3. Scheletro dal Conflitto",
        descrizione: "I resti di vecchi fanti della Grande Guerra, tenuti insieme da residui di magia.",
        gs: "GS 1/4 (50 PE)",
        soggiogamento: "1",
        pf: "18",
        ca: "13 (Arnesi arrugginiti)",
        velocita: "9m",
        sensi: "Scurovisione 18m",
        difese: "Vulnerabilità: Danno Contundente | Immunità: Veleno, Avvelenato",
        abilita: "Spada Corta Arrugginita: +4 al colpire, portata 1,5m.",
        danni: "Spada Corta Arrugginita: 1d6 + 2 Perforante.",
        bottino: "5 MO, 1x Elmo Infranto da Soldato, Spada Corta usurata."
    },
    {
        nome: "4. Mastino della Frattura",
        descrizione: "Lupi deformati dalle oscillazioni magiche delle terre contaminate.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "2",
        pf: "30",
        ca: "13",
        velocita: "12m",
        sensi: "Scurovisione 18m, Olfatto Acuto",
        difese: "Resistenze: Danno Necrotico",
        abilita: "Tattica di Branco (Vantaggio se ha alleati vicino al bersaglio). Morso Distorcente: +5 al colpire, portata 1,5m; TS su Forza (CD 12) o cade Prono.",
        danni: "Morso Distorcente: 1d6 + 3 Perforante + 1d4 Necrotico.",
        bottino: "Pelliccia Contaminata (5 MO), Zanna della Frattura (1 MO)."
    },
    {
        nome: "5. Sanguisuga dei Miasmi",
        descrizione: "Viscido parassita che caccia immerso nella nebbia tossica e nei corsi d'acqua acidi.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "20",
        ca: "12",
        velocita: "6m, Nuoto 12m",
        sensi: "Standard",
        difese: "Immunità: Prono, Trattenuto | Resistenze: Acido, Veleno",
        abilita: "Morso Parassitario: +4 al colpire, portata 1,5m; si aggancia al bersaglio infliggendo 1d6 Danni da Acido automatici all'inizio del turno del bersaglio per un turno.",
        danni: "Morso Parassitario: 1d4 + 2 Perforante (+ 1d6 Acido se agganciata).",
        bottino: "1x Ghiandola Acida Integra (5 MO)."
    },
    {
        nome: "6. Goblin Cannibale delle Macerie",
        descrizione: "Predoni superstiti regrediti allo stato selvaggio che sopravvivono cacciando qualsiasi cosa si muova.",
        gs: "GS 1/4 (50 PE)",
        soggiogamento: "1",
        pf: "8",
        ca: "15 (Pelli e scudo)",
        velocita: "9m",
        sensi: "Scurovisione 18m",
        difese: "Nessuna",
        abilita: "Fuga Rapida (Può Disimpegnarsi o Nascondersi come Azione Bonus). Sferzata: +4 al colpire, portata 1,5m.",
        danni: "Sferzata: 1d6 + 2 Tagliente.",
        bottino: "1d4 MO, Orecchie secche."
    },
    {
        nome: "7. Spettro del Soldato Inquieto",
        descrizione: "L'anima tormentata di un guerriero la cui vita è stata spezzata dalla spaccatura.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "32",
        ca: "11",
        velocita: "0m, Volo 9m (Lievitazione)",
        sensi: "Standard",
        difese: "Immunità: Veleno, Inconscio, Prono, Paralizzato | Resistenze: Danni da armi non magiche",
        abilita: "Tocco Gelido: +3 al colpire, portata 1,5m.",
        danni: "Tocco Gelido: 2d6 Danno Necrotico.",
        bottino: "1x Polvere di Etere Necrotico (15 MO), Medaglione di Guerra scheggiato."
    },
    {
        nome: "8. Arpia della Spaccatura",
        descrizione: "Cacciatrice alata impregnata di distorsione che aggredisce dall'alto.",
        gs: "GS 2 (450 PE)",
        soggiogamento: "3",
        pf: "38",
        ca: "14",
        velocita: "3m, Volo 18m",
        sensi: "Standard",
        difese: "Nessuna",
        abilita: "Grido della Frattura (Ricarica 5-6 turni): Cono di 9m, TS su Saggezza (CD 12) o Spaventato per 1 min. Artigli di Cristallo: +5 al colpire.",
        danni: "Grido della Frattura: 3d6 Danni | Artigli di Cristallo: 2d4 + 3 Tagliente + 1d4 Forza.",
        bottino: "2x Piume di Cristallo Astrale (20 MO ciascuna), Artigli affilati."
    },
    {
        nome: "9. Cubo Gelatinoso Corrotto",
        descrizione: "Una massa melmosa e acida che ripulisce i corridoi sotterranei inglobando e sciogliendo carne e metallo.",
        gs: "GS 2 (450 PE)",
        soggiogamento: "3",
        pf: "84",
        ca: "6",
        velocita: "4,5m",
        sensi: "Standard",
        difese: "Immunità: Cecità, Sordo, Prono, Stordito",
        abilita: "Inglobare: Muove sopra una creatura Media o Piccola; TS su Destrezza (CD 12) o viene inglobata e Trattenuta per 3 turni.",
        danni: "Inglobare: 3d6 Danni da Acido all'inizio di ogni turno.",
        bottino: "Monete non scioglibili nel ventre (10 MO), 1x Gemma intatta."
    },
    {
        nome: "10. Bandito delle Lande Devastate",
        descrizione: "Disertori e fuorilegge umani che sopravvivono assaltando i viaggiatori ai confini delle zone sicure.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "1",
        pf: "20",
        ca: "12",
        velocita: "9m",
        sensi: "Standard",
        difese: "Nessuna",
        abilita: "Spada Lunga (+3, portata 1,5m) oppure Balestra Leggera (+3, raggio 24/96m).",
        danni: "Spada Lunga: 1d8 + 1 Tagliente | Balestra Leggera: 1d8 + 1 Perforante.",
        bottino: "1d8 MO, Spada Lunga, Balestra Leggera con 10 dardi, Razioni."
    },
    {
        nome: "11. Fungo Allucinogeno Camminante",
        descrizione: "Vegetale mutato che rilascia spore letali e confuse se minacciato o calpestato.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "2",
        pf: "10",
        ca: "5",
        velocita: "6m",
        sensi: "Standard",
        difese: "Nessuna",
        abilita: "Esplosione di Spore (Alla Morte): nube entro 3m, TS su Costituzione (CD 12) o Stordito per 1 turno. Tocco Sporigeno: +3 al colpire.",
        danni: "Tocco Sporigeno: 2d4 Danno da Veleno.",
        bottino: "2x Spore Allucinogene intatte (utilizzabili per pozioni o veleni)."
    },
    {
        nome: "12. Ghoul Mangia-Carogne",
        descrizione: "Umani contaminati da una maledizione che divorano sia i vivi che i morti.",
        gs: "GS 2 (450 PE)",
        soggiogamento: "3",
        pf: "28",
        ca: "12",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Veleno, Avvelenato",
        abilita: "Artigli Paralizzanti: +4 al colpire, portata 1,5m; TS su Costituzione (CD 10) o Paralizzato per 1 minuto (TS ripetibile ogni turno).",
        danni: "Artigli Paralizzanti: 2d4 + 2 Tagliente.",
        bottino: "1d6 MO, Anelli strappati alle vittime (10 MO)."
    },
    {
        nome: "13. Serpente delle Rocce",
        descrizione: "Grosso rettile corazzato con scaglie di pietra in grado di mimetizzarsi perfettamente nell'ambiente.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "32",
        ca: "15",
        velocita: "9m, Scalare 9m",
        sensi: "Standard",
        difese: "Nessuna",
        abilita: "Stritolamento: +4 al colpire, portata 1,5m; Trattenuto (CD 12 per liberarsi, altrimenti 3 turni).",
        danni: "Stritolamento: 1d8 + 2 Contundente (+ 1d4 all'inizio del turno se trattenuto).",
        bottino: "Pelle di Serpente Roccioso (15 MO)."
    },
    {
        nome: "14. Sciame di Coleotteri Fiammeggianti",
        descrizione: "Migliaia di piccoli insetti la cui corazza sfregando genera scintille e vampate.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "2",
        pf: "22",
        ca: "12",
        velocita: "6m, Volo 9m",
        sensi: "Standard",
        difese: "Resistenze: Danno da Fuoco, Danni da armi non magiche",
        abilita: "Morsi Fiammeggianti: +3 al colpire, occupa lo spazio del bersaglio.",
        danni: "Morsi Fiammeggianti: 2d6 Danno da Fuoco.",
        bottino: "1x Boccetta di Polvere Pirofagica (usabile per bomba alchemica)."
    },
    {
        nome: "15. Elementale Minore della Cenere",
        descrizione: "Un piccolo vortice di cenere e lapilli rimasto attivo dopo i grandi incantesimi della guerra.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "30",
        ca: "13",
        velocita: "0m, Volo 12m",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Veleno, Prono",
        abilita: "Soffio di Lapilli: +4 al colpire, portata 3m.",
        danni: "Soffio di Lapilli: 1d8 + 2 Fuoco.",
        bottino: "1x Essenza di Cenere Calda (12 MO)."
    },
    {
        nome: "16. Gargoyle Guardiano Corrotto",
        descrizione: "Statua di pietra animata posizionata a protezione di antichi santuari o rovine arcaiche.",
        gs: "GS 2 (450 PE)",
        soggiogamento: "3",
        pf: "60",
        ca: "15",
        velocita: "9m, Volo 18m",
        sensi: "Standard",
        difese: "Resistenze: Danni fisici non magiche",
        abilita: "Multiattacco: due attacchi con gli Artigli (+4 al colpire).",
        danni: "Artigli: 1d6 + 2 Tagliente ciascuno.",
        bottino: "1x Cuore di Pietra Magica (25 MO)."
    },
    {
        nome: "17. Abominio Strisciante",
        descrizione: "Amalgama di cadaveri di soldati fusi insieme dalla contaminazione.",
        gs: "GS 3 (700 PE)",
        soggiogamento: "4",
        pf: "80",
        ca: "14",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Spaventato, Stordito | Resistenze: Danni fisici non magiche",
        abilita: "Aura di Decomposizione (entro 3m). Maglio di Carne: +6 al colpire, portata 1,5m; TS su Costituzione (CD 13) o Stordito.",
        danni: "Aura: 1d4 Veleno | Maglio di Carne: 2d6 + 4 Contundente.",
        bottino: "20 MO tra i resti, 1x Nucleo di Carne Maledetta (40 MO)."
    },
    {
        nome: "18. Fabbro di Carne (Cultista Corrotto)",
        descrizione: "Uno stregone sfigurato che usa chirurgia alchemica e magia di basso livello per assemblare mostri.",
        gs: "GS 2 (450 PE)",
        soggiogamento: "3",
        pf: "33",
        ca: "12 (Vesti incantate)",
        velocita: "9m",
        sensi: "Standard",
        difese: "Nessuna",
        abilita: "Evocazione (ogni 3 turni): 1d4 / 2 arrotondato per eccesso (min 1) Goblin Cannibale delle Macerie. Incantesimi: Dardo Incantato 2/giorno. Bisturi Alchemico: +4, portata 1,5m.",
        danni: "Bisturi Alchemico: 1d4 + 2 Tagliente + 1d6 Acido | Dardo Incantato: 3d4 + 3 Forza.",
        bottino: "Attrezzi da Cerusico, Note Alchemiche (25 MO), Appunti sui mostri."
    },
    {
        nome: "19. Lupo d'Acciaio Rianimato",
        descrizione: "Un automa da guerra in metallo e ingranaggi, danneggiato ma ancora in grado di eseguire protocolli d'attacco.",
        gs: "GS 3 (700 PE)",
        soggiogamento: "4",
        pf: "55",
        ca: "16",
        velocita: "12m",
        sensi: "Standard",
        difese: "Immunità: Veleno, Affascinato, Paralizzato, Avvelenato",
        abilita: "Zanna Meccanica: +5 al colpire, portata 1,5m; se Media o inferiore, TS su Forza (CD 13) o Trattenuta.",
        danni: "Zanna Meccanica: 2d8 + 3 Perforante.",
        bottino: "3x Ingranaggi d'Acciaio Armonico (15 MO ciascuno), 1x Batteria di Luce Fusa (30 MO)."
    },
    {
        nome: "20. Mimic delle Macerie",
        descrizione: "Un predatore mutaforma che assume le sembianze di casse di provviste o bauli abbandonati nelle rovine.",
        gs: "GS 2 (450 PE)",
        soggiogamento: "3",
        pf: "58",
        ca: "10",
        velocita: "4,5m",
        sensi: "Standard",
        difese: "Immunità: Prono",
        abilita: "Forma Falsa (fermo). Pseudopodio Adesivo: +5 al colpire, portata 1,5m; vittima appiccicata/Trattenuta.",
        danni: "Pseudopodio Adesivo: 1d6 + 3 Contundente.",
        bottino: "3d8 MO, 1x Secrezione Adesiva (usabile come colla/trappola)."
    },
    {
        nome: "21. Folletto della Brina Astrale",
        descrizione: "Piccola creatura alata fatta di ghiaccio cristallizzato, nata dove il freddo mortale di Aisu e le spaccature magiche si sovrappongono.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "1",
        pf: "25",
        ca: "13",
        velocita: "6m, Volo 12m",
        sensi: "Scurovisione 18m",
        difese: "Immunità: Danno da Freddo | Vulnerabilità: Danno da Fuoco",
        abilita: "Dardo di Ghiaccio: +5 a distanza (18m); riduce la velocità del bersaglio di 3m fino all'inizio del turno successivo.",
        danni: "Dardo di Ghiaccio: 1d6 + 3 Freddo.",
        bottino: "2x Schegge di Ghiaccio Eterno (5 MO ciascuna, reagenti alchemici)."
    },
    {
        nome: "22. Scarabeo Elettrico di Vespera",
        descrizione: "Un insetto corazzato grande come un cane il cui guscio accumula carica dagli attacchi nemici.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "1",
        pf: "50",
        ca: "5",
        velocita: "9m, Scalare 9m",
        sensi: "Percezione Cieca 9m",
        difese: "Immunità: Danno da Fulmine",
        abilita: "Scarica di Contatto (+4, 1,5m, d6 cumulativi fino a 4d6 dopo 3 colpi subiti). Reazione Elettrica: 2 danni da Fulmine se colpito in mischia con armatura metallica.",
        danni: "Scarica di Contatto: 1d6 + 2 Fulmine (scala fino a 4d6 + 2).",
        bottino: "1x Guscio di Magnesio Magnetico (8 MO)."
    },
    {
        nome: "23. Melma Acida delle Fosse",
        descrizione: "Una pozza semiliquida di acido vivo che striscia nei condotti e nei sotterranei, sciogliendo materia organica.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "1",
        pf: "25",
        ca: "8",
        velocita: "6m, Nuoto 6m",
        sensi: "Standard",
        difese: "Immunità: Acido, Prono, Inconscio | Vulnerabilità: Danno da Fuoco",
        abilita: "Spruzzo di Miasma: +4, portata 1,5m; armi/armature non magiche subiscono -1 temporaneo finché non riparate.",
        danni: "Spruzzo di Miasma: 2d4 + 2 Acido.",
        bottino: "1x Boccetta di Acido Concentrato (10 MO)."
    },
    {
        nome: "24. Spirito Risonante di Fion",
        descrizione: "Una manifestazione sonora incorporea che vaga emettendo lamenti acuti e vibrazioni che destabilizzano l'equilibrio.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "1",
        pf: "16 (4d6 + 2)",
        ca: "12",
        velocita: "0m, Volo 9m (Lievitazione)",
        sensi: "Standard",
        difese: "Immunità: Sonoro, Prono, Grappolo, Trattenuto | Resistenze: Danni da armi fisiche non magiche",
        abilita: "Onda di Frattura: +4 a distanza (12m); TS su Costituzione (CD 11) o Svantaggio al prossimo tiro per colpire.",
        danni: "Onda di Frattura: 1d6 + 2 Sonoro.",
        bottino: "1x Cristallo di Risonanza Vocale (12 MO)."
    },
    {
        nome: "25. Serpente delle Ombre di Selia",
        descrizione: "Un rettile ricoperto di scaglie nerissime che sembra fondersi letteralmente con il buio, cacciando di sorpresa.",
        gs: "GS 1/2 (100 PE)",
        soggiogamento: "1",
        pf: "20",
        ca: "13",
        velocita: "9m, Nuoto 9m",
        sensi: "Scurovisione 36m",
        difese: "Resistenze: Danno Necrotico",
        abilita: "Mimetismo d'Ombra (Vantaggio a Furtività in Penombra/Oscurità). Morso dell'Ombra: +5, portata 1,5m.",
        danni: "Morso dell'Ombra: 1d4 + 3 Perforante + 1d4 Necrotico.",
        bottino: "Pelle di Serpente d'Ombra (7 MO)."
    },
    {
        nome: "26. Elementale Minore del Gelato (Brina)",
        descrizione: "Un piccolo agglomerato di neve dura, stalattiti e aria gelida che si muove fluttuando e congelando l'ambiente intorno a sé.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "28",
        ca: "13",
        velocita: "6m, Volo 9m",
        sensi: "Standard",
        difese: "Immunità: Freddo, Veleno, Prono | Vulnerabilità: Fuoco",
        abilita: "Soffio di Brina (Ricarica 5-6): Cono 4,5m, TS su Destrezza (CD 12); dimezza velocità se fallito.",
        danni: "Soffio di Brina: 2d6 Freddo (metà se riuscito).",
        bottino: "1x Cuore di Ghiaccio Astrale (15 MO)."
    },
    {
        nome: "27. Elementale Minore del Fulmine (Scintilla)",
        descrizione: "Una sfera di energia elettrica che sfreccia sul campo di battaglia rimbalzando tra i bersagli.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "30",
        ca: "14",
        velocita: "0m, Volo 15m",
        sensi: "Standard",
        difese: "Immunità: Fulmine, Prono, Trattenuto",
        abilita: "Dardo Voltano: +5 a distanza (15m); Vantaggio contro bersagli in armatura prevalentemente metallica.",
        danni: "Dardo Voltano: 1d8 + 3 Fulmine.",
        bottino: "1x Scintilla Condensata in Boccetta (15 MO)."
    },
    {
        nome: "28. Elementale Minore della Morte (Miasma)",
        descrizione: "Una nube gassosa e senziente di colore verde malaticcio che emana l'odore della decomposizione.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "30",
        ca: "11",
        velocita: "0m, Volo 9m",
        sensi: "Standard",
        difese: "Immunità: Veleno, Avvelenato, Prono",
        abilita: "Nube Tossica (entro 1,5m, TS Costituzione CD 12 o Avvelenato 1 turno). Tocco Putrescente: +3.",
        danni: "Tocco Putrescente: 1d8 + 1 Veleno + 1d4 Necrotico.",
        bottino: "1x Essenza di Miasma Puro (15 MO)."
    },
    {
        nome: "29. Golem piccolo di Magma",
        descrizione: "Un piccolo costrutto di roccia vulcanica colata, alto meno di un metro ma estremamente pesante e rovente.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "35",
        ca: "14",
        velocita: "6m",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Veleno, Pietrificato | Vulnerabilità: Danno da Freddo",
        abilita: "Pugno di Roccia Calda: +4 in mischia.",
        danni: "Pugno di Roccia Calda: 1d6 + 2 Contundente + 1d4 Fuoco.",
        bottino: "2x Frammenti di Magma Solidificato (10 MO ciascuno)."
    },
    {
        nome: "30. Golem piccolo di Fango",
        descrizione: "Piccolo costrutto di melma densa ed escrementi assemblato per difendere i laboratori.",
        gs: "GS 1 (200 PE)",
        soggiogamento: "2",
        pf: "35",
        ca: "11",
        velocita: "6m, Nuoto 9m",
        sensi: "Standard",
        difese: "Immunità: Acido, Veleno, Prono",
        abilita: "Schiaffo Viscido: +3 in mischia; Piccola/Media TS Forza (CD 11) o velocità 0 fino al turno successivo.",
        danni: "Schiaffo Viscido: 1d6 + 1 Contundente + 1d4 Acido.",
        bottino: "1x Nucleo di Fango Alchemico (12 MO)."
    },
    {
        nome: "31. Spettro del Comandante Infranto",
        descrizione: "L'anima incorporea di un generale della Grande Guerra, legata a un'armatura spettrale che guida ancora le legioni dei caduti.",
        gs: "GS 4 (1.100 PE)",
        soggiogamento: "3",
        pf: "80",
        ca: "16",
        velocita: "0m, Volo 12m (Lievitazione)",
        sensi: "Standard",
        difese: "Immunità: Veleno, Inconscio, Prono, Paralizzato | Resistenze: Danni fisici non magiche, Necrotico",
        abilita: "Comando Tattico (Azione Bonus): alleato non morto entro 9m fa un attacco in mischia. Lama del Rancore Spettrale: +6, portata 1,5m; TS Costituzione (CD 13) o riduce PF massimi.",
        danni: "Lama del Rancore Spettrale: 1d8 + 8 Necrotico.",
        bottino: "1x Polvere di Etere Astrale (40 MO), Medaglia Militare Consacrata (30 MO)."
    },
    {
        nome: "32. Colosso delle Scorie (Elementale di Terra e Magma)",
        descrizione: "Una gigantesca mole di roccia fusa e ferro fuso nata dalle cicatrici della guerra, che emana un calore insopportabile.",
        gs: "GS 5 (1.800 PE)",
        soggiogamento: "4",
        pf: "100",
        ca: "17",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Veleno | Vulnerabilità: Freddo",
        abilita: "Aura Incandescente (1,5m). Maglio Fuso (Multiattacco x2): +7, portata 1,5m. Carica di Magma (Ricarica 5-6): linea 9m, TS Destrezza (CD 14) o A Terra.",
        danni: "Aura: 1d6 Fuoco | Maglio Fuso: 2d8 + 4 Contundente + 1d6 Fuoco | Carica: 4d6 Fuoco.",
        bottino: "2x Lingotti di Ferro Astrale Fuso (50 MO ciascuno), 1x Cuore di Magma Intatto (80 MO)."
    },
    {
        nome: "33. Arpia della Tempesta di Vespera",
        descrizione: "Mutaforma alato dalle piume d'acciaio increspate di scariche elettriche continue.",
        gs: "GS 4 (1.100 PE)",
        soggiogamento: "3",
        pf: "80",
        ca: "15",
        velocita: "3m, Volo 18m",
        sensi: "Scurovisione 36m",
        difese: "Immunità: Fulmine",
        abilita: "Artiglio Voltano (Multiattacco x2): +6, portata 1,5m. Saetta Risonante (Ricarica 5-6): linea 15m, TS Destrezza (CD 13) o Stordito.",
        danni: "Artiglio Voltano: 1d8 + 3 Tagliente + 1d6 Fulmine | Saetta Risonante: 4d8 Fulmine (metà se riuscito).",
        bottino: "3x Piume Conduttive di Vespera (25 MO ciascuna), 1x Ghiandola Elettrica (50 MO)."
    },
    {
        nome: "34. Basilisco della Corruzione",
        descrizione: "Rettile a sei zampe le cui piastre dorsali trasudano acido concentrato e il cui sguardo puzza di morte.",
        gs: "GS 5 (1.800 PE)",
        soggiogamento: "4",
        pf: "86",
        ca: "15",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Acido, Veleno, Avvelenato, Pietrificato",
        abilita: "Sguardo Tossico (9m, TS Costituzione CD 13 o Avvelenato e velocità dimezzata per 1 min). Morso Corrosivo: +6, portata 1,5m.",
        danni: "Morso Corrosivo: 2d10 + 3 Perforante + 2d6 Acido.",
        bottino: "1x Occhio di Basilisco integro (75 MO), 2x Boccette di Acido Corrosivo Naturale (30 MO ciascuna)."
    },
    {
        nome: "35. Incubo del Gelo di Aisu",
        descrizione: "Un costrutto spettrale a forma di leone fatto di ghiaccio nero e vapore congelante.",
        gs: "GS 6 (2.300 PE)",
        soggiogamento: "4",
        pf: "90",
        ca: "16",
        velocita: "15m",
        sensi: "Standard",
        difese: "Immunità: Freddo, Veleno, Avvelenato, Prono | Vulnerabilità: Fuoco",
        abilita: "Aura di Congelamento (3m). Zanna di Brina (Multiattacco x2): +7, portata 1,5m. Ruggito della Tundra (Ricarica 5-6): area 6m, TS Costituzione (CD 14) o Trattenuto 1 turno.",
        danni: "Zanna di Brina: 2d6 + 4 Perforante + 2d6 Freddo | Ruggito: 5d6 Freddo (metà se riuscito).",
        bottino: "1x Cristal-Cuore di Aisu (120 MO), 2x Zanne di Ghiaccio Eterno (40 MO ciascuna)."
    },
    {
        nome: "36. Maledizione Strisciante di Echidna",
        descrizione: "Un'abominevole crasi tra un serpente gigante e una creatura marina, nata dalla rabbia della Dea dei Mostri.",
        gs: "GS 6 (2.300 PE)",
        soggiogamento: "4",
        pf: "120",
        ca: "17",
        velocita: "9m, Nuoto 12m",
        sensi: "Percezione Cieca 18m",
        difese: "Immunità: Acido",
        abilita: "Multiattacco: Chela Morsa + Coda Spinosa. Chela Morsa (+7, 1,5m, Trattenuto CD 14). Coda Spinosa (+7, 3m).",
        danni: "Chela Morsa: 2d8 + 4 Contundente | Coda Spinosa: 2d6 + 4 Perforante + 1d8 Acido.",
        bottino: "4x Piastre di Chitina Abissale (40 MO ciascuna), 1x Veleno di Echidna Concentrato (90 MO)."
    },
    {
        nome: "37. Costrutto Balistico della Legione",
        descrizione: "Un automa da assedio su ruote di ferro dotato di balestre a ripetizione e magli di bronzo.",
        gs: "GS 5 (1.800 PE)",
        soggiogamento: "3",
        pf: "90",
        ca: "18",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Veleno, Avvelenato, Affascinato, Paralizzato, Stordito",
        abilita: "Raffica di Dardi d'Acciaio (+6, 24/96m, 3 attacchi). Maglio da Demolizione (+7, 1,5m).",
        danni: "Raffica: 3x (1d8 + 3 Perforante) | Maglio: 2d10 + 4 Contundente.",
        bottino: "50x Dardi Pesanti perfetti, 2x Ingranaggi in Bronzo Armonico (40 MO ciascuno), 1x Caldaia Alchemica (60 MO)."
    },
    {
        nome: "38. Ululatore delle Ombre di Selia",
        descrizione: "Un predatore spettrale simile a una pantera fatta di oscurità vivente che si sposta tra i piani divini e umani.",
        gs: "GS 4 (1.100 PE)",
        soggiogamento: "3",
        pf: "52",
        ca: "14",
        velocita: "15m",
        sensi: "Visione Cieca 18m, Scurovisione 36m",
        difese: "Resistenze: Danno Necrotico, armi non magiche",
        abilita: "Passo dell'Ombra (Azione Bonus): teletrasporto 9m tra ombre. Artiglio Psichico (+6, 1,5m, Vantaggio in Penombra/Oscurità).",
        danni: "Artiglio Psichico: 2d6 + 3 Tagliente + 1d6 Psichico.",
        bottino: "1x Pelle di Ombra Vivente (60 MO), 1x Essenza di Notte Liquida (35 MO)."
    },
    {
        nome: "39. Arconte della Fucina Corrotta",
        descrizione: "Un tempo servitore celeste della fucina, ora impazzito e fuso con il metallo incandescente che forgiava.",
        gs: "GS 7 (2.900 PE)",
        soggiogamento: "5",
        pf: "130",
        ca: "17",
        velocita: "9m, Volo 9m",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Veleno, Avvelenato | Resistenze: Danni da armi non magiche",
        abilita: "Multiattacco: 2 Martelli della Fucina (+8, 1,5m). Invocazione dell'Incudine (Ricarica 5-6): raggio 6m, TS Forza (CD 15) o Proni.",
        danni: "Martello: 2d8 + 5 Contundente + 2d6 Fuoco | Incudine: 4d8 Radioso + 2d8 Contundente (metà se riuscito).",
        bottino: "1x Martello da Guerra Consacrato a Sven (150 MO), 1x Nucleo di Fuoco Celeste (100 MO)."
    },
    {
        nome: "40. Infiltratore di Piombo della Frattura",
        descrizione: "Una creatura dal sangue di mercurio che tramuta la carne delle sue prede in minerale morto.",
        gs: "GS 6 (2.300 PE)",
        soggiogamento: "4",
        pf: "100",
        ca: "15",
        velocita: "9m",
        sensi: "Scurovisione 18m",
        difese: "Immunità: Pietrificato",
        abilita: "Sguardo di Piombo (3m, TS Costituzione CD 14 o Trattenuto; secondo fallimento Pietrificato permanente). Morsi di Mercurio (Multiattacco x2, +6, 1,5m).",
        danni: "Morsi di Mercurio: 1d6 + 3 Perforante + 2d6 Veleno.",
        bottino: "1x Nucleo di Mercurio Liquido (100 MO), 2x Zanne di Piombo fuso (30 MO ciascuna)."
    },
    {
        nome: "41. Treant Corrotto dalle Miasme",
        descrizione: "Un antico spirito degli alberi contaminato dagli acidi e dalle radiazioni magiche della guerra.",
        gs: "GS 7 (2.900 PE)",
        soggiogamento: "5",
        pf: "140",
        ca: "16",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Acido, Veleno | Vulnerabilità: Fuoco",
        abilita: "Multiattacco: 2 Rami Uncinati (+8, 3m). Radici Strangolatrici (Ricarica 5-6): raggio 9m, TS Forza (CD 15) o Trattenuto + 2d6 Acido all'inizio del turno.",
        danni: "Ramo Uncinato: 3d6 + 5 Contundente + 1d6 Acido.",
        bottino: "3x Cuori di Legno Astrale (50 MO ciascuno), 2x Linfa Acida Purificabile (40 MO ciascuna)."
    },
    {
        nome: "42. Devastatore Psionico di Sheridan",
        descrizione: "Abominio fluttuante provvisto di tentacoli e un grande occhio centrale, nato dagli eccessi della magia del Creatore.",
        gs: "GS 8 (3.900 PE)",
        soggiogamento: "5",
        pf: "120",
        ca: "16",
        velocita: "0m, Volo 12m (Lievitazione)",
        sensi: "Visione Vera 18m",
        difese: "Immunità: Psichico, Prono",
        abilita: "Raggio Mentale (Multiattacco x2, +7, 18m). Esplosione Sinaptica (Ricarica 5-6): entro 9m, TS Intelligenza (CD 15) o Stordito 1 turno.",
        danni: "Raggio Mentale: 3d6 + 4 Psichico | Esplosione: 6d6 Psichico (metà se riuscito).",
        bottino: "1x Occhio Psionico Intatto (200 MO), 1x Cervello Astrale Cristallizzato (150 MO)."
    },
    {
        nome: "43. Cavaliere della Piaga di Ishtar",
        descrizione: "Un tempo paladino della dea della guarigione, ora un guscio corrotto che propaga malattie e veleni incurabili.",
        gs: "GS 6 (2.300 PE)",
        soggiogamento: "4",
        pf: "100",
        ca: "18",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Veleno, Avvelenato, Malattie | Resistenze: Necrotico",
        abilita: "Spada della Contaminazione (Multiattacco x2, +7, 1,5m). Aura della Putrefazione: cure dimezzate entro 4,5m.",
        danni: "Spada della Contaminazione: 1d10 + 4 Tagliente + 1d8 Necrotico.",
        bottino: "Armatura a Piastre Usurata, 1x Simbolo Sacro Corrotto di Ishtar (80 MO), Spada Lunga d'Acciaio Solido."
    },
    {
        nome: "44. Piaga Policefala delle Lande",
        descrizione: "Grosso rettile mutato a 4 teste che si nutre dei residui bellici e rigenera le sue teste a velocità prodigiosa.",
        gs: "GS 8 (3.900 PE)",
        soggiogamento: "5",
        pf: "130",
        ca: "15",
        velocita: "9m, Nuoto 9m",
        sensi: "Standard",
        difese: "Nessuna",
        abilita: "Multiattacco (1 Morso per testa attiva, 4 all'inizio). Rigenerazione Teste: se tagliata, ne ricrescono 2 al turno successivo salvo Danni da Fuoco nel round.",
        danni: "Morso della Testa (+8, 3m): 1d6 + 5 Perforante ciascuno.",
        bottino: "4x Zanne di Piaga (30 MO ciascuna), 1x Cuore Rigenerativo (250 MO per speziali)."
    },
    {
        nome: "45. Manticora della Cenere",
        descrizione: "Bestia alata con volto umanoide, corpo di leone e coda ricoperta di aculei di pietra fusa.",
        gs: "GS 5 (1.800 PE)",
        soggiogamento: "4",
        pf: "80",
        ca: "14",
        velocita: "9m, Volo 15m",
        sensi: "Standard",
        difese: "Nessuna",
        abilita: "Multiattacco x2 (Morso). Aculeo Incandescente (+6, 30/60m).",
        danni: "Morso: 1d10 + 6 Perforante | Aculeo: 1d8 + 3 Perforante + 1d4 Fuoco.",
        bottino: "6x Aculei Incandescenti (10 MO ciascuno), Pelle di Manticora (60 MO)."
    },
    {
        nome: "46. Spettro Risonante del Vuoto (Fion)",
        descrizione: "Entità incorporea che vibra a frequenze stridenti, capace di frantumare vetri e corazze.",
        gs: "GS 6 (2.300 PE)",
        soggiogamento: "4",
        pf: "75",
        ca: "15",
        velocita: "0m, Volo 15m (Lievitazione)",
        sensi: "Standard",
        difese: "Immunità: Sonoro, Prono, Trattenuto, Paralizzato | Resistenze: Danni da armi non magiche",
        abilita: "Urlo Distruttivo (Ricarica 5-6): cono 9m, TS Costituzione (CD 14) o -1 permanente alla CA delle corazze non magiche. Tocco del Suono (+7, 1,5m).",
        danni: "Urlo Distruttivo: 6d6 Sonoro (metà se riuscito) | Tocco: 3d6 + 4 Sonoro.",
        bottino: "1x Diapason d'Argento Astrale (90 MO), 1x Essenza di Suono Cristallizzato (60 MO)."
    },
    {
        nome: "47. Elementale Maggiore della Tempesta (Vespera)",
        descrizione: "Un vortice colossale di nuvole nere, fulmini e venti a forza di uragano.",
        gs: "GS 8 (3.900 PE)",
        soggiogamento: "5",
        pf: "130",
        ca: "16",
        velocita: "0m, Volo 18m",
        sensi: "Standard",
        difese: "Immunità: Fulmine, Sonoro, Prono, Trattenuto",
        abilita: "Multiattacco: 2 Scosse Elettriche (+8, 3m). Uragano di Saette (Ricarica 5-6): fino a 3 bersagli entro 18m, TS Destrezza (CD 15).",
        danni: "Scossa: 2d8 + 5 Fulmine | Uragano: 5d8 Fulmine (metà se riuscito).",
        bottino: "1x Cuore della Tempesta (200 MO), 2x Cristalli Voltani Puri (80 MO ciascuno)."
    },
    {
        nome: "48. Cacciatore Infernale di Byron",
        descrizione: "Un demone guerriero in armatura d'ebano forgiato nel sangue dei campi di battaglia dal Dio della Guerra.",
        gs: "GS 7 (2.900 PE)",
        soggiogamento: "5",
        pf: "102",
        ca: "18",
        velocita: "9m",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Spaventato | Resistenze: Necrotico, Danni da armi non magiche",
        abilita: "Multiattacco: 2 Spadoni Fiammanti (+8, 1,5m). Presenza Intimidatoria: entro 3m, TS Saggezza (CD 14) o Spaventato 1 min.",
        danni: "Spadone Fiammante: 2d6 + 5 Tagliente + 1d8 Fuoco.",
        bottino: "Spadone dell'Infernale (120 MO), 1x Piastra di Sangue di Byron (90 MO)."
    },
    {
        nome: "49. Serpente Abissale delle Nebbie",
        descrizione: "Gigantesco rettile che si muove dentro le nebbie tossiche, stritolando e dissolvendo le prede.",
        gs: "GS 7 (2.900 PE)",
        soggiogamento: "5",
        pf: "115",
        ca: "15",
        velocita: "12m, Nuoto 12m",
        sensi: "Visione Cieca 18m",
        difese: "Immunità: Acido",
        abilita: "Mimetismo Nebbioso (Invisibile in nebbie/foschie/miasma). Stritolamento Mortale (+8, 3m, Trattenuto CD 15).",
        danni: "Stritolamento Mortale: 2d10 + 5 Contundente + 2d6 Acido.",
        bottino: "Pelle di Serpente delle Nebbie (110 MO), 1x Ghiandola Miasmatica Integrata (80 MO)."
    },
    {
        nome: "50. Trinità Elementale del Conflitto",
        descrizione: "Manifestazione primordiale a tre entità fuse insieme (Fuoco, Acido, Fulmine) condensatasi nel punto in cui Sheridan ed Equinox si scontrarono direttamente.",
        gs: "GS 8 (3.900 PE)",
        soggiogamento: "5",
        pf: "160",
        ca: "16",
        velocita: "9m, Volo 18m",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Acido, Fulmine",
        abilita: "Multiattacco: Colpo Ardente + Colpo Miasmatico + Scarica (+8, 1,5m). Soffio della Frattura (Ricarica 5-6): cono 12m, TS Destrezza (CD 15).",
        danni: "Ardente: 1d6+5 Perf + 1d8 Fuoco | Miasmatico: 1d6+5 Cont + 1d8 Acido | Scarica: 1d6+5 Perf + 1d8 Fulmine | Soffio: 7d6 scelto.",
        bottino: "3x Cuori Elementali Puri (100 MO ciascuno), 1x Nucleo Triplo del Conflitto (300 MO)."
    },
    {
        nome: "51. Gigante della Voragine Cosmica",
        descrizione: "Un colosso di massa stellare condensata e roccia lunare, emerso dalle spaccature più profonde del confine tra le due divinità.",
        gs: "GS 9 (5.000 PE)",
        soggiogamento: "5",
        pf: "170",
        ca: "18",
        velocita: "12m",
        sensi: "Standard",
        difese: "Immunità: Forza, Psichico, Prono | Resistenze: Danni da armi non magiche",
        abilita: "Aura Gravitazionale (3m, terreno difficile, -2 TS Destrezza). Multiattacco: 2 Pugni Gravitazionali (+10, 3m). Ammasso Singolare (Ricarica 5-6): attrae fino a 4 creature entro 18m, TS Forza (CD 16) o A Terra.",
        danni: "Pugno Gravitazionale: 3d10 + 6 Contundente + 1d10 Forza | Ammasso: 6d8 Forza.",
        bottino: "1x Cristallo di Gravità Pura (400 MO), 2x Frammenti di Roccia Astrale (150 MO ciascuno)."
    },
    {
        nome: "52. Arconte Supremo della Fucina",
        descrizione: "L'incarnazione vivente della forgia divina: un colosso d'acciaio sacro la cui armatura arde a temperature tali da fondere le armi prima del contatto.",
        gs: "GS 10 (5.900 PE)",
        soggiogamento: "5",
        pf: "200",
        ca: "20",
        velocita: "12m, Volo 12m",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Radioso, Veleno, Paralizzato, Stordito",
        abilita: "Fusione Istantanea (-1 danni armi non magiche in mischia). Maglio del Creatore (Multiattacco x2, +8, 3m). Onda di Mantice Sacro (Ricarica 5-6): cono 15m, TS Destrezza (CD 17).",
        danni: "Maglio: 2d12 + 7 Contundente + 2d8 Fuoco + 1d8 Radioso | Onda: 8d8 Fuoco/Radioso (metà se riuscito).",
        bottino: "1x Incudine tascabile di Sven (Artefatto per forgiare armi +2), 500 MO in piastre celesti."
    },
    {
        nome: "53. Spettro del Titano del Sangue",
        descrizione: "La fusione spettrale delle anime di migliaia di soldati morti nello stesso istante durante il primo grande scontro tra Sheridan ed Equinox.",
        gs: "GS 11 (7.200 PE)",
        soggiogamento: "5",
        pf: "180",
        ca: "17",
        velocita: "0m, Volo 18m (Lievitazione)",
        sensi: "Standard",
        difese: "Immunità: Necrotico, Veleno, Affascinato, Prono, Paralizzato | Resistenze: Danni fisici non magiche, Freddo, Psichico",
        abilita: "Lamento dei Centomila (Ricarica 5-6): 18m, TS Saggezza (CD 10) o Spaventato e Stordito 1 turno. Mano della Carneficina (Multiattacco x3, +10, 3m, cura metà danno).",
        danni: "Lamento: 8d6 Psichico/Necrotico | Mano: 3d6 + 6 Necrotico.",
        bottino: "1x Gemma delle Anime Infrante (600 MO), 1x Mantello della Carneficina Spettrale."
    },
    {
        nome: "54. Re della Tundra Eterna",
        descrizione: "Un gigantesco colosso di ghiaccio nero e ossidiana alto 15 metri, le cui sole orme congelano il terreno e l'aria circostante.",
        gs: "GS 12 (8.400 PE)",
        soggiogamento: "5",
        pf: "210",
        ca: "19",
        velocita: "12m",
        sensi: "Standard",
        difese: "Immunità: Freddo, Veleno, Pietrificato, Prono",
        abilita: "Freddo di Aisu (9m, no Reazioni). Pugno della Glaciazione (Multiattacco x2, +11, 4,5m). Tempesta del Gelo Perpetuo (Azione Leggendaria): raggio 30m, TS Costituzione (CD 10) o Congelato/Paralizzato 1 turno.",
        danni: "Aura: 2d4 Freddo | Pugno: 3d10 + 7 Contundente + 3d6 Freddo.",
        bottino: "1x Cuore del Gelo Assoluto (800 MO), 3x Zanne d'Ossidiana Glaciale (200 MO ciascuna)."
    },
    {
        nome: "55. Arconte del Sospiratore",
        descrizione: "Uno dei bracci destri del Dio della Morte. Si presenta come una figura incorporea vestita di rovine, armata di una falce astrale che miete le anime prima dei corpi.",
        gs: "GS 14 (11.500 PE)",
        soggiogamento: "Impossibile",
        pf: "245 (26d8 + 130)",
        ca: "17",
        velocita: "0m, Volo 18m",
        sensi: "Standard",
        difese: "Immunità: Necrotico, Veleno, Psichico, Spaventato, Inconscio, Prono, Paralizzato",
        abilita: "Sguardo della Fine (18m). Falce del Ricetto (Multiattacco x2, +8, 3m, ignora armature/scudi non magici). Sentenza di Equinox (Ricarica 5-6): fino a 3 bersagli entro 18m, TS Costituzione (CD 10) o no cure.",
        danni: "Falce: 3d10 + 7 Necrotico + 2d8 Forza | Sentenza: 6d10 Necrotico (metà se riuscito).",
        bottino: "1x Essenza Incorrotta del Confine (1.500 MO), 1x Frammento di Falce Astrale (Catalizzatore Divino)."
    },
    {
        nome: "56. Colosso di Luce Primordiale",
        descrizione: "Una maestosa ed echeggiante entità fatta di pura energia della creazione, mandata a purificare le Zone Inabitabili radendo al suolo ogni cosa.",
        gs: "GS 15 (13.000 PE)",
        soggiogamento: "Impossibile",
        pf: "270",
        ca: "17",
        velocita: "15m, Volo 24m",
        sensi: "Standard",
        difese: "Immunità: Radioso, Fuoco, Forza, Acciecato, Incantato, Prono",
        abilita: "Presenza Radiosa (18m, TS Costituzione CD 10 o Acciecato 1 min). Maglio del Giudizio Divino (Multiattacco x2, +13, 4,5m). Cataclisma della Creazione (Azione Leggendaria, 3/giorno): TS Destrezza (CD 20).",
        danni: "Maglio: 4d8 + 8 Forza + 3d8 Radioso | Cataclisma: 12d8 Radioso/Fuoco (metà se riuscito).",
        bottino: "1x Scintilla del Creatore (Artefatto in grado di riportare in vita un personaggio), 2.000 MO in materiali divini."
    },
    {
        nome: "57. L'Abominevole Madre delle Spaccature",
        descrizione: "L'entità suprema delle contaminazioni. Una montagna di carne, occhi, bocche e piastre di metallo fuso che genera continuamente nuovi mostri.",
        gs: "GS 16 (15.000 PE)",
        soggiogamento: "Impossibile",
        pf: "280",
        ca: "16",
        velocita: "6m, Scavare 9m",
        sensi: "Standard",
        difese: "Immunità: Acido, Veleno, Avvelenato, Stordito, Prono",
        abilita: "Generazione Continua (inizio turno: 1d4 Sanguisughe o 1 Mastino). Tentacoli di Carne Maledetta (Multiattacco x4, +12, 6m, Trattenuto e trascina 3m). Soffio della Corruzione Totale (Ricarica 5-6): TS Costituzione (CD 20).",
        danni: "Tentacoli: 2d6 + 4 Contundente + 2d4 Acido | Soffio: 10d10 Acido/Veleno (metà se riuscito).",
        bottino: "1x Nucleo Genetico della Spaccatura (Artefatto alchemico dal valore inestimabile), 3.000 MO in gemme e reagenti rari."
    },
    {
        nome: "58. Avatar del Conflitto Infranto (Boss Finale di Campagna - Forma I)",
        descrizione: "Un'aberrazione cosmica nata dalla collisione diretta tra la volontà di Sheridan e il dominio di Equinox. Questo essere incarna il caos puro del mondo post-bellico.",
        gs: "GS 18 (20.000 PE)",
        soggiogamento: "Impossibile",
        pf: "400",
        ca: "20",
        velocita: "18m, Volo 18m (Lievitazione)",
        sensi: "Standard",
        difese: "Immunità: Fuoco, Radioso, Necrotico, Veleno, Psichico | Resistenze: Danni da armi fisiche anche magiche",
        abilita: "Multiattacco Primordiale (Lama del Creatore o Tocco del Ricetto, +14, 3m). Lacerazione della Realtà (Ricarica 5-6): 18m, TS Costituzione (CD 18) o A Terra e Stordito. Azioni Leggendarie (3/turno): Teletrasporto Astrale (1), Impulso di Reiezione (2), Giudizio Sovrano (3).",
        danni: "Lama: 3d10+8 Forza + 2d8 Radioso | Tocco: 3d10+8 Necrotico + 2d8 Psichico | Lacerazione: 14d8 Forza/Necrotico | Impulso: 4d6 Contundente.",
        bottino: "Pietra dell'Equilibrio Cosmico (sigilla una Zona Inabitabile o plasma una nuova terra incontaminata) e l'Eredità Divina Suprema."
    },
    {
        nome: "59. Solis, l'Araldo della Creazione (Drago di Sheridan)",
        descrizione: "Un imponente drago ricoperto di scaglie d'oro puro e luce primordiale che risplende come un secondo sole.",
        gs: "GS 18",
        soggiogamento: "Impossibile",
        pf: "350",
        ca: "22",
        velocita: "Volo / A discrezione del Master",
        sensi: "Standard",
        difese: "Resistenze elementali dei bersagli rimosse per 1 min dal soffio",
        abilita: "Soffio della Creazione (Ricarica 5-6): cono 27m, TS Destrezza (CD 21) dimezza e rimuove resistenze elementali per 1 min. Presenza Solare: nemici entro 3m hanno Svantaggio ai tiri per colpire.",
        danni: "Soffio della Creazione: 16d8 Radiosi/Forza.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "60. Thanatos, il Velo del Ricetto (Drago di Equinox)",
        descrizione: "Un drago serpente il cui corpo è fatto di fumo nero e ossa astrali, completamente silenzioso mentre fende l'aria.",
        gs: "GS 18",
        soggiogamento: "Impossibile",
        pf: "330",
        ca: "21",
        velocita: "Volo / A discrezione del Master",
        sensi: "Standard",
        difese: "Silenzio del Confine: sopprime ogni suono entro 18m (no componenti verbali)",
        abilita: "Soffio del Trapasso (Ricarica 5-6): linea 36m, TS Costituzione (CD 21) dimezza; chi fallisce non può recuperare PF per 2 turni.",
        danni: "Soffio del Trapasso: 16d8 Necrotici.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "61. Pyroth, il Cacciatore del Sangue (Drago di Byron)",
        descrizione: "Dio della forza fisica, della strategia militare e del conflitto. Un drago con scaglie di ferro arrugginito e ruggine incandescente.",
        gs: "GS 13",
        soggiogamento: "5",
        pf: "300",
        ca: "19",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Aura di Carneficina: alleati entro 9m aggiungono +2 ai danni fisici in mischia",
        abilita: "Soffio Bellico (Ricarica 3): cono 18m, TS Destrezza (CD 18) dimezza e Spaventato se fallito.",
        danni: "Soffio Bellico: 12d8 Fuoco.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "62. Umbrax, il Velo della Notte (Drago di Selia)",
        descrizione: "Dea della luce lunare, dei segreti e della magia arcana. Un drago affusolato con piume e scaglie di oscurità.",
        gs: "GS 12",
        soggiogamento: "5",
        pf: "300",
        ca: "17",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Passo d'Ombra Divino: teletrasporto fino a 24m tra Penombra/Oscurità come Azione Bonus",
        abilita: "Soffio del Vuoto Psichico (Ricarica 3 turni): cono 18m, TS Saggezza (CD 17) dimezza; chi fallisce è Acciecato.",
        danni: "Soffio del Vuoto Psichico: 12d8 Necrotici/Psichici.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "63. Aeglas, il Rinato di Smeraldo (Drago di Ishtar)",
        descrizione: "Dea della fertilità, della guarigione e della vita. Una creatura con scaglie simili a corteccia antica e muschio dorato.",
        gs: "GS 12",
        soggiogamento: "5",
        pf: "300",
        ca: "18",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Benedizione Floreale: impedisce di scendere a 0 PF entro 9m (1 volta a scontro, fino al turno successivo)",
        abilita: "Soffio di Vita e Corruzione (Ricarica 3 turni): cono 18m; alleati curati e purificati da veleni/malattie, nemici TS Costituzione (CD 17) dimezza.",
        danni: "Alleati: +6d8 PF | Nemici: 8d8 Radiosi/Acidi.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "64. Leviathan, l'Abisso urlante (Drago di Echidna)",
        descrizione: "Madre dei mostri e delle profondità, legata ai luoghi selvaggi e ai mari oscuri. Un drago anfibio con scaglie chitino-corrosive.",
        gs: "GS 14",
        soggiogamento: "5",
        pf: "300",
        ca: "20",
        velocita: "Anfibio / A discrezione del Master",
        sensi: "Standard",
        difese: "Sangue Corrosivo: 1d4 Acido all'attaccante in mischia",
        abilita: "Soffio di Miasma Abissale (Ricarica 3 turni): cono 18m, TS Costituzione (CD 19) dimezza e riduce la CA dei bersagli di -1.",
        danni: "Soffio di Miasma Abissale: 12d8 Acido.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "65. Helios, la Corona Ardente (Drago di Solenis)",
        descrizione: "Dea del sole, del fuoco purificatore e della passione. Un drago dalle piume incandescenti che irradia un calore purificante.",
        gs: "GS 14",
        soggiogamento: "5",
        pf: "300",
        ca: "19",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Giorno Perpetuo: disperde automaticamente l'oscurità magica entro 30m",
        abilita: "Soffio Solare Purificante (Ricarica 3 turni): cono 18m, TS Destrezza (CD 18) dimezza; dissipa invisibilità e illusioni nell'area.",
        danni: "Soffio Solare Purificante: 12d8 Fuoco/Radiosi.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "66. Fulgur, l'Uragano Stellare (Drago di Vespera)",
        descrizione: "Dea delle tempeste, dei venti impetuosi e dei fulmini. Un drago alato le cui ali sono fatte di puro arco elettrico.",
        gs: "GS 13",
        soggiogamento: "5",
        pf: "300",
        ca: "18",
        velocita: "Volo / A discrezione del Master",
        sensi: "Standard",
        difese: "Velocità della Saetta: niente attacchi d'opportunità volando via",
        abilita: "Soffio Voltano (Ricarica 3 turni): linea 27m, TS Destrezza (CD 18) dimezza (Svantaggio per armature metalliche).",
        danni: "Soffio Voltano: 12d8 Fulmine.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "67. Boreas, il Soffio della Tundra (Drago di Aisu)",
        descrizione: "Custode del ghiaccio, delle nevi perenni e della conservazione. Un drago serpente snello ricoperto di stalattiti di ghiaccio assoluto.",
        gs: "GS 13",
        soggiogamento: "5",
        pf: "200",
        ca: "19",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Dominio della Brina: terreno difficile entro 18m, azzera gli scatti",
        abilita: "Soffio del Gelo Perpetuo (Ricarica 3 turni): cono 18m, TS Costituzione (CD 18) dimezza; chi fallisce è Congelato/Paralizzato per 2 turni.",
        danni: "Soffio del Gelo Perpetuo: 8d8 Freddo.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "68. Harmonia, la Risonanza Celeste (Drago di Fion)",
        descrizione: "Il bardo celeste, dio dell'arte, della musica e della poesia. Un drago slanciato con scaglie cristalline vibranti.",
        gs: "GS 12",
        soggiogamento: "5",
        pf: "200",
        ca: "17",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Armonia Divina: alleati entro 12m hanno Vantaggio ai TS contro incantesimi/effetti mentali",
        abilita: "Soffio della Risonanza (Ricarica 3 turni): cono 18m, TS Costituzione (CD 17) dimezza; chi fallisce è Stordito.",
        danni: "Soffio della Risonanza: 8d8 Sonori.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "69. Viatrix, la Guida dei Sentieri (Drago di Itoria)",
        descrizione: "Signora dei sentieri, dei mercanti e delle carovane sicure. Un drago agile dalle scaglie color sabbia e oro, con ali simili a mappe stellari.",
        gs: "GS 12",
        soggiogamento: "5",
        pf: "200",
        ca: "18",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Passo del Viandante: alleati entro 9m ignorano Terreno Difficile e non possono essere sorpresi",
        abilita: "Soffio di Polvere Guida (Ricarica 3 turni): cono 18m, TS Destrezza (CD 17) dimezza; rimuove penalità di movimento/orientamento agli alleati.",
        danni: "Soffio di Polvere Guida: 8d8 Forza.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "70. Sylvan, il Custode dei Boschi (Drago di Linden)",
        descrizione: "Spirito dei boschi antichi e della natura incontaminata. Un drago massiccio con scaglie di legno vivente e palchi di corna arboree.",
        gs: "GS 13",
        soggiogamento: "5",
        pf: "200",
        ca: "19",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Radice Vitale: rigenera 10 PF all'inizio del turno su terreno naturale o fangoso",
        abilita: "Soffio della Foresta Selvaggia (Ricarica 3 turni): cono 18m, TS Destrezza (CD 18) dimezza; rovi e Terreno Difficile.",
        danni: "Soffio della Foresta Selvaggia: 8d8 Perforanti/Taglienti.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "71. Vulkan, il Cuore d'Incudine (Drago di Sven)",
        descrizione: "Il fabbro delle stelle, dio dell'artigianato e della metallurgia. Un drago massiccio con corpo di bronzo e rugiada magmatica.",
        gs: "GS 14",
        soggiogamento: "5",
        pf: "200",
        ca: "21",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Incudine Vivente: riduce danni fisici e di fuoco subiti di 5 punti fissi",
        abilita: "Soffio di Metallo Fuso (Ricarica 3 turni): cono 15m, TS Destrezza (CD 19) dimezza; lascia magma fuso nell'area.",
        danni: "Soffio di Metallo Fuso: 8d8 Contundenti.",
        bottino: "A discrezione del Master."
    },
    {
        nome: "72. Hestia, la Fiamma del Focolare (Drago di Vestal)",
        descrizione: "Custode del focolare e della famiglia, protettrice della casa e dell'ospitalità. Un drago maestoso dalle scaglie rosee e dorate.",
        gs: "GS 12",
        soggiogamento: "5",
        pf: "200",
        ca: "20 (Scudo Sacro)",
        velocita: "Standard",
        sensi: "Standard",
        difese: "Egida della Casa: reazione per intercettare un attacco a un alleato entro 6m prendendone il danno",
        abilita: "Soffio del Bastione Caldo (Ricarica 3 turni): cono 18m; conferisce +2 CA per 1 min agli alleati nell'area.",
        danni: "Soffio del Bastione Caldo: 8d8 PF Temporanei agli alleati.",
        bottino: "A discrezione del Master."
    }
];

function escapeHTML(testo) {
    return String(testo ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderizzaCreatura(creatura) {
    return `
        <div class="bestiario-item" style="background: #252525; border: 1px solid #444; border-radius: 8px; padding: 14px; margin-bottom: 12px; box-sizing: border-box;">
            <h3 style="color: #ffcc00; margin: 0 0 6px 0; font-size: 17px;">${escapeHTML(creatura.nome)}</h3>
            <p style="color: #ccc; font-size: 13px; margin: 0 0 8px 0; line-height: 1.45;"><b>Chi è e cosa fa:</b> ${escapeHTML(creatura.descrizione)}</p>
            <p style="margin: 4px 0; font-size: 13px; color: #eee;"><b>GS:</b> ${escapeHTML(creatura.gs)} | <b>Soggiogamento:</b> ${escapeHTML(creatura.soggiogamento)} | <b>Vita (HP):</b> ${escapeHTML(creatura.pf)} | <b>Classe Armatura (CA):</b> ${escapeHTML(creatura.ca)}</p>
            <p style="margin: 4px 0; font-size: 13px; color: #eee;"><b>Velocità:</b> ${escapeHTML(creatura.velocita)} | <b>Sensi:</b> ${escapeHTML(creatura.sensi)}</p>
            <p style="margin: 4px 0; font-size: 13px; color: #eee;"><b>Difese:</b> ${escapeHTML(creatura.difese)}</p>
            <p style="margin: 4px 0; font-size: 13px; color: #eee;"><b>Abilità / Tratti:</b> ${escapeHTML(creatura.abilita)}</p>
            <p style="margin: 4px 0; font-size: 13px; color: #eee;"><b>Dadi di Danno:</b> ${escapeHTML(creatura.danni)}</p>
            <p style="margin: 6px 0 0 0; font-size: 13px; color: #ffd966;"><b>Bottino:</b> ${escapeHTML(creatura.bottino)}</p>
        </div>
    `;
}

export function apriSchermataBestiario() {
    let modalBestiario = document.getElementById('modal-bestiario');

    if (!modalBestiario) {
        modalBestiario = document.createElement('div');
        modalBestiario.id = 'modal-bestiario';
        modalBestiario.style.cssText = `
            position: fixed; top: 6%; left: 8%; width: 84%; height: 88%;
            background: #1e1e1e; color: #fff; padding: 20px; border-radius: 10px;
            border: 1px solid #555; box-shadow: 0 0 28px rgba(0,0,0,0.85);
            z-index: 1200; display: flex; flex-direction: column;
            font-family: sans-serif; box-sizing: border-box;
        `;

        modalBestiario.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 12px; margin-bottom: 14px; gap: 12px;">
                <div>
                    <h2 style="margin: 0; color: #ffcc00;">Bestiario delle Creature</h2>
                    <div id="conteggio-bestiario" style="font-size: 12px; color: #aaa; margin-top: 3px;">${CREATURE_BESTIARIO.length} creature disponibili</div>
                </div>
                <button id="chiudi-bestiario" type="button" style="background: #d9534f; color: #fff; border: none; padding: 6px 14px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>

            <!-- Barra di ricerca -->
            <div style="margin-bottom: 12px;">
                <input type="text" id="input-ricerca-bestiario" placeholder="Cerca una bestia (es. Ratto, Goblin, Solis...)" style="width: 100%; padding: 10px 12px; font-size: 15px; border-radius: 6px; border: 1px solid #555; background: #181818; color: #fff; box-sizing: border-box; outline: none;">
            </div>

            <!-- Contenitore delle voci del bestiario -->
            <div id="contenitore-testo-bestiario" style="flex: 1; overflow-y: auto; padding-right: 4px; min-height: 0;">
                ${CREATURE_BESTIARIO.map(renderizzaCreatura).join("")}
                <div id="nessun-risultato-bestiario" style="display: none; text-align: center; color: #aaa; padding: 28px 12px; background: #252525; border: 1px solid #444; border-radius: 8px;">
                    Nessuna creatura corrisponde alla ricerca.
                </div>
            </div>
        `;

        document.body.appendChild(modalBestiario);

        // Evento per chiudere la schermata
        document.getElementById('chiudi-bestiario').addEventListener('click', () => {
            modalBestiario.style.display = 'none';
        });

        // Evento per la ricerca in tempo reale
        const inputRicerca = document.getElementById('input-ricerca-bestiario');
        const conteggioEl = document.getElementById('conteggio-bestiario');
        const nessunRisultatoEl = document.getElementById('nessun-risultato-bestiario');

        inputRicerca.addEventListener('focus', () => {
            inputRicerca.style.borderColor = '#ffcc00';
        });
        inputRicerca.addEventListener('blur', () => {
            inputRicerca.style.borderColor = '#555';
        });
        inputRicerca.addEventListener('input', (e) => {
            const testoCercato = e.target.value.trim().toLowerCase();
            const elementiVoce = modalBestiario.querySelectorAll('.bestiario-item');
            let visibili = 0;

            elementiVoce.forEach(item => {
                const testoVoce = item.textContent.toLowerCase();
                const match = !testoCercato || testoVoce.includes(testoCercato);
                item.style.display = match ? 'block' : 'none';
                if (match) visibili++;
            });

            if (conteggioEl) {
                conteggioEl.textContent = testoCercato
                    ? `${visibili} su ${CREATURE_BESTIARIO.length} creature trovate`
                    : `${CREATURE_BESTIARIO.length} creature disponibili`;
            }
            if (nessunRisultatoEl) {
                nessunRisultatoEl.style.display = visibili === 0 ? 'block' : 'none';
            }
        });
    } else {
        modalBestiario.style.display = 'flex';
    }
}
