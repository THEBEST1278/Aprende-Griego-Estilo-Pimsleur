// Canciones para la pestaña Canción. Solo palabras de uso libre: un canto del acento escrito para esta app, dos
// rimas infantiles tradicionales, y el himno de Pascua, de hace más de mil años.
//   sections: líneas de th (griego), en (significado), gloss: pares [español, griego] en el orden del español,
//             para que el significado se ilumine palabra por palabra. La guía: app/lang.js.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
window.SONGS = [
  {
    id: 'stress',
    title: 'Πότε; Ποτέ!',
    titleEn: '¿Cuándo? ¡Nunca! (el canto del acento)',
    artist: 'Un canto del acento · escrito para esta app',
    source: '',
    video: '',
    about: 'Palabras que solo cambian según dónde cae el acento, y luego frasecitas con ellas. Exagéralo: que la sílaba fuerte sea larga y fuerte. Marca el golpe en la mesa.',
    sections: [
      { name: 'Canto', lines: [
        { th: 'Πότε; Ποτέ!', en: '¿cuándo? ¡nunca!', gloss: [['cuándo', 'Πότε'], ['nunca', 'Ποτέ']] },
        { th: 'Πίνω, γιατί πεινώ', en: 'bebo porque tengo hambre', gloss: [['bebo', 'Πίνω'], ['porque', 'γιατί'], ['tengo hambre', 'πεινώ']] },
        { th: 'Μιλώ με ένα μήλο', en: 'le hablo a una manzana', gloss: [['hablo', 'Μιλώ'], ['a', 'με'], ['una manzana', 'ένα μήλο']] },
        { th: 'Θέλω άλλα, αλλά δεν μπορώ', en: 'quiero otros, pero no puedo', gloss: [['quiero', 'Θέλω'], ['otros', 'άλλα'], ['pero', 'αλλά'], ['no puedo', 'δεν μπορώ']] },
        { th: 'Ένας γέρος γερός', en: 'un viejo fuerte', gloss: [['un', 'Ένας'], ['fuerte', 'γερός'], ['viejo', 'γέρος']] },
        { th: 'Πότε χορός; Ποτέ, ποτέ!', en: '¿cuándo es el baile? ¡nunca, nunca!', gloss: [['cuándo', 'Πότε'], ['el baile', 'χορός'], ['nunca', 'Ποτέ'], ['nunca', 'ποτέ']] },
      ] },
    ],
    words: [
      { id: 'song-never', en: 'nunca', th: 'Ποτέ' },
      { id: 'song-apple', en: 'una manzana', th: 'Ένα μήλο' },
      { id: 'song-i-drink', en: 'bebo', th: 'Πίνω' },
      { id: 'song-dance', en: 'un baile', th: 'Ένας χορός' },
    ],
    more: [
      { id: 'song-strong', en: 'fuerte, sano (él)', th: 'Γερός' },
      { id: 'song-others', en: 'otros, otras cosas', th: 'Άλλα' },
    ],
  },
  {
    id: 'moon',
    title: 'Φεγγαράκι μου λαμπρό',
    titleEn: 'Mi lunita brillante',
    artist: 'Canción infantil tradicional',
    source: '',
    video: '',
    about: 'La primera canción que aprenden casi todos los niños griegos. Se cuenta que bajo los otomanos los niños caminaban a la luz de la luna a una escuela secreta. Se canta con la melodía de Estrellita, ¿dónde estás? El final -άκι hace a la luna chiquita y querida, como nuestro -ita.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'Φεγγαράκι μου λαμπρό,', en: 'mi lunita brillante,', gloss: [['mi', 'μου'], ['brillante', 'λαμπρό'], ['lunita', 'Φεγγαράκι']] },
        { th: 'φέγγε μου να περπατώ,', en: 'alúmbrame para que camine,', gloss: [['alumbra', 'φέγγε'], ['me', 'μου'], ['para que camine', 'να περπατώ']] },
        { th: 'να πηγαίνω στο σχολειό,', en: 'para que vaya a la escuela,', gloss: [['para que vaya', 'να πηγαίνω'], ['a la escuela', 'στο σχολειό']] },
        { th: 'να μαθαίνω γράμματα,', en: 'para que aprenda las letras,', gloss: [['para que aprenda', 'να μαθαίνω'], ['las letras', 'γράμματα']] },
        { th: 'γράμματα, σπουδάματα,', en: 'letras y estudios,', gloss: [['letras', 'γράμματα'], ['estudios', 'σπουδάματα']] },
        { th: 'του Θεού τα πράματα.', en: 'las cosas de Dios.', gloss: [['las cosas', 'τα πράματα'], ['de Dios', 'του Θεού']] },
      ] },
    ],
    words: [
      { id: 'song-moon', en: 'la luna', th: 'Το φεγγάρι' },
      { id: 'song-bright', en: 'brillante', th: 'Λαμπρό' },
      { id: 'song-walk', en: 'camino', th: 'Περπατώ' },
      { id: 'song-letters', en: 'letras', th: 'Γράμματα' },
    ],
    more: [
      { id: 'song-little-moon', en: 'lunita', th: 'Φεγγαράκι' },
      { id: 'song-shine', en: '¡alumbra!', th: 'Φέγγε!' },
    ],
  },
  {
    id: 'bee',
    title: 'Περνά, περνά η μέλισσα',
    titleEn: 'Pasa la abeja',
    artist: 'Juego cantado tradicional',
    source: '',
    video: '',
    about: 'Dos niños hacen un puente con los brazos y los demás pasan por abajo en fila, cantando, como en La víbora de la mar. El puente cae sobre el último. El final -όπουλο es una cría: μελισσόπουλο, una abejita.',
    sections: [
      { name: 'Juego', lines: [
        { th: 'Περνά, περνά η μέλισσα,', en: 'pasa, pasa la abeja,', gloss: [['la abeja', 'η μέλισσα'], ['pasa', 'Περνά'], ['pasa', 'περνά']] },
        { th: 'με τα μελισσόπουλα', en: 'con las abejitas', gloss: [['con', 'με'], ['las abejitas', 'τα μελισσόπουλα']] },
        { th: 'και με τα παιδόπουλα.', en: 'y con los niñitos.', gloss: [['y', 'και'], ['con', 'με'], ['los niñitos', 'τα παιδόπουλα']] },
      ] },
    ],
    words: [
      { id: 'song-bee', en: 'la abeja', th: 'Η μέλισσα' },
      { id: 'song-passes', en: 'pasa', th: 'Περνά' },
    ],
    more: [
      { id: 'song-baby-bees', en: 'las abejitas', th: 'Τα μελισσόπουλα' },
    ],
  },
  {
    id: 'easter',
    title: 'Χριστός ανέστη',
    titleEn: 'Cristo ha resucitado (el himno de Pascua)',
    artist: 'El himno de Pascua de la Iglesia ortodoxa · anterior al siglo VI · ortografía moderna',
    source: '',
    video: '',
    about: 'A la medianoche antes del domingo de Pascua se apagan las luces, las velas se encienden una de otra, y todos cantan esto, creyentes o no. Las palabras son el griego de la Iglesia antigua, dichas hoy con los sonidos modernos. Muchas todavía se reconocen: θάνατος, muerte; ζωή, vida; χαρίζω, regalo.',
    sections: [
      { name: 'Himno', lines: [
        { th: 'Χριστός ανέστη εκ νεκρών,', en: 'Cristo ha resucitado de entre los muertos,', gloss: [['Cristo', 'Χριστός'], ['ha resucitado', 'ανέστη'], ['de entre', 'εκ'], ['los muertos', 'νεκρών']] },
        { th: 'θανάτω θάνατον πατήσας,', en: 'venciendo a la muerte con la muerte,', gloss: [['venciendo', 'πατήσας'], ['a la muerte', 'θάνατον'], ['con la muerte', 'θανάτω']] },
        { th: 'και τοις εν τοις μνήμασι', en: 'y a los que están en los sepulcros', gloss: [['y', 'και'], ['a los que', 'τοις'], ['en', 'εν'], ['los', 'τοις'], ['sepulcros', 'μνήμασι']] },
        { th: 'ζωήν χαρισάμενος.', en: 'les dio vida.', gloss: [['dio', 'χαρισάμενος'], ['vida', 'ζωήν']] },
      ] },
    ],
    words: [
      { id: 'song-life', en: 'vida', th: 'Ζωή' },
      { id: 'song-death', en: 'muerte', th: 'Θάνατος' },
      { id: 'song-dead', en: 'de entre los muertos (griego de la iglesia)', th: 'Εκ νεκρών' },
    ],
    more: [
      { id: 'song-giving', en: 'que regala, que da (griego de la iglesia)', th: 'Χαρισάμενος' },
    ],
  },
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Las palabras de cada canción forman una unidad de Palabras, con repaso espaciado como todo lo demás.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
