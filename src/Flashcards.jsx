import { useState, useEffect, useCallback } from "react";

const CARDS = [
  // CONTESTO STORICO
  { id: 1, cat: "Contesto Storico", front: "Cosa accomuna Schopenhauer e Kierkegaard?", back: "Entrambi riflettono sulla condizione umana (dolore/noia per S., angoscia/disperazione per K.), rifiutano l'idealismo hegeliano come \"filosofia astratta, falsa, sterile\", analizzano le vie di liberazione dalla sofferenza e anticipano tematiche del '900 (singolo, esistenza, irrazionale)." },
  { id: 2, cat: "Contesto Storico", front: "Come descrive Schopenhauer la filosofia di Hegel?", back: "Un \"goffo e disgustoso ciarlatano che ha rovinato i cervelli di una generazione di giovani\". La chiama \"filosofia delle università\": il filosofo accademico è un impiegato al servizio del governo, non della verità. Lo definisce anche \"sicario della verità\"." },
  { id: 3, cat: "Contesto Storico", front: "Quale contesto storico spiega il pessimismo di S. e K.?", back: "Il primo '800 è un'epoca contraddittoria: la Rivoluzione Industriale porta ottimismo MA produce meccanizzazione, massificazione e spersonalizzazione. Da questo disagio nasce la necessità di recuperare il singolo individuo e la dimensione esistenziale." },
  // SCHOPENHAUER – VITA E OPERE
  { id: 4, cat: "Schopenhauer – Vita", front: "Quali sono le opere principali di Schopenhauer?", back: "• «Il mondo come volontà e rappresentazione» (1818) — opera principale\n• «Sulla volontà nella natura» (1836)\n• «I due problemi fondamentali dell'etica» (1841)\n• «Parerga e Paralipomena» (1851) — saggi divulgativi che ne diffusero la fama" },
  { id: 5, cat: "Schopenhauer – Vita", front: "Quali sono i riferimenti culturali di Schopenhauer?", back: "• Platone → evasione dal mondo sensibile verso le Idee\n• Kant → distinzione fenomeno/noumeno\n• Romanticismo → irrazionalismo, arte, tema dell'infinito\n• Sapienza orientale (Upanishad, buddismo) → effimero dell'esistenza, via di liberazione\nNota: la critica dibatte se l'orientalismo lo abbia influenzato o se ci sia solo sintonia." },
  // SCHOPENHAUER – GNOSEOLOGIA
  { id: 6, cat: "Schopenhauer – Gnoseologia", front: "Cosa significa «il mondo è una mia rappresentazione»?", back: "Non possiamo sapere come le cose sono in sé stesse, ma solo come si presentano nella nostra esperienza. Il mondo esiste solo nel rapporto tra soggetto e oggetto: i due sono correlati e inseparabili, nessuno può prevalere sull'altro. Critica sia il realismo (oggetto > soggetto) sia l'idealismo (soggetto > oggetto)." },
  { id: 7, cat: "Schopenhauer – Gnoseologia", front: "Cos'è il «velo di Maya»?", back: "Il mondo fenomenico è parvenza, illusione, sogno. Come nella sapienza indiana, il «velo di Maya» è l'illusione creata dal mondo fenomenico che copre e nasconde la vera realtà (il noumeno). Diverso da Kant: per S. il fenomeno è ingannevole, non l'unica conoscenza certa e oggettiva." },
  { id: 8, cat: "Schopenhauer – Gnoseologia", front: "Cos'è il «principio di ragion sufficiente» e le sue 4 forme?", back: "È il principio con cui organizziamo il mondo fenomenico collegando gli eventi tramite causa-effetto. Si manifesta come:\n1. Necessità fisica → principio del divenire (rapporti causali tra oggetti)\n2. Necessità logica → principio del conoscere (premesse → conseguenze)\n3. Necessità matematica → principio dell'essere (spazio e tempo)\n4. Necessità morale → principio dell'agire (azioni ↔ motivi)" },
  // SCHOPENHAUER – LA VOLONTÀ
  { id: 9, cat: "Schopenhauer – Volontà", front: "Come si accede al noumeno secondo Schopenhauer?", back: "Tramite l'esperienza corporea e l'autocoscienza. Il corpo non è solo fenomeno tra i fenomeni: visto dall'interno tramite autocoscienza, è un insieme di bisogni, esigenze e tensioni = volontà. L'atto di volontà e il movimento corporeo sono simultanei (non causali). Il corpo è la «porta» che conduce al noumeno." },
  { id: 10, cat: "Schopenhauer – Volontà", front: "Quali sono le 5 caratteristiche della volontà di vivere?", back: "1. Inconscia → impulso, energia, non volontà cosciente\n2. Unica → si sottrae allo spazio e al tempo (principio di individuazione)\n3. Eterna → al di fuori del tempo, senza inizio né fine\n4. Incausata e senza scopo → energia libera e cieca\n5. Irrazionale → si sottrae alla ragione (opposta all'Assoluto di Hegel)" },
  { id: 11, cat: "Schopenhauer – Volontà", front: "Come si oggettiva la volontà nel mondo fenomenico?", back: "In 2 fasi:\n1) La volontà si oggettiva nelle Idee (archetipi platonici, ma espressioni di un'unica essenza)\n2) Le Idee si moltiplicano nei singoli individui tramite spazio e tempo.\nGerarchia: natura inorganica (basso) → vegetale → animale → umano (alto). La volontà si manifesta in tutta la natura, dalla gravità all'istinto umano." },
  // SCHOPENHAUER – PESSIMISMO
  { id: 12, cat: "Schopenhauer – Pessimismo", front: "Perché la vita è essenzialmente dolore per Schopenhauer?", back: "Volere = desiderare ciò che non si ha = stato di tensione/mancanza = dolore. La soddisfazione è fugace: per ogni desiderio appagato ne rimangono 10 insoddisfatti. Il piacere è «solo l'elemosina al mendicante» — intervallo breve tra un dolore e l'altro. «Dei 7 giorni della settimana 6 sono dolore e bisogno e il settimo è noia»." },
  { id: 13, cat: "Schopenhauer – Pessimismo", front: "Cos'è la metafora del pendolo?", back: "La vita oscilla tra:\n• Dolore → quando si desidera (mancanza)\n• Noia → quando viene meno il desiderio (assenza di uno scopo)\nPassando per l'intervallo fugace e illusorio della gioia. «Nessuno si è mai veramente felice nel presente a meno che non fosse ubriaco»." },
  { id: 14, cat: "Schopenhauer – Pessimismo", front: "Perché Schopenhauer condanna il suicidio?", back: "1) Il suicida vuole la vita ma è malcontento delle condizioni → è un atto di forte affermazione, non di negazione della volontà di vivere.\n2) Sopprime solo una manifestazione della volontà: pur morendo in un individuo, la volontà rinasce in mille altri (come il sole che tramonta da un lato e risorge dall'altro)." },
  // SCHOPENHAUER – LIBERAZIONE
  { id: 15, cat: "Schopenhauer – Liberazione", front: "Quali sono le 3 vie di liberazione dal dolore?", back: "1. Arte → quietivo temporaneo: contemplazione disinteressata, fuori da spazio/tempo/causalità. La musica è «metafisica in suoni».\n2. Morale/Etica → compassione: giustizia (non fare il male) + carità/agape (fare il bene). Supera il principio di individuazione.\n3. Ascesi → noluntas: negazione radicale della volontà, castità, distacco → raggiungimento del nirvana." },
  { id: 16, cat: "Schopenhauer – Liberazione", front: "Cos'è il nirvana per Schopenhauer?", back: "Non è morte né nulla assoluto, ma un concetto relativo: negazione del mondo fenomenico, delle sue forme (spazio/tempo), estinzione della volontà di vivere e di tutto il dolore che porta con sé. Per i saggi/geni che lo raggiungono è un «oceano di serenità» — pace e incrollabile letizia. La voluntas diventa noluntas." },
  { id: 17, cat: "Schopenhauer – Liberazione", front: "Qual è la differenza tra agape ed eros secondo Schopenhauer?", back: "Agape = amore disinteressato, autentico, compassione universale. Supera il principio di individuazione: percepisce la sofferenza altrui come propria. Esempi: Leonida alle Termopili, Socrate, Giordano Bruno.\n\nEros = sentimento egoistico dell'innamoramento/impulso sessuale, con unico scopo l'accoppiamento → manifestazione della volontà di vivere." },
  // KIERKEGAARD – PENSIERO
  { id: 18, cat: "Kierkegaard – Pensiero", front: "Perché Kierkegaard è il «discepolo dell'angoscia»?", back: "L'uomo di fronte alle innumerevoli possibilità della vita sviluppa angoscia del finito → cede alla disperazione. K. incarna questa figura: le possibilità annientatrici lo paralizzano («scheggia della carne») → equilibrio instabile al punto zero = incapacità di scegliere in modo definitivo tra le alternative esistenziali." },
  { id: 19, cat: "Kierkegaard – Pensiero", front: "Cosa significa «la soggettività è la verità»?", back: "Non significa che la verità non esiste, ma che si può cogliere solo tramite una via soggettiva. Non conta il «che cosa» (approccio oggettivo) ma il «come» = il rapporto tra il soggetto e la verità. L'esistenza si comprende solo nell'unicità e irripetibilità dell'esperienza individuale. Contrapposizione alla «riflessione oggettiva» di Hegel." },
  { id: 20, cat: "Kierkegaard – Pensiero", front: "Perché Kierkegaard usa pseudonimi/eteronimi?", back: "1) Per presentare diverse scelte di vita nella «comunicazione d'esistenza»: non trasmette dottrina compiuta, ma agisce trasformando l'individuo.\n2) La verità è soggettiva → anche la trasmissione deve avvenire tramite soggetti con personalità definita. Ogni pseudonimo è una maschera/alter-ego: K. non si identifica con nessuno di essi." },
  // KIERKEGAARD – CRITICA A HEGEL
  { id: 21, cat: "Kierkegaard – Critica a Hegel", front: "Quali sono i 4 punti della critica di Kierkegaard a Hegel?", back: "1. Hegel trasforma il genere umano in genere animale (il genere > singolo) → per K. il singolo è superiore al genere.\n2. La dialettica «et...et» (sintesi) va sostituita con «aut...aut» (scelta esclusiva).\n3. La necessità della storia nega la libertà: l'esistenza è il regno della possibilità e della scelta.\n4. La ragione oggettiva non può comprendere la fede, che è paradosso." },
  { id: 22, cat: "Kierkegaard – Critica a Hegel", front: "Dialettica hegeliana vs dialettica kierkegaardiana?", back: "Hegel: et...et → tesi + antitesi si conservano nella sintesi. Si sviluppa su piano logico-astratto-razionale.\n\nKierkegaard: aut...aut → alternativa inesauribile tra opzioni che si escludono reciprocamente. Si sviluppa nella concretezza della vita: le scelte individuali non portano a sintesi. Es: o si sposa o no = non si può mantenere entrambe le opzioni." },
  // KIERKEGAARD – STADI
  { id: 23, cat: "Kierkegaard – Stadi", front: "Quali sono i 3 stadi dell'esistenza?", back: "1. Estetico → vita di godimento e piacere, senza vincoli (Don Giovanni / Johannes il seduttore). Esito: noia e disperazione.\n2. Etico → vita di dovere, responsabilità e scelta consapevole (giudice Wilhelm). Esito: senso di colpa e inadeguatezza.\n3. Religioso → abbandono fiducioso a Dio, «salto della fede» (Abramo). Caratterizzato da paradosso e solitudine." },
  { id: 24, cat: "Kierkegaard – Stadi", front: "Cosa caratterizza lo stadio estetico?", back: "Persegue ogni possibilità di godimento. L'esteta:\n• Rifiuta legami (matrimonio, lavoro)\n• Vive nell'attimo, senza responsabilità\n• È amorale (non immorale): al di fuori della categoria etica\n• Si lascia vivere dagli eventi esterni\nEsito: perdita di identità → noia → disperazione. Chi si dedica solo al piacere disperde la propria personalità." },
  { id: 25, cat: "Kierkegaard – Stadi", front: "Don Giovanni vs Johannes il seduttore: differenze?", back: "Don Giovanni = seduttore sensuale\n• Istinto, irriflessività, immediatezza\n• Desidera la donna in universale (non singole persone)\n• Non premeditazione, inganna senza pensare\n• Vive nell'attimo puro\n\nJohannes = seduttore intellettuale\n• Raffinato gioco psichico, lunga attesa\n• Interesse nel pensiero del possesso, non nel possesso reale\n• Usa cultura, parole, sensibilità come armi di seduzione" },
  { id: 26, cat: "Kierkegaard – Stadi", front: "Cosa caratterizza lo stadio etico? Chi lo incarna?", back: "Figura: giudice Wilhelm — marito fedele, integrato nella vita sociale, lavoro come impegno verso la comunità.\nCaratteri: scelta consapevole, responsabilità, fedeltà alle promesse. Vera libertà = auto-determinazione (non assenza di vincoli). Difende il matrimonio: al sentimento romantico aggiunge impegno etico e nobilitazione divina.\nRischio: conformismo e omologazione → senso di colpa per propria inadeguatezza." },
  { id: 27, cat: "Kierkegaard – Stadi", front: "Cosa caratterizza lo stadio religioso? Chi lo incarna?", back: "Figura: Abramo (pronto a sacrificare Isacco per obbedire a Dio).\nCaratteri:\n• Sospensione teleologica dell'etica (l'etica sospesa per fine superiore)\n• Paradossale e assurdo (oltre la ragione)\n• Solitario e incomunicabile\n• «Cavaliere della fede»: rapporto personale ed esclusivo con Dio\nLa scelta è priva di garanzie razionali: si affronta l'angoscia della possibilità." },
  // KIERKEGAARD – ANGOSCIA E DISPERAZIONE
  { id: 28, cat: "Kierkegaard – Angoscia", front: "Differenza tra angoscia, paura e disperazione in Kierkegaard?", back: "Paura/timore → rivolta a un oggetto determinato.\n\nAngoscia → indirizzata a nulla di preciso: puro sentimento della possibilità (possibilità del bene E del male). «La realtà della libertà»: esiste solo se c'è vera scelta, cioè possibilità di peccare. Es: Adamo dopo il divieto.\n\nDisperazione → condizione nel rapporto dell'uomo con SE STESSO (vs angoscia = rapporto con il mondo)." },
  { id: 29, cat: "Kierkegaard – Angoscia", front: "Cos'è la «malattia mortale»?", back: "La disperazione = non riuscire ad accettarsi per quello che si è. «Mortale» non perché porta alla morte fisica, ma perché consiste nel vivere la morte dell'io.\nDue forme:\n1) Rifiutare il proprio essere aspirando a uno migliore\n2) Accettarsi come autosufficiente e completo (errore dell'uomo etico)\nUnico antidoto: la fede in Cristo, che permette di accettarsi come dipendenti da Dio." },
  { id: 30, cat: "Kierkegaard – Angoscia", front: "Cos'è il «salto della fede»?", back: "Passaggio dallo stadio etico al religioso: uscire dai confini rassicuranti della morale.\n• Paradossale → richiede fiducia senza garanzie razionali\n• Scandaloso → contraddice le norme etiche (come il comando a Abramo)\n• Solitario → la scelta non è condivisibile, l'individuo è solo davanti a Dio\n• Fede come «aiuto che non aiuta» → non sostituisce la scelta, sconvolge la ragione\nCristo = massima manifestazione del paradosso: l'eterno che diventa temporale." },
];

const CATS = ["Tutte", ...Array.from(new Set(CARDS.map(c => c.cat)))];
const CAT_COLORS = {
  "Contesto Storico": "#c8b560",
  "Schopenhauer – Vita": "#c47a3a",
  "Schopenhauer – Gnoseologia": "#7a9c6e",
  "Schopenhauer – Volontà": "#6e8fa8",
  "Schopenhauer – Pessimismo": "#a06060",
  "Schopenhauer – Liberazione": "#8a6ea8",
  "Kierkegaard – Pensiero": "#5a9090",
  "Kierkegaard – Critica a Hegel": "#a07050",
  "Kierkegaard – Stadi": "#4a8a6a",
  "Kierkegaard – Angoscia": "#7a6090",
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards() {
  const [selectedCat, setSelectedCat] = useState("Tutte");
  const [deck, setDeck] = useState(CARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(new Set());
  const [unknown, setUnknown] = useState(new Set());
  const [showStats, setShowStats] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const filtered = selectedCat === "Tutte" ? CARDS : CARDS.filter(c => c.cat === selectedCat);

  useEffect(() => {
    setDeck(filtered);
    setIndex(0);
    setFlipped(false);
  }, [selectedCat]);

  const card = deck[index];
  const color = card ? (CAT_COLORS[card.cat] || "#c8b560") : "#c8b560";

  const go = useCallback((dir) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setFlipped(false);
    setTimeout(() => {
      setIndex(i => (i + dir + deck.length) % deck.length);
      setIsAnimating(false);
    }, 180);
  }, [deck.length, isAnimating]);

  const doShuffle = () => {
    setDeck(shuffle(filtered));
    setIndex(0);
    setFlipped(false);
  };

  const markKnown = () => { setKnown(s => new Set([...s, card.id])); setUnknown(s => { const n = new Set(s); n.delete(card.id); return n; }); go(1); };
  const markUnknown = () => { setUnknown(s => new Set([...s, card.id])); setKnown(s => { const n = new Set(s); n.delete(card.id); return n; }); go(1); };

  const knownCount = [...known].filter(id => deck.find(c => c.id === id)).length;
  const unknownCount = [...unknown].filter(id => deck.find(c => c.id === id)).length;
  const progress = deck.length > 0 ? Math.round(((knownCount + unknownCount) / deck.length) * 100) : 0;

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === " ") { e.preventDefault(); setFlipped(f => !f); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go]);

  if (!card) return null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(145deg, #0e0b07 0%, #1a1208 40%, #110d08 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e8dcc8",
      padding: "0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative background texture */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", opacity: 0.03,
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, #c8b56020 40px, #c8b56020 41px), repeating-linear-gradient(90deg, transparent, transparent 60px, #c8b56015 60px, #c8b56015 61px)" }} />

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 20px 60px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.35em", color: "#a08060", textTransform: "uppercase", marginBottom: 8 }}>Schede Mnemoniche</div>
          <h1 style={{ fontSize: "clamp(20px, 4vw, 28px)", fontWeight: "normal", margin: 0, color: "#e8dcc8", letterSpacing: "0.02em" }}>
            Schopenhauer <span style={{ color: "#a08060", fontStyle: "italic" }}>&</span> Kierkegaard
          </h1>
          <div style={{ width: 60, height: 1, background: `${color}60`, margin: "14px auto 0" }} />
        </div>

        {/* Category Filter */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center", marginBottom: 28 }}>
          {CATS.map(cat => (
            <button key={cat} onClick={() => setSelectedCat(cat)} style={{
              padding: "5px 12px", borderRadius: 20, border: `1px solid ${selectedCat === cat ? color : "#3a2e20"}`,
              background: selectedCat === cat ? `${color}22` : "transparent",
              color: selectedCat === cat ? color : "#7a6a50",
              fontSize: 11, letterSpacing: "0.04em", cursor: "pointer", transition: "all 0.2s",
              fontFamily: "inherit",
            }}>{cat === "Tutte" ? `Tutte (${CARDS.length})` : cat.replace("Schopenhauer – ", "S. – ").replace("Kierkegaard – ", "K. – ")}</button>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div style={{ fontSize: 11, color: "#7a6a50", letterSpacing: "0.04em" }}>
              {index + 1} / {deck.length}
            </div>
            <div style={{ display: "flex", gap: 12, fontSize: 11 }}>
              <span style={{ color: "#6aaa6a" }}>✓ {knownCount} sapute</span>
              <span style={{ color: "#cc7070" }}>✗ {unknownCount} da ripassare</span>
            </div>
          </div>
          <div style={{ height: 3, background: "#2a2010", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${color}, ${color}aa)`, borderRadius: 4, transition: "width 0.4s ease" }} />
          </div>
        </div>

        {/* Card */}
        <div onClick={() => setFlipped(f => !f)} style={{
          cursor: "pointer", perspective: 1000,
          userSelect: "none", marginBottom: 20,
        }}>
          <div style={{
            position: "relative", minHeight: 280,
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          }}>
            {/* Front */}
            <div style={{
              position: "absolute", inset: 0, backfaceVisibility: "hidden",
              background: "linear-gradient(135deg, #1e1608 0%, #161008 100%)",
              border: `1px solid ${color}40`,
              borderRadius: 16, padding: "32px 36px",
              boxShadow: `0 8px 40px #00000060, 0 0 0 1px ${color}15, inset 0 1px 0 ${color}20`,
              display: "flex", flexDirection: "column", justifyContent: "space-between",
            }}>
              <div>
                <div style={{ fontSize: 10, letterSpacing: "0.3em", color: color, textTransform: "uppercase", marginBottom: 18, opacity: 0.8 }}>
                  {card.cat}
                </div>
                <div style={{ fontSize: "clamp(15px, 2.5vw, 19px)", lineHeight: 1.6, color: "#e8dcc8" }}>
                  {card.front}
                </div>
              </div>
              <div style={{ textAlign: "center", marginTop: 24, fontSize: 11, color: "#5a4a35", letterSpacing: "0.2em" }}>
                — tocca per vedere la risposta —
              </div>
            </div>
            {/* Back */}
            <div style={{
              position: "absolute", inset: 0, backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: `linear-gradient(135deg, #12100a 0%, #1a140a 100%)`,
              border: `1px solid ${color}60`,
              borderRadius: 16, padding: "28px 36px",
              boxShadow: `0 8px 40px #00000080, 0 0 0 1px ${color}25, inset 0 1px 0 ${color}30`,
              display: "flex", flexDirection: "column",
            }}>
              <div style={{ fontSize: 10, letterSpacing: "0.3em", color: color, textTransform: "uppercase", marginBottom: 16, opacity: 0.8 }}>
                Risposta
              </div>
              <div style={{
                fontSize: "clamp(13px, 2vw, 15px)", lineHeight: 1.75, color: "#d8ccb4",
                whiteSpace: "pre-line", flex: 1,
                overflowY: "auto",
              }}>
                {card.back}
              </div>
            </div>
          </div>
        </div>

        {/* Status indicator */}
        {(known.has(card.id) || unknown.has(card.id)) && (
          <div style={{ textAlign: "center", marginBottom: 12, fontSize: 12 }}>
            {known.has(card.id) && <span style={{ color: "#6aaa6a", letterSpacing: "0.05em" }}>✓ Segnata come «saputa»</span>}
            {unknown.has(card.id) && <span style={{ color: "#cc7070", letterSpacing: "0.05em" }}>✗ Segnata come «da ripassare»</span>}
          </div>
        )}

        {/* Controls */}
        <div style={{ display: "flex", gap: 10, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => go(-1)} style={{ ...btnStyle("#2a2010", "#8a7a60"), width: 44, height: 44, fontSize: 18 }}>←</button>

          {flipped && (
            <>
              <button onClick={markUnknown} style={{ ...btnStyle("#2a0a0a", "#cc7070"), padding: "10px 18px", fontSize: 13, letterSpacing: "0.04em" }}>
                ✗ Da ripassare
              </button>
              <button onClick={markKnown} style={{ ...btnStyle("#0a2a0a", "#6aaa6a"), padding: "10px 18px", fontSize: 13, letterSpacing: "0.04em" }}>
                ✓ Saputa
              </button>
            </>
          )}

          {!flipped && (
            <button onClick={() => setFlipped(true)} style={{ ...btnStyle("#1e1608", color), padding: "10px 22px", fontSize: 13, letterSpacing: "0.06em", border: `1px solid ${color}50` }}>
              Mostra risposta
            </button>
          )}

          <button onClick={() => go(1)} style={{ ...btnStyle("#2a2010", "#8a7a60"), width: 44, height: 44, fontSize: 18 }}>→</button>
        </div>

        {/* Secondary controls */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 14 }}>
          <button onClick={doShuffle} style={{ ...btnStyle("transparent", "#5a4a35"), fontSize: 11, letterSpacing: "0.1em", padding: "6px 14px" }}>
            ⟳ Mescola
          </button>
          <button onClick={() => { setKnown(new Set()); setUnknown(new Set()); }} style={{ ...btnStyle("transparent", "#5a4a35"), fontSize: 11, letterSpacing: "0.1em", padding: "6px 14px" }}>
            ↺ Azzera progressi
          </button>
          <button onClick={() => setShowStats(s => !s)} style={{ ...btnStyle("transparent", "#5a4a35"), fontSize: 11, letterSpacing: "0.1em", padding: "6px 14px" }}>
            ◉ Statistiche
          </button>
        </div>

        {/* Stats panel */}
        {showStats && (
          <div style={{ marginTop: 24, background: "#12100a", border: "1px solid #2a2010", borderRadius: 12, padding: "20px 24px" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#7a6a50", marginBottom: 16, textTransform: "uppercase" }}>Progressi per categoria</div>
            {CATS.filter(c => c !== "Tutte").map(cat => {
              const catCards = CARDS.filter(c => c.cat === cat);
              const k = catCards.filter(c => known.has(c.id)).length;
              const u = catCards.filter(c => unknown.has(c.id)).length;
              const col = CAT_COLORS[cat] || "#c8b560";
              return (
                <div key={cat} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                    <span style={{ color: "#a08060" }}>{cat}</span>
                    <span style={{ color: "#5a4a35" }}>{k}/{catCards.length}</span>
                  </div>
                  <div style={{ height: 4, background: "#1e1808", borderRadius: 4, overflow: "hidden", display: "flex" }}>
                    <div style={{ height: "100%", width: `${(k / catCards.length) * 100}%`, background: col, transition: "width 0.3s" }} />
                    <div style={{ height: "100%", width: `${(u / catCards.length) * 100}%`, background: "#cc707060" }} />
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: 16, display: "flex", gap: 16, fontSize: 12, color: "#5a4a35" }}>
              <span style={{ color: "#6aaa6a" }}>■ Sapute: {known.size}</span>
              <span style={{ color: "#cc7070" }}>■ Da ripassare: {unknown.size}</span>
              <span>■ Non viste: {CARDS.length - known.size - unknown.size}</span>
            </div>
          </div>
        )}

        {/* Keyboard hint */}
        <div style={{ textAlign: "center", marginTop: 24, fontSize: 10, color: "#3a2e20", letterSpacing: "0.15em" }}>
          ← → navigazione &nbsp;·&nbsp; spazio per girare la scheda
        </div>
      </div>
    </div>
  );
}

function btnStyle(bg, col) {
  return {
    background: bg, color: col, border: `1px solid ${col}40`,
    borderRadius: 8, cursor: "pointer", fontFamily: "inherit",
    transition: "all 0.15s", display: "flex", alignItems: "center", justifyContent: "center",
  };
}
