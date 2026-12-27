// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [griego, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["ανοιχτά", null, "Abierto"],
    ["σήμερα κλειστά", null, "Cerrado hoy"],
    ["έξοδος", null, "Salida"],
    ["τουαλέτα", null, "Baño"],
    ["φαρμακείο", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "María se presenta", kind: "Una presentación", lines: [
    ["γεια σου! με λένε Μαρία.", null, "¡Hola! Me llamo María."],
    ["μένω στην Αθήνα.", null, "Vivo en Atenas."],
    ["είμαι τριάντα και είμαι δασκάλα.", null, "Tengo treinta años y soy maestra."],
    ["είμαι παντρεμένη και έχω δύο παιδιά.", null, "Estoy casada y tengo dos hijos."],
    ["μου αρέσει η μουσική.", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene María?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["γεια σου! συγγνώμη που άργησα.", null, "¡Hola! Perdón, voy tarde."],
    ["βρέχει πολύ.", null, "Está lloviendo mucho."],
    ["είμαι στο λεωφορείο.", null, "Estoy en el autobús."],
    ["σε δέκα λεπτά είμαι στο καφέ.", null, "Llego al café en diez minutos."],
    ["πεινάω πολύ! τα λέμε!", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["πήγαινε στην αγορά, σε παρακαλώ.", null, "Por favor, ve al mercado."],
    ["χρειαζόμαστε ψωμί, γάλα και αυγά.", null, "Necesitamos pan, leche y huevos."],
    ["και ένα κιλό ντομάτες.", null, "Y un kilo de tomates."],
    ["μην αγοράσεις ψάρι: είναι πολύ ακριβό.", null, "No compres pescado: es demasiado caro."],
    ["ευχαριστώ! τα λέμε το βράδυ.", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Salónica", kind: "Un mensaje", lines: [
    ["γεια σου! τώρα είμαι στη Θεσσαλονίκη.", null, "¡Hola! Ahora estoy en Salónica."],
    ["είναι η πρώτη μου φορά εδώ και είναι πολύ ωραία.", null, "Es mi primera vez aquí, y es muy bonito."],
    ["χθες πήγα στο μουσείο.", null, "Ayer fui al museo."],
    ["το φαγητό είναι πολύ νόστιμο και φτηνό.", null, "La comida es muy buena y es barata."],
    ["αύριο θα βρέξει, γι' αυτό θα μείνω στο ξενοδοχείο.", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["μου λείπεις!", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["γεια σου, αγάπη μου! πώς είσαι σήμερα;", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["η μαμά σου λέει ότι έχεις πυρετό.", null, "Tu mamá dice que tienes fiebre."],
    ["πιες τσάι και κοιμήσου πολύ.", null, "Toma té y duerme mucho."],
    ["μην πας στη δουλειά αύριο.", null, "No vayas al trabajo mañana."],
    ["προσεύχομαι για σένα.", null, "Estoy orando por ti."],
    ["περαστικά! ο Θεός να σε ευλογεί!", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["μια μέρα η Ελένη πήγε στην αγορά.", null, "Un día, Eleni fue al mercado."],
    ["ξαφνικά είπε: \"πού είναι το πορτοφόλι μου;\"", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["ανησυχούσε πολύ.", null, "Estaba muy preocupada."],
    ["ένας άντρας είπε: \"είναι δικό σας το πορτοφόλι;\"", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"ναι! ευχαριστώ!\" είπε η Ελένη.", null, "«¡Sí! ¡Gracias!», dijo Eleni."],
    ["στο τέλος ήταν χαρούμενη. \"δόξα τω Θεώ!\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Eleni?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
