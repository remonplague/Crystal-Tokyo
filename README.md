# Crystal Tokyo

Skin e script del forum **Crystal Tokyo** (tentativiwot.forumfree.it), un GDR play by forum ispirato a Sailor Moon:
**Crystal Tokyo, anno 3027**, un anno dopo l'**Incrinatura**. Solo personaggi originali con prestavolti reali:
Senshi delle Stelle Minori, Cristallini, Lunariani, Mau, esuli stellari e Incrinati. Le figure della saga
(la Regina, il Re, le prime Guardiane) restano dietro il guscio del Palazzo e non sono giocabili.

Il motore (barra in alto, pannelli, piu' personaggi per account con "Chi scrive?", Tocca a te, calendario delle
giocate, registro dei personaggi, profilo, la tagboard come chat) deriva da quello di Shadowhunters Rebirth,
Spyiconic, Incantatio, Excelsior e Oltre la Foschia; identita' grafica, homepage, scheda, sistema e funzioni sono nuovi.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `ct-boot.js` | Avvio: dati salvati, tema Mezzanotte/Perla, ingresso riservato (il Palazzo chiuso nel suo guscio) | Riquadro "in cima", per primo |
| `ct.css` | Tutta la grafica del forum (Mezzanotte e Perla), homepage compresa | Riquadro "in cima" |
| `ct.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | - |
| `backup-tentativiwot-*` | La vecchia skin del forum, prima di Crystal Tokyo | - |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub non arrivano e nelle
pagine di errore, dove ForumFree non carica i riquadri HTML.

## L'identita'

- Retrofuturo **Y2K** e fotografico: vetro, madreperla, cromo e riflessi iridescenti su una Tokyo di notte vera.
- **Mezzanotte** (notte, predefinita): nero d'inchiostro con un velo viola, perla rosa e iridescenze.
  **Perla** (giorno): bianco madreperla. La luna nella barra cambia tema: la luce si allarga a cerchio.
- Sotto la barra corre un **filo iridescente** che si accende dove passa il cursore.
- Il **Compact** (il portacipria nella barra, o Alt+C) si apre come un vero compact: a sinistra lo specchio
  incrinato mostra la destinazione, a destra la base ha le cinque zone come cialde di cipria.
- Il **Comunicatore** (l'icona nella barra, il Messenger o Alt+I) e' la tagboard come una chat.
- Le sezioni sono **carte di vetro** sopra la foto, con l'**Astro** della sezione in una gemma.
- La scheda e' una **Carta Stellare**: il ritratto in una carta olografica che si inclina sotto il cursore.
- Caratteri: Syne (titoli), Instrument Sans (testo), Instrument Serif (citazioni), Space Mono (etichette).
- Foto da Unsplash; Astri, simboli e mappa sono disegnati in codice.

## La homepage

Tokyo di notte, la **Luna con la cicatrice** ("Guarda la Luna" la avvicina), il **raggio del Palazzo** che trema,
un prisma di luce che segue il cursore e le **Schegge** che cadono. Il **terminale della Reggenza**: ora di Tokyo,
alba e tramonto, fase lunare, cielo (Open-Meteo, senza chiavi), lo stato della Cupola, la **luce del Cristallo**
e i **Riflessi**. Poi **l'Incrinatura** (cinque fasi), il Notiziario, le ultime attivita' con la frequenza,
le stelle accese, la Reggenza (lo staff), le ultime stelle, **le origini** (quanti personaggi per origine)
e la **Rosa di Cristallo**: la citta' a cerchi intorno al Palazzo, i quartieri che si sollevano, la voce di
ogni luogo con le giocate aperte. I luoghi sono nel blocco `DIST` di `ct.js`.

Nel riquadro homepage: `data-ct-year="3027"` (l'anno di gioco), `data-ct-light="3"` (luce del Cristallo da 1 a 5),
`data-ct-mirror="3"` (Riflessi da 1 a 5), `data-ct-phase="3"` (fase dell'Incrinatura da 1 a 5);
lo stato della Cupola e' il testo in `<b class="ct-dome">`.

## Il sistema: Stelle nel Buio

Regolamento casalingo basato su **Blades in the Dark** (Forged in the Dark).

- **Tre attributi, dodici azioni** da 0 a 4: *Grazia* (Combattere, Mirare, Danzare, Spezzare), *Intuito*
  (Programmare, Studiare, Osservare, Risuonare), *Cuore* (Ispirare, Incantare, Legare, Mascherare).
- **Crepe** da 0 a 9 (lo stress: crepe nel Seme Stellare), il **Retaggio** della propria origine da 0 a 4
  (Eco, Tempo, Nostalgia, Giuramento, Deriva, Specchio) e fino a quattro **Fratture**.
- **Origini**: Senshi, Cristallino, Lunariano, Mau, Esule stellare, Incrinato (`CT_ORIGINI` in `ct.js`).
- **Vocazioni**: Paladino, Oracolo, Tecnomante, Idol, Custode, Fantasma, Mentore, Cacciatore (blocco `VILL`).
- **Talenti**: sei per vocazione (`CT_TALENTI`). Nella scheda basta il nome.
- **Astri**: diciotto corpi celesti minori con il loro simbolo disegnato in codice (`CT_ASTRI`).

## Le schede

Una scheda e' il primo messaggio di una discussione in Schede approvate (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Ritratto, Volto, Nome stellare, Origine, Vocazione, Astro, Colpi, Famiglia,
Ruolo, Rango, Eta', Dimora, Costellazione, Mentore, Sfogo, le dodici azioni, Crepe, Retaggio, Fratture, Talenti,
Talismano, Citazione, Moodboard, Interpretato da. Parti del racconto (in grassetto): Aspetto, Carattere, Storia,
Trasformazione, Segreti, Legami, Moodboard.

Ogni account puo' avere fino a **6 personaggi** (`pgLimit` in `WG_CONFIG`).

## Il Codice d'Argento

Le discussioni della sezione Il Codice d'Argento si scrivono in BBCode semplice e la skin le impagina
(copertina, libri, indice che segue la lettura con la barra di avanzamento, libro precedente e successivo):

- una riga tutta in **grassetto** = un capitolo dell'indice; una riga breve tutta in *corsivo* = un sottotitolo;
- il corsivo prima del primo capitolo = l'introduzione;
- righe che iniziano con `- ` = elenco; con `- Nome: testo` diventano voci;
- `Nota:`, `Attenzione:`, `Importante:`, `Esempio:`, `Consiglio:`, `In breve:` a inizio riga = riquadri;
- `[tabella: dadi]`, `[tabella: azioni]`, `[tabella: vocazioni]`, `[tabella: talenti]`, `[tabella: astri]`,
  `[tabella: retaggi]` = tabelle automatiche;
- un blocco `[code]` diventa un modello con il tasto Copia.

L'ordine dei libri e' nel blocco `MANUAL` di `ct.js`.

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (quattro volte).

## Sezioni nascoste

Per ora tutte le sezioni sono **invisibili e chiuse** a ospiti e utenti normali (Gestione sezioni: "Sezione
invisibile" e "Divieto d'accesso", nessun gruppo ammesso): il forum lo vede solo l'amministrazione.

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Niente loghi, personaggi, simboli o illustrazioni ufficiali di Sailor Moon (Naoko Takeuchi): Astri, simboli e
  mappa sono disegni originali; nessun personaggio canonico e' giocabile.
- Nessun testo dell'opera copiato: tutto e' scritto con parole nostre.
- Stelle nel Buio: basato su Blades in the Dark (One Seven Design, John Harper), licenza Creative Commons
  Attribuzione 3.0 (http://creativecommons.org/licenses/by/3.0/). Testi scritti con parole nostre.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
