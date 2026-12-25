# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday modern Greek, with *εσύ* and *εσείς*.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Greek, note in Spanish, parts)`. Greek in
  [square brackets] inside a note is said by the Greek voice. Always write the accent.
- **Gender:** `{m|f}` changes with who speaks ({κουρασμένος|κουρασμένη}, {cansado|cansada}), `{>m|f}` with the
  person they talk to.
- **The pronunciation guide** is made by `app/lang.js` from the spelling; don't type it. The words that don't
  follow the rules go in its `GLIDE`, `FULL` and `SAID` lists.
- **Check your work:** `node tools/check_course.js` catches duplicates and words without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
