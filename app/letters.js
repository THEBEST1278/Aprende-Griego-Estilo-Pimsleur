// El alfabeto griego, para la pestaña Letras: 24 letras, y luego las parejas de letras que hacen un solo sonido.
// Ocho se ven y suenan como las nuestras, seis parecen nuestras pero son otra cosa (las falsas amigas: Β es v,
// Η es i, la minúscula de Ν parece v, Ρ es r, Υ es i, Χ es una jota), y diez son formas nuevas. El griego se
// dice como se escribe, si sabes las parejas: αι es e, ει y οι son i, ου es u, μπ es b, ντ es d.
//
//   th      – la letra, mayúscula y minúscula (grande en la pantalla)
//   name    – el nombre de la letra, dicho por la voz (en una pareja, los nombres de las dos)
//   rom     – el nombre en letras latinas (de app/lang.js)
//   kind    – 'same', 'false', 'new', 'vowel' o 'pair'
//   sound   – el sonido, corto: grande en la tarjeta de Sonidos
//   say     – lo que dice el narrador sobre el sonido, comparado con el español
//   example – una palabra que la lleva {th, en}
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'same', title: 'Letras 1 · Igual que en español',
        items: [
          S('same', 'Α α', 'άλφα', 'a', 'Alfa es a, como la nuestra', ex('αγάπη', 'amor')),
          S('same', 'Ε ε', 'έψιλον', 'e', 'Épsilon es e, como la nuestra', ex('εδώ', 'aquí')),
          S('same', 'Ζ ζ', 'ζήτα', 'z', 'Zeta es una s que zumba, como la z inglesa', ex('ζωή', 'vida')),
          S('same', 'Ι ι', 'γιώτα', 'i', 'Iota es i. La minúscula no lleva punto', ex('ιδέα', 'una idea')),
          S('same', 'Κ κ', 'κάπα', 'k', 'Kapa es k, como en casa', ex('καφές', 'café')),
          S('same', 'Μ μ', 'μι', 'm', 'Mi es m. La minúscula tiene una colita al principio', ex('μαμά', 'mamá')),
          S('same', 'Ο ο', 'όμικρον', 'o', 'Ómicron, la o chica, es o', ex('όνομα', 'un nombre')),
          S('same', 'Τ τ', 'ταυ', 't', 'Taf es t, con la lengua en los dientes, como la nuestra', ex('τώρα', 'ahora')),
        ],
      },
      {
        key: 'false', title: 'Letras 2 · Las que engañan',
        items: [
          S('false', 'Β β', 'βήτα', 'v', 'Vita parece B pero es v, con los dientes de arriba en el labio', ex('βιβλίο', 'un libro')),
          S('false', 'Η η', 'ήτα', 'i', 'Ita parece H pero es una vocal: i, igual que iota. La minúscula parece una n', ex('ημέρα', 'un día')),
          S('false', 'Ν ν', 'νι', 'n', 'Ni es n. Solo engaña la minúscula: parece una v', ex('νερό', 'agua')),
          S('false', 'Ρ ρ', 'ρο', 'r', 'Ro parece P pero es r, la de pero, suave', ex('ρολόι', 'un reloj')),
          S('false', 'Υ υ', 'ύψιλον', 'i', 'Ípsilon parece Y o u pero es i, la tercera manera de escribirla. Es nuestra i griega', ex('ύπνος', 'sueño')),
          S('false', 'Χ χ', 'χι', 'j', 'Ji parece X pero es nuestra jota. Antes de e o i se dice más adelante y más suave', ex('χαρά', 'alegría')),
        ],
      },
      {
        key: 'new1', title: 'Letras 3 · Formas nuevas',
        items: [
          S('new', 'Γ γ', 'γάμα', 'gh', 'Gama es gh: la g suave de agua. Antes de e o i es una y, como en yo', ex('γάτα', 'una gata, un gato')),
          S('new', 'Δ δ', 'δέλτα', 'dh', 'Delta es dh, la d suave de cada', ex('δέντρο', 'un árbol')),
          S('new', 'Θ θ', 'θήτα', 'th', 'Zita es th, la z de España, como en zapato dicho en Madrid', ex('θάλασσα', 'el mar')),
          S('new', 'Λ λ', 'λάμδα', 'l', 'Lamda es l', ex('λεμόνι', 'un limón')),
          S('new', 'Π π', 'πι', 'p', 'Pi es p, como el número pi', ex('πόρτα', 'una puerta')),
        ],
      },
      {
        key: 'new2', title: 'Letras 4 · Más formas nuevas',
        items: [
          S('new', 'Ξ ξ', 'ξι', 'x', 'Xi es ks, la x de taxi, y puede empezar una palabra', ex('ξένος', 'un extraño, un extranjero')),
          S('new', 'Σ σ ς', 'σίγμα', 's', 'Sigma es s. Tiene dos minúsculas: la segunda va solo al final de una palabra', ex('σεισμός', 'un temblor')),
          S('new', 'Φ φ', 'φι', 'f', 'Fi es f', ex('φίλος', 'un amigo')),
          S('new', 'Ψ ψ', 'ψι', 'ps', 'Psi es ps, como en cápsula, y se dicen las dos, también al principio de una palabra', ex('ψωμί', 'pan')),
          S('new', 'Ω ω', 'ωμέγα', 'o', 'Omega, la o grande, la última letra. Suena igual que ómicron', ex('ώρα', 'una hora')),
        ],
      },
      {
        key: 'vowels', title: 'Letras 5 · Dos vocales, un sonido',
        items: [
          S('pair', 'αι', 'άλφα γιώτα', 'e', 'Alfa iota juntas son e', ex('παιδί', 'un niño')),
          S('pair', 'ει', 'έψιλον γιώτα', 'i', 'Épsilon iota juntas son i, como la iota sola', ex('είναι', 'es')),
          S('pair', 'οι', 'όμικρον γιώτα', 'i', 'Ómicron iota juntas también son i', ex('οικογένεια', 'una familia')),
          S('pair', 'ου', 'όμικρον ύψιλον', 'u', 'Ómicron ípsilon juntas son u', ex('ουρανός', 'el cielo')),
          S('pair', 'αυ', 'άλφα ύψιλον', 'av, af', 'Alfa ípsilon es av, o af antes de un sonido como k, s o t', ex('αύριο', 'mañana')),
          S('pair', 'ευ', 'έψιλον ύψιλον', 'ev, ef', 'Épsilon ípsilon es ev, o ef antes de un sonido como k, j o t', ex('ευχαριστώ', 'gracias')),
        ],
      },
      {
        key: 'pairs', title: 'Letras 6 · Dos consonantes, un sonido',
        items: [
          S('pair', 'μπ', 'μι πι', 'b', 'Mi pi es b, la b fuerte: el griego no tiene letra para ella, porque vita es v. En medio de una palabra muchas veces es mb', ex('μπίρα', 'una cerveza')),
          S('pair', 'ντ', 'νι ταυ', 'd', 'Ni taf es d, la d fuerte de dos, porque delta es suave. En medio de una palabra muchas veces es nd', ex('ντομάτα', 'un tomate')),
          S('pair', 'γκ', 'γάμα κάπα', 'g', 'Gama kapa es g, la g fuerte de gol. En medio de una palabra muchas veces es ng', ex('γκαράζ', 'un estacionamiento')),
          S('pair', 'γγ', 'δύο γάμα', 'ng', 'Dos gamas son ng, como en tengo', ex('Αγγλία', 'Inglaterra')),
          S('pair', 'τσ', 'ταυ σίγμα', 'ts', 'Taf sigma es ts, como en tse-tse', ex('τσάντα', 'una bolsa')),
          S('pair', 'τζ', 'ταυ ζήτα', 'dz', 'Taf zeta es dz: una d y una s que zumba', ex('τζατζίκι', 'tzatziki')),
        ],
      },
    ],
  };

  // Los nombres y los ejemplos en letras latinas salen de app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
