// El acento y los sonidos difíciles del griego, para Letras › Acento, Escuchar › Oye el acento y Escuchar ›
// Sonidos difíciles.
//
// Cada palabra griega de dos sílabas o más tiene una sílaba fuerte, y siempre es una de las últimas tres. La
// ortografía la marca con un acento (καλημέρα), y puede ser lo único que cambia entre dos palabras: πότε es
// cuándo, ποτέ es nunca. Las vocales guardan su sonido, fuertes o no, como en español.
//
//   check(palabra)     el acento de una palabra: sus sílabas, cuál es la fuerte, y cómo suena
//   CHART              palabras de dos, tres y cuatro sílabas, según la sílaba fuerte (contada desde el final)
//   CONTRASTS          palabras que solo cambian en el acento
//   CHANGES            sonidos que no se dicen letra por letra, con ejemplos
//   SOUNDS, KINDS      pares de palabras a un sonido de distancia
//
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // Los patrones son la sílaba fuerte contada desde el FINAL: 1 la última, 2 la penúltima, 3 la
  // antepenúltima. El ejercicio pregunta qué sílaba de la palabra es (BY_SYLLABLE): la palabra se ve
  // sin su acento, un botón por sílaba.
  const LIST = ['1', '2', '3'];
  const LABEL = { 1: 'Acento en la última', 2: 'Acento en la penúltima', 3: 'Acento en la antepenúltima' };
  const SHORT = { 1: 'última', 2: 'penúltima', 3: 'antepenúltima' };
  const TONE_NAMES = { 1: 'last-syllable', 2: 'last-but-one', 3: 'third-from-the-end' };
  const TONE_HOW = { 1: 'la última sílaba es la fuerte', 2: 'la penúltima sílaba es la fuerte', 3: 'la antepenúltima sílaba es la fuerte' };
  // Un dibujito para cada una: una línea con un pico en la sílaba fuerte.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(19), 2: peak(12), 3: peak(5) };

  // El acento de una palabra. Null si no es una sola palabra griega.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^ΆΈ-ώ]/.test(w)) return null;
    const parts = LANG.syllables(w), n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (n > 1 && k < 0) return null; // una palabra larga sin su acento (mayúsculas)
    if (k < 0) k = 0;
    const tone = String(n - k);
    if (n > 1 && !LIST.includes(tone)) return null;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = syls.map(s => (s.stressed && n > 1 ? s.text.toUpperCase() : s.text)).join('-');
    a.why = n < 2
      ? 'Una sola sílaba: no hay nada que escoger, así que no lleva acento.'
      : `${n} sílabas (${parts.map(s => s.ch).join('·')}): el acento está en ${tone === '1' ? 'la última' : tone === '2' ? 'la penúltima' : 'la antepenúltima'}, ${parts[k].ch}. Se dice ${a.sound}. El acento escrito lo muestra.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 sílabas', '3 sílabas', '4 sílabas'],
    cols: [
      { key: '3', label: 'Ante-', sub: 'penúltima' },
      { key: '2', label: 'Pen-', sub: 'última' },
      { key: '1', label: 'Última', sub: 'sílaba' },
    ],
    rows: {
      '2 sílabas': { 3: [], 2: [W('χώρα', null, 'un país')], 1: [W('νερό', null, 'agua')] },
      '3 sílabas': { 3: [W('θάλασσα', null, 'el mar')], 2: [W('παρέα', null, 'compañía, amigos')], 1: [W('ουρανός', null, 'el cielo')] },
      '4 sílabas': { 3: [W('εισιτήριο', null, 'un boleto')], 2: [W('καλησπέρα', null, 'buenas noches')], 1: [W('ευχαριστώ', null, 'gracias')] },
    },
  };

  // Palabras que solo cambian en el acento. El ejercicio pone una y pregunta cuál.
  const CONTRASTS = [
    { key: 'pote', title: 'πότε o ποτέ', note: 'Cuándo es PÓ-te. Nunca es po-TÉ. El par que todos confunden.', words: [W('πότε', null, '¿cuándo?'), W('ποτέ', null, 'nunca')] },
    { key: 'alla', title: 'άλλα o αλλά', note: 'Otras cosas: Á-la. Pero: a-LÁ.', words: [W('άλλα', null, 'otros'), W('αλλά', null, 'pero')] },
    { key: 'nomos', title: 'νόμος o νομός', note: 'Una ley es NÓ-mos, como en astronomía. Una región de Grecia es no-MÓS.', words: [W('νόμος', null, 'una ley'), W('νομός', null, 'una región')] },
    { key: 'geros', title: 'γέρος o γερός', note: 'Un viejo: YÉ-ros. Fuerte, sano: ye-RÓS.', words: [W('γέρος', null, 'un viejo'), W('γερός', null, 'fuerte')] },
    { key: 'pino', title: 'πίνω o πεινώ', note: 'Bebo: PÍ-no. Tengo hambre: pi-NÓ. Se escriben distinto, pero los sonidos son iguales.', words: [W('πίνω', null, 'bebo'), W('πεινώ', null, 'tengo hambre')] },
    { key: 'milo', title: 'μήλο o μιλώ', note: 'Una manzana: MÍ-lo. Hablo: mi-LÓ.', words: [W('μήλο', null, 'una manzana'), W('μιλώ', null, 'hablo')] },
    { key: 'khoros', title: 'χώρος o χορός', note: 'Un espacio: JÓ-ros. Un baile: jo-RÓS.', words: [W('χώρος', null, 'un espacio'), W('χορός', null, 'un baile')] },
    { key: 'thea', title: 'θέα o θεά', note: 'Una vista: THÉ-a. Una diosa: the-Á.', words: [W('θέα', null, 'una vista'), W('θεά', null, 'una diosa')] },
    { key: 'fora', title: 'φόρα o φορά', note: 'Impulso para correr: FÓ-ra. Una vez: fo-RÁ.', words: [W('φόρα', null, 'impulso'), W('φορά', null, 'una vez')] },
    { key: 'monos', title: 'μόνος o μονός', note: 'Solo: MÓ-nos. Sencillo, impar: mo-NÓS.', words: [W('μόνος', null, 'solo'), W('μονός', null, 'sencillo; impar')] },
    { key: 'tzami', title: 'τζάμι o τζαμί', note: 'Un vidrio de ventana: DZÁ-mi. Una mezquita: dza-MÍ.', words: [W('τζάμι', null, 'un vidrio'), W('τζαμί', null, 'una mezquita')] },
    { key: 'perno', title: 'παίρνω o περνώ', note: 'Tomo: PÉR-no. Paso: per-NÓ.', words: [W('παίρνω', null, 'tomo'), W('περνώ', null, 'paso')] },
  ];

  // Sonidos que no se dicen letra por letra. Salen en la página Acento, una tarjeta cada uno.
  const CHANGES = [
    { key: 'five-i', title: 'Seis maneras de escribir la i', note: 'ι, η, υ, ει, οι y υι se dicen todas i. Hace siglos eran sonidos distintos, y la ortografía lo recuerda. Solo tienes que leerlas.',
      words: [W('σπίτι', null, 'una casa'), W('ήλιος', null, 'el sol'), W('ύπνος', null, 'sueño'), W('εκεί', null, 'ahí')] },
    { key: 'gamma', title: 'γ es gh, o y', note: 'Antes de a, o, u y de consonantes, γ es la g suave de agua. Antes de e, i es una y: γάλα es GHÁ-la, pero γυναίκα es yi-NÉ-ka.',
      words: [W('γάλα', null, 'leche'), W('εγώ', null, 'yo'), W('γυναίκα', null, 'una mujer'), W('γέρος', null, 'un viejo')] },
    { key: 'khi', title: 'χ es nuestra j', note: 'Antes de a, o, u y de consonantes, χ es la jota de jamón. Antes de e, i se dice más adelante, suave, como la j de gente en México: χαρά es ja-RÁ, χέρι es JÉ-ri.',
      words: [W('χαρά', null, 'alegría'), W('έχω', null, 'tengo'), W('χέρι', null, 'una mano'), W('όχι', null, 'no')] },
    { key: 'av-af', title: 'αυ y ευ son av o af, ev o ef', note: 'La υ de αυ y ευ es una consonante. Antes de una vocal o de un sonido con voz es v; antes de k, p, t, s, f, th, j es f: αύριο ÁV-ri-o, αυτό af-TÓ.',
      words: [W('αύριο', null, 'mañana'), W('αυτό', null, 'esto'), W('δουλεύω', null, 'trabajo'), W('εύκολο', null, 'fácil')] },
    { key: 'b-d-g', title: 'μπ es b, ντ es d, γκ es g', note: 'β, δ y γ son v, dh y gh, así que el griego escribe b, d y g fuertes con dos letras. En medio de una palabra muchos agregan una m o n ligera: πέντε PÉN-de.',
      words: [W('μπαμπάς', null, 'papá'), W('ντομάτα', null, 'un tomate'), W('πέντε', null, 'cinco'), W('αγκαλιά', null, 'un abrazo')] },
    { key: 'glide', title: 'ι antes de una vocal se vuelve y', note: 'En palabras de todos los días, una i sin acento antes de otra vocal no es una sílaba, sino una y rápida: παιδιά es pe-DHYÁ, dos sílabas. Las palabras cultas guardan la i: βιβλίο vi-VLÍ-o.',
      words: [W('παιδιά', null, 'niños'), W('χωριό', null, 'un pueblo'), W('μάτια', null, 'ojos'), W('ποιος', null, '¿quién?')] },
    { key: 'sz', title: 'σ es z antes de una consonante con voz', note: 'Antes de β, γ, δ, μ y ρ, σ zumba, z: κόσμος es KÓZ-mos, casi como decimos mismo.',
      words: [W('κόσμος', null, 'el mundo; gente'), W('σβήνω', null, 'apago'), W('σεισμός', null, 'un temblor')] },
    { key: 'double', title: 'Dos iguales se dicen una sola vez', note: 'Las consonantes dobles suenan como una: θάλασσα THÁ-la-sa. Solo γγ es distinta: es ng.',
      words: [W('θάλασσα', null, 'el mar'), W('άλλος', null, 'otro'), W('Ελλάδα', null, 'Grecia'), W('εκκλησία', null, 'una iglesia')] },
    { key: 'moves', title: 'El acento se mueve', note: 'Tiene que quedar en las últimas tres sílabas, así que cuando una palabra crece, el acento avanza: μάθημα, una lección, pero μαθήματα, lecciones.',
      words: [W('μάθημα', null, 'una lección'), W('μαθήματα', null, 'lecciones'), W('άνθρωπος', null, 'un ser humano'), W('ανθρώπου', null, 'de un ser humano')] },
    { key: 'past', title: 'En el pasado, el verbo echa el acento hacia atrás', note: 'En el pasado el acento salta a la antepenúltima. A un verbo corto se le pone una e delante para llevarlo: κάνω, hago; έκανα, hice.',
      words: [W('κάνω', null, 'hago'), W('έκανα', null, 'hice'), W('αγοράζω', null, 'compro'), W('αγόρασα', null, 'compré')] },
  ];

  // Pares a un sonido de distancia, para Escuchar › Sonidos difíciles.
  const SOUNDS = [
    { key: 'thema', kind: 'th', title: 'θέμα o δέμα', words: [W('θέμα', null, 'un tema'), W('δέμα', null, 'un paquete')] },
    { key: 'dino', kind: 'dh', title: 'δίνω o ντύνω', words: [W('δίνω', null, 'doy'), W('ντύνω', null, 'visto (a alguien)')] },
    { key: 'dosi', kind: 'dh', title: 'δόση o τόση', words: [W('δόση', null, 'una dosis'), W('τόση', null, 'tanta')] },
    { key: 'khano', kind: 'kh', title: 'χάνω o κάνω', words: [W('χάνω', null, 'pierdo'), W('κάνω', null, 'hago')] },
    { key: 'khali', kind: 'kh', title: 'χαλί o καλή', words: [W('χαλί', null, 'una alfombra'), W('καλή', null, 'buena')] },
    { key: 'hina', kind: 'kh', title: 'χήνα o Κίνα', words: [W('χήνα', null, 'un ganso'), W('Κίνα', null, 'China')] },
    { key: 'ghoma', kind: 'gh', title: 'γόμα o χώμα', words: [W('γόμα', null, 'una goma de borrar'), W('χώμα', null, 'tierra')] },
    { key: 'ghala', kind: 'gh', title: 'γάλα o γκάλα', words: [W('γάλα', null, 'leche'), W('γκάλα', null, 'una gala')] },
    { key: 'vazo', kind: 'v', title: 'βάζω o μπάζω', words: [W('βάζω', null, 'pongo'), W('μπάζω', null, 'dejo entrar')] },
    { key: 'thiki', kind: 'th', title: 'θήκη o φύκι', words: [W('θήκη', null, 'un estuche'), W('φύκι', null, 'un alga')] },
    { key: 'righa', kind: 'r', title: 'ρίγα o λίγα', words: [W('ρίγα', null, 'una raya'), W('λίγα', null, 'unos pocos')] },
    { key: 'psari', kind: 'ps', title: 'ψάρι o σάρι', words: [W('ψάρι', null, 'un pescado'), W('σάρι', null, 'un sari')] },
    { key: 'xeni', kind: 'ps', title: 'ξένα o σένα', words: [W('ξένα', null, 'cosas ajenas'), W('σένα', null, 'a ti')] },
  ];
  const KINDS = { th: 'θ o δ, θ o φ', dh: 'δ, ντ o τ', kh: 'χ o κ', gh: 'γ, χ o γκ', v: 'β o μπ', r: 'ρ o λ', ps: 'ψ y ξ' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
