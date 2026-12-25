// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [griego, guía, significado]   (guía null: sale de app/lang.js, al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Καλησπέρα! Πώς σε λένε;', '¡Buenas noches! ¿Cómo te llamas?'], ['Τη λένε Ελένη.', 'Ella se llama Eleni.'], ['Καλά, ευχαριστώ. Κι εσύ;', 'Bien, gracias. ¿Y tú?'], ['Καληνύχτα, τα λέμε!', 'Buenas noches, ¡hasta luego!']),
  S('getting-by', ['Δεν μιλάω ελληνικά.', 'No hablo griego.'], ['Καταλαβαίνω λίγο.', 'Entiendo un poco.'], ['Δεν ξέρω τι είναι αυτό.', 'No sé qué es esto.'], ['Ένα λεπτό, παρακαλώ.', 'Un momento, por favor.']),
  S('numbers', ['Είκοσι πέντε.', 'Veinticinco.'], ['Τρεις χιλιάδες.', 'Tres mil.'], ['Εκατό πενήντα.', 'Ciento cincuenta.'], ['Δεκατέσσερα.', 'Catorce.']),
  S('money', ['Αυτό κάνει δύο ευρώ.', 'Esto cuesta dos euros.'], ['Δεν έχω μετρητά.', 'No tengo efectivo.'], ['Ο καφές είναι φτηνός εδώ.', 'El café es barato aquí.'], ['Μπορώ να πληρώσω εδώ;', '¿Puedo pagar aquí?']),
  S('want-have-can', ['Δεν θέλω καφέ.', 'No quiero café.'], ['Έχετε νερό;', '¿Tiene agua?'], ['Πρέπει να πληρώσω.', 'Tengo que pagar.'], ['Μου αρέσει ο καφές.', 'Me gusta el café.']),
  S('question-words', ['Πού μένετε;', '¿Dónde vives?'], ['Πότε ανοίγει;', '¿Cuándo abre?'], ['Ποιος είναι αυτός;', '¿Quién es?'], ['Γιατί είσαι εδώ;', '¿Por qué estás aquí?']),
  S('cafe', ['Δύο καφέδες, παρακαλώ.', 'Dos cafés, por favor.'], ['Ένα τσάι με γάλα.', 'Un té con leche.'], ['Έναν καφέ για έξω.', 'Un café para llevar.'], ['Χωρίς παγάκια, παρακαλώ.', 'Sin hielo, por favor.']),
  S('food', ['Το κοτόπουλο είναι νόστιμο.', 'El pollo está delicioso.'], ['Δεν πίνω κρασί.', 'No tomo vino.'], ['Πεινάς;', '¿Tienes hambre?'], ['Λίγο ψωμί, παρακαλώ.', 'Un poco de pan, por favor.']),
  S('market', ['Ένα κιλό πορτοκάλια.', 'Un kilo de naranjas.'], ['Είναι πολύ μεγάλο.', 'Es demasiado grande.'], ['Μου αρέσει το μαύρο.', 'Me gusta el negro.'], ['Δύο μπουκάλια ελαιόλαδο.', 'Dos botellas de aceite de oliva.']),
  S('directions', ['Το ξενοδοχείο είναι δεξιά.', 'El hotel está a la derecha.'], ['Η τράπεζα είναι πίσω από την πλατεία.', 'El banco está detrás de la plaza.'], ['Δεν είναι μακριά.', 'No está lejos.'], ['Στρίψτε αριστερά στη γωνία.', 'Dé vuelta a la izquierda en la esquina.']),
  S('transport', ['Το λεωφορείο φεύγει στις δέκα.', 'El autobús sale a las diez.'], ['Πάμε με το μετρό.', 'Vamos en metro.'], ['Το επόμενο τρένο έχει καθυστέρηση.', 'El próximo tren viene con retraso.'], ['Κατεβαίνω στην πλατεία.', 'Me bajo en la plaza.']),
  S('airport', ['Ποια είναι η βαλίτσα σας;', '¿Cuál es su maleta?'], ['Είμαι εδώ για τρεις μέρες.', 'Estoy aquí por tres días.'], ['Πού είναι η έξοδος;', '¿Dónde está la salida?'], ['Η πτήση έχει καθυστέρηση.', 'El vuelo tiene retraso.']),
  S('hotel', ['Το δωμάτιο δεν έχει θέα.', 'La habitación no tiene vista.'], ['Θέλω ένα δωμάτιο για μία νύχτα.', 'Quiero una habitación por una noche.'], ['Δεν δουλεύει το ασανσέρ.', 'El elevador no funciona.'], ['Τι ώρα είναι το πρωινό;', '¿A qué hora es el desayuno?']),
  S('about-you', ['Μένω στην Αθήνα.', 'Vivo en Atenas.'], ['Ο γιατρός είναι Έλληνας.', 'El doctor es griego.'], ['Πού δουλεύετε;', '¿Dónde trabajas?'], ['Δεν είμαι από εδώ.', 'No soy de aquí.']),
  S('family', ['Ο αδερφός μου μένει στην Κρήτη.', 'Mi hermano vive en Creta.'], ['Έχουμε τρία παιδιά.', 'Tenemos tres hijos.'], ['Η κόρη μου είναι δέκα χρονών.', 'Mi hija tiene diez años.'], ['Πού είναι ο παππούς;', '¿Dónde está el abuelo?']),
  S('free-time', ['Δεν παίζω ποδόσφαιρο.', 'No juego futbol.'], ['Πάμε μια βόλτα στην παραλία;', '¿Damos una vuelta por la playa?'], ['Μου αρέσει να μαγειρεύω.', 'Me gusta cocinar.'], ['Ο φίλος μου παίζει κιθάρα.', 'Mi amigo toca la guitarra.']),
  S('days', ['Αύριο είναι Σάββατο.', 'Mañana es sábado.'], ['Την Κυριακή δεν δουλεύω.', 'No trabajo el domingo.'], ['Χθες ήταν Τρίτη.', 'Ayer fue martes.'], ['Τον χειμώνα μένω στην Αθήνα.', 'En el invierno vivo en Atenas.']),
  S('telling-time', ['Είναι δύο και μισή.', 'Son las dos y media.'], ['Το μουσείο ανοίγει στις εννέα.', 'El museo abre a las nueve.'], ['Τρώμε το μεσημέρι.', 'Comemos al mediodía.'], ['Είναι δέκα παρά πέντε.', 'Son las diez menos cinco.']),
  S('weather', ['Σήμερα δεν βρέχει.', 'Hoy no está lloviendo.'], ['Τον Αύγουστο κάνει πολλή ζέστη.', 'En agosto hace mucho calor.'], ['Φυσάει στο νησί.', 'Hay viento en la isla.'], ['Θα κάνει κρύο αύριο.', 'Mañana va a hacer frío.']),
  S('feelings', ['Τα παιδιά είναι χαρούμενα.', 'Los niños están contentos.'], ['Δεν φοβάμαι.', 'No tengo miedo.'], ['Μου λείπει η Ελλάδα.', 'Extraño Grecia.'], ['Γιατί είναι λυπημένη;', '¿Por qué está triste ella?']),
  S('health', ['Με πονάει το πόδι μου.', 'Me duele el pie.'], ['Ο γιατρός είναι στο νοσοκομείο.', 'El doctor está en el hospital.'], ['Δεν έχω πυρετό.', 'No tengo fiebre.'], ['Το φαρμακείο είναι κλειστό.', 'La farmacia está cerrada.']),
  S('phone', ['Δεν έχω το τηλέφωνό σου.', 'No tengo tu número.'], ['Θα σε πάρω το βράδυ.', 'Te llamo en la noche.'], ['Στείλε μου μια φωτογραφία.', 'Mándame una foto.'], ['Η μαμά μου δεν είναι εδώ.', 'Mi mamá no está aquí.']),
  S('city', ['Το μουσείο κλείνει στις τρεις.', 'El museo cierra a las tres.'], ['Ψάχνω έναν φούρνο.', 'Busco una panadería.'], ['Η πόλη έχει πολύ κόσμο.', 'Hay mucha gente en la ciudad.'], ['Το χωριό είναι πολύ όμορφο.', 'El pueblo es muy bonito.']),
  S('faith', ['Η εκκλησία είναι ανοιχτή.', 'La iglesia está abierta.'], ['Πιστεύω στον Χριστό.', 'Creo en Cristo.'], ['Διαβάζω τη Βίβλο κάθε πρωί.', 'Leo la Biblia cada mañana.'], ['Προσεύχομαι για την οικογένειά μου.', 'Oro por mi familia.']),
  S('manners', ['Ευχαριστώ για τον καφέ.', 'Gracias por el café.'], ['Ευχαριστώ για το δώρο.', 'Gracias por el regalo.'], ['Έχω ένα δώρο για τη μητέρα σου.', 'Tengo un regalo para tu mamá.'], ['Καλό καλοκαίρι!', '¡Buen verano!']),
  S('reactions', ['Ίσως έχεις δίκιο.', 'Tal vez tienes razón.'], ['Δεν είναι αλήθεια!', '¡No es verdad!'], ['Τέλεια, πάμε!', '¡Perfecto, vamos!'], ['Νομίζω ότι είναι κλειστό.', 'Creo que está cerrado.']),
  S('home', ['Η γάτα είναι κάτω από το τραπέζι.', 'El gato está debajo de la mesa.'], ['Άνοιξε την πόρτα.', 'Abre la puerta.'], ['Το γάλα είναι στο ψυγείο.', 'La leche está en el refrigerador.'], ['Το παράθυρο είναι ανοιχτό.', 'La ventana está abierta.']),
  S('problems', ['Έχασα τα κλειδιά μου.', 'Perdí mis llaves.'], ['Δεν δουλεύει το τηλέφωνό μου.', 'Mi teléfono no funciona.'], ['Ξέχασα το διαβατήριό μου.', 'Se me olvidó el pasaporte.'], ['Μπορείτε να με βοηθήσετε, παρακαλώ;', '¿Me puede ayudar, por favor?']),
  S('opinions', ['Συμφωνώ μαζί σου.', 'Estoy de acuerdo contigo.'], ['Προτιμώ τη θάλασσα.', 'Prefiero el mar.'], ['Η ταινία είναι βαρετή.', 'La película es aburrida.'], ['Δεν είναι εύκολο.', 'No es fácil.']),
  S('work', ['Η αδερφή μου δουλεύει σε σχολείο.', 'Mi hermana trabaja en una escuela.'], ['Αύριο δεν δουλεύω.', 'Mañana no trabajo.'], ['Τελειώνω αργά απόψε.', 'Hoy termino tarde.'], ['Μου αρέσει η δουλειά μου.', 'Me gusta mi trabajo.']),
  S('describing', ['Το σπίτι είναι παλιό.', 'La casa es vieja.'], ['Ο αδερφός μου είναι ψηλός.', 'Mi hermano es alto.'], ['Η βαλίτσα είναι βαριά.', 'La maleta es pesada.'], ['Τα μάτια της είναι πράσινα.', 'Sus ojos son verdes.']),
  S('past', ['Χθες πήγα στο μουσείο.', 'Ayer fui al museo.'], ['Είδα τον φίλο μου.', 'Vi a mi amigo.'], ['Έφαγα πολύ.', 'Comí mucho.'], ['Δεν κοιμήθηκα καλά.', 'No dormí bien.']),
  S('future', ['Αύριο θα δουλέψω.', 'Mañana voy a trabajar.'], ['Θα αγοράσω εισιτήρια.', 'Voy a comprar boletos.'], ['Δεν θα βρέξει.', 'No va a llover.'], ['Θα φάμε στο σπίτι.', 'Vamos a comer en casa.']),
  S('now', ['Η μαμά μου μαγειρεύει τώρα.', 'Mi mamá está cocinando ahora.'], ['Το πλοίο φεύγει!', '¡El barco ya se va!'], ['Το φαγητό δεν είναι έτοιμο ακόμα.', 'La comida todavía no está lista.'], ['Περιμένω το λεωφορείο.', 'Estoy esperando el autobús.']),
  S('compare', ['Το τρένο είναι πιο ακριβό από το λεωφορείο.', 'El tren es más caro que el autobús.'], ['Η αδερφή μου είναι πιο ψηλή από μένα.', 'Mi hermana es más alta que yo.'], ['Αυτό είναι το καλύτερο κρασί.', 'Este es el mejor vino.'], ['Σήμερα κάνει λιγότερη ζέστη.', 'Hoy hace menos calor.']),
  S('joining', ['Θέλω να πάω, αλλά δεν έχω χρόνο.', 'Quiero ir, pero no tengo tiempo.'], ['Αν θέλεις, πάμε μαζί.', 'Si quieres, vamos juntos.'], ['Δεν τρώω γιατί δεν πεινάω.', 'No como porque no tengo hambre.'], ['Μετά τη δουλειά πάω σπίτι.', 'Después del trabajo voy a casa.']),
  S('story', ['Μια μέρα βρήκε ένα κλειδί.', 'Un día encontró una llave.'], ['Μετά πήγε στο σπίτι του.', 'Luego fue a su casa.'], ['Ζούσε στο βουνό με τη γάτα της.', 'Ella vivía en la montaña con su gato.'], ['Στο τέλος ήταν χαρούμενοι.', 'Al final estaban contentos.']),
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
