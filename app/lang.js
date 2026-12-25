// El idioma que enseña esta app: griego, explicado en español. Todo lo que el motor (app.js) necesita saber del
// griego está aquí. El narrador habla español; las voces hablan griego. La guía de pronunciación escribe la χ con j
// y la ξ con ks; gh es la g suave de agua, dh la d suave de cada, th la z de España.
(function () {
  const lower = s => s.toLowerCase().replace(/ς/g, 'σ');
  // Letters with their stress mark (tonos) taken off, but not the two dots (ϊ ϋ), which keep vowels apart.
  const TONOS = { ά: 'α', έ: 'ε', ή: 'η', ί: 'ι', ό: 'ο', ύ: 'υ', ώ: 'ω', ΐ: 'ϊ', ΰ: 'ϋ' };
  const UP = { Ά: 'Α', Έ: 'Ε', Ή: 'Η', Ί: 'Ι', Ό: 'Ο', Ύ: 'Υ', Ώ: 'Ω' };
  const plain = s => s.normalize('NFC').replace(/[άέήίόύώΐΰ]/g, c => TONOS[c]).replace(/[ΆΈΉΊΌΎΏ]/g, c => UP[c]);
  const VOWEL = { α: 'a', ε: 'e', η: 'i', ι: 'i', ϊ: 'i', υ: 'i', ϋ: 'i', ο: 'o', ω: 'o' };
  const PAIR = { αι: 'e', ει: 'i', οι: 'i', υι: 'i', ου: 'u' };
  const CONS = { β: 'v', δ: 'dh', ζ: 'z', θ: 'th', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'ks', π: 'p', ρ: 'r', σ: 's', τ: 't', φ: 'f', ψ: 'ps' };
  const MARK = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  // Words where an ι in the middle is not a syllable of its own but a quick y (διαβάζω: dhya-VA-zo). The usual
  // endings (παιδιά, χωριό, μάτια) are found by rule; these are the others.
  const GLIDE = /^(ποι(οσ|α|ο|ον|οι|ουσ)|κάποι\S*|πια|πιο|πιάτ\S*|νιώθ\S*|μοιάζ\S*|διαβάζ\S*|διάβασ\S*|νοικιάσ\S*|φτιάξ\S*|φτιάχν\S*|βαριέμαι|καινούρι\S*|ήλιοσ?|άδει\S*|δίκιο|χίλιοι|διακόσι\S*|ίδιοσ?|ίδιοι|εννιά|πιείσ|ζεσταίν\S*|ήπι\S*|μελιού|χρόνιοσ|τριαντάφυλλ\S*|πιάν\S*|πιάσ\S*|κουμπιά)$/;
  // Words in -ια where the ι is a full syllable (learned words, and places).
  const FULL = /^(σκιά|κύρια|άγια|εκκλησία|βιβλία|τρία|δύο|κυρία|ευχαριστήρια|συλλυπητήρια|συγχαρητήρια|εισιτήρια|γενέθλια|εμπόδια|στάδια)$/;
  // Words not said the way the rules give, written as said.
  const SAID = { 'μπαμπάσ': 'babás', 'μπαμπά': 'babá', 'φρέντο': 'frédo', 'συγγνώμη': 'sighnómi', 'σαββατοκύριακο': 'savatokíriako', 'τω': 'to', 'ην': 'in', 'ασανσέρ': 'asansér', 'ρεπό': 'repó', 'σαντορίνη': 'sandoríni' };
  const isV = c => !!c && c in VOWEL;
  const front = r => /^[ei]/.test(r || '');

  // One word cut into sounds: [{ ch: the Greek letters, rom, v: is it a vowel (a syllable), s: stressed }].
  function sounds(w) {
    const src = [...w.normalize('NFC')], low = src.map(c => lower(c)), p = low.map(c => TONOS[c] || c), out = [];
    const bare = low.join('');
    const n = src.length;
    const acc = i => low[i] in TONOS;
    const vowelAt = i => { // the vowel sound that starts at i: [rom, length, stressed]
      if (!isV(p[i])) return null;
      const two = p[i] + (p[i + 1] || '');
      if (PAIR[two] && !acc(i)) return [PAIR[two], 2, acc(i + 1)];
      return [VOWEL[p[i]], 1, acc(i)];
    };
    const au = i => (p[i] === 'α' || p[i] === 'ε' || p[i] === 'η') && p[i + 1] === 'υ' && !acc(i); // αυ ευ ηυ
    const push = (len, i, rom, v, s) => out.push({ ch: src.slice(i, i + len).join(''), rom, v: !!v, s: !!s });
    let i = 0;
    while (i < n) {
      const c = p[i], d = p[i + 1], start = i === 0;
      if (au(i)) {
        const next = p[i + 2];
        const s = acc(i + 1);
        const f = !next || 'θκξπστφχψ'.includes(next);
        out.push({ ch: src.slice(i, i + 2).join(''), rom: VOWEL[c], v: true, s, tail: next === 'β' || next === 'φ' ? '' : f ? 'f' : 'v', open: isV(next) });
        i += 2; continue;
      }
      const v = vowelAt(i);
      if (v) {
        const [rom, len, s] = v, nx = i + len;
        // ι before another vowel, not stressed: a quick y in everyday words
        const follow = vowelAt(nx) || (au(nx) ? [VOWEL[p[nx]], 2, acc(nx + 1)] : null);
        if (rom === 'i' && !s && follow && !'ϊϋ'.includes(p[i]) && !(p[nx] === 'ϊ')) {
          const rest = p.slice(nx).join(''), prev = out[out.length - 1];
          const lastStress = /^(ά|ό|έσ|ού|ών|όσ|οί|ούσ)$/.test(low.slice(nx).join('')) && !/[άέήίόύώ]/.test(low.slice(0, nx).join('')); // παιδιά, χωριό, δουλειές
          const plural = /^(α|ων)$/.test(rest) && p[i] === 'ι' && !FULL.test(bare); // μάτια, κλειδιά
          const afterG = prev && prev.rom === 'gh'; // για, γιατί, γειά
          const hard = out.length > 1 && /^[^aeiou]+$/.test(prev.rom) && /r$/.test(prev.rom) && !out[out.length - 2].v; // Χριστιανός, άγρια
          if (afterG) { prev.rom = 'y'; prev.ch += src.slice(i, nx).join(''); i = nx; continue; }
          if (!hard && (GLIDE.test(bare) || ((lastStress || plural) && out.length > 1 && !FULL.test(bare)))) { push(len, i, 'y', false); i = nx; continue; }
        }
        push(len, i, rom, true, s); i = nx; continue;
      }
      const two = c + (d || '');
      if (two === 'μπ') { push(2, i, start || !out[out.length - 1].v ? 'b' : 'mb'); i += 2; continue; }
      if (two === 'ντ') { push(2, i, start || !out[out.length - 1].v ? 'd' : 'nd'); i += 2; continue; }
      if (two === 'γκ' || two === 'γγ') { push(2, i, start ? 'g' : 'ng'); i += 2; continue; }
      if (two === 'τσ') { push(2, i, 'ts'); i += 2; continue; }
      if (two === 'τζ') { push(2, i, 'dz'); i += 2; continue; }
      if (c === 'γ' && (d === 'χ' || d === 'ξ')) { push(1, i, 'n'); i++; continue; }
      const len = c === d && CONS[c] ? 2 : 1; // a double consonant is said once
      const nextV = vowelAt(i + len) || (au(i + len) ? [VOWEL[p[i + len]]] : null);
      if (c === 'γ') { push(len, i, nextV && front(nextV[0]) ? 'y' : 'gh'); }
      else if (c === 'χ') push(len, i, 'j');
      else if (c === 'σ' && len === 1 && d && 'βγδμρ'.includes(d)) push(1, i, 'z');
      else push(len, i, CONS[c] || src[i]);
      // γ before an ι that turns into y stays gh for the rule above
      const last = out[out.length - 1];
      if (c === 'γ' && last.rom === 'y' && nextV[0] === 'i' && !nextV[2]) { const q = i + len + nextV[1]; if (vowelAt(q) || au(q)) last.rom = 'gh'; }
      i += len;
    }
    return out;
  }
  // The rom of a run of sounds, with the stress as an accent when the word has two vowels or more.
  function join(list, many, noMark) {
    let r = '';
    for (const x of list) {
      let t = x.rom;
      if (x.s && many && !noMark) t = t.replace(/[aeiou]/, v => MARK[v]);
      r += t + (x.tail || '');
    }
    return r;
  }
  const RE = '[A-Za-zΆΈ-ώ]+(?:[’\'][A-Za-zΆΈ-ώ]+)?';
  function word(w) {
    if (/^[A-Za-z]+$/.test(w)) return w;
    const cap = /^[Α-ΩΆ-Ώ]/.test(w);
    const bare = lower(w.normalize('NFC'));
    let out;
    if (SAID[bare]) out = SAID[bare];
    else if (/[’']/.test(w)) return w.split(/[’']/).map(word).join("'");
    else { const l = sounds(w); out = join(l, l.filter(x => x.v).length > 1); }
    return cap ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/el.py reads this list too.
  const NAMES = ['νίκος', 'νίκο', 'μαρία', 'ελένη', 'γιάννης', 'γιάννη', 'έλενα', 'κώστας', 'κώστα', 'σοφία', 'δημήτρης', 'ελλάδα', 'ελλάδας', 'αθήνα', 'αθήνας', 'κρήτη', 'πάτρα', 'θεσσαλονίκη', 'αγγλία', 'αμερική', 'λονδίνο', 'ακρόπολη', 'ακρόπολης', 'σαντορίνη', 'νάξο', 'νάξος', 'πάρο', 'αιγαίο', 'θεός', 'θεό', 'θεέ', 'θεώ', 'χριστός', 'ιησούς', 'χριστούγεννα', 'πάσχα', 'βίβλος', 'ευαγγέλιο', 'λόγος', 'κύριε', 'ορθόδοξοι', 'χριστιανός', 'χριστιανή', 'έλληνας', 'ελληνίδα', 'έλληνες', 'μεξικό', 'μεξικανός', 'μεξικανή', 'ισπανία', 'μαδρίτη', 'δευτέρα', 'τρίτη', 'τετάρτη', 'πέμπτη', 'παρασκευή', 'σάββατο', 'κυριακή', 'κυριακές', 'σαββατοκύριακο', 'αύγουστο', 'αύγουστος', 'ιούνιο', 'μάιο', 'απρίλιο', 'δεκέμβριο', 'οδυσσέας', 'πέτρος', 'άννα'];
  const WORD = new RegExp(RE, 'g');

  const api = {
    code: 'el',
    bcp47: 'el-GR',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'griego',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Nestoras and Athina, until native
    // recordings replace them).
    speakers: { male: 'Nikos', female: 'Maria' },
    testPhrase: 'Γεια σας!',
    // Anything that is not part of a word. (The Greek question mark is ; so it is not a letter.)
    notLetters: /[^A-Za-zΆΈ-ώ'’]/g,
    wordRe: /[A-Za-zΆΈ-ώ]/,
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    // Text without its stress marks (capital letters on signs have none).
    stripPoints: plain,
    // Speech recognition: compare without stress marks, punctuation or the final form of σ.
    speechNorm: s => lower(plain(s)).replace(/[ϊΐ]/g, 'ι').replace(/[ϋΰ]/g, 'υ').replace(/[\s.,!?…;·:'’"«»()—–-]/g, ''),
    syncUrl: 'https://aprende-griego-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter (or pair of letters) of the card `it`.
    part(it, text) {
      const want = [...lower(plain(it.th.split(/[\s,]+/).filter(Boolean).pop()))];
      const has = [...lower(plain(text))], on = has.map(() => false);
      const at = has.join('').indexOf(want.join(''));
      if (at >= 0) want.forEach((_, i) => { on[at + i] = true; });
      return on;
    },

    // La pestaña Letras: el alfabeto griego, y luego las parejas de letras con un sonido propio.
    letters: {
      tab: 'Letras',
      kinds: { same: 'letra', false: 'letra', new: 'letra', vowel: 'letra', pair: 'pareja' },
      intro: k => `Esta ${k} suena así:`,
      ask: k => `¿Cómo se dice esta ${k}?`,
      which: k => `¿Cuál ${k} hace este sonido? Imagínala, o escríbela en el aire.`,
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} letras y parejas, unas pocas nuevas en cada ronda`,
      spoken: false,
      today: 'Cinco minutos de letras griegas.',
    },

    // The pronunciation guide: Latin letters, one unit per word, stress shown with an accent. Made here
    // from the Greek spelling, so there is nothing to look up. Greek ; is a question mark.
    romanize(text) {
      return text.replace(WORD, word).replace(/;/g, '?').replace(/·/g, ';').replace(/[«»]/g, '"').replace(/’/g, "'");
    },
    // The key of a word's own recording and meaning: the word itself, letters only, with the capital
    // lowered when it is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^['’]+|['’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(/[A-Za-zΆΈ-ώ]/));
      const before = text.slice(0, at).replace(/[\s"«»„“”'()—–-]+$/, '');
      const starts = !before || /[.!?;…:]$/.test(before);
      return starts && /^[ΆΈ-Ώ\u0391-\u03A9]/.test(w) && !NAMES.includes(w.toLowerCase()) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
    },
    // Syllables of a word, for the Stress page: [{ ch, text, stressed }] (ch in Greek, text in Latin).
    syllables(w) {
      const l = sounds(w), out = [];
      const one = l.filter(x => x.v).length < 2;
      let cur = [];
      l.forEach((x, i) => {
        if (x.v) { cur.push(x); out.push(cur); cur = []; return; }
        cur.push(x);
      });
      if (cur.length) out.length ? out[out.length - 1].push(...cur) : out.push(cur);
      // two consonants that can't start a word are shared between the syllables (πόρ-τα, έ-ντε-κα)
      for (let k = 1; k < out.length; k++) {
        const lead = [];
        while (out[k].length && !out[k][0].v) lead.push(out[k].shift());
        if (lead.length > 1 && /^[lrmn]$/.test(lead[0].rom)) out[k - 1].push(lead.shift());
        out[k].unshift(...lead);
      }
      return out.map(s => ({ ch: s.map(x => x.ch).join(''), text: join(s, false, true), stressed: one || s.some(x => x.s) }));
    },
    word,

    // Greek changes for who is speaking and who is spoken to: είμαι κουρασμένος / κουρασμένη (a man / a
    // woman says "I'm tired").
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
