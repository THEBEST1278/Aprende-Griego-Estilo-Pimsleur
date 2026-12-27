# Aprende griego de oído

*Ελληνικά με το αυτί*

Un curso de **griego moderno** (el de todos los días en Atenas, con *εσύ*, tú, y *εσείς*, usted) gratis, explicado
en español, que se aprende **escuchando y hablando, sin tener que leer al principio**. Funciona como Pimsleur y
Anki juntos. El narrador habla español; las voces hablan griego. Las cinco vocales griegas son las nuestras, y la
ortografía marca siempre la sílaba fuerte.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Letras.** El alfabeto griego, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Oye el acento y Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía en letras latinas** hecha para quien habla español: *kaliméra*, *efjaristó*. La χ se escribe *j* y la ξ
  *ks*; *th* es la z de España, *dh* la d suave de *cada*, *gh* la g suave de *agua*. La hace `app/lang.js` a partir
  de la escritura.
- **Letras › Acento:** la tabla del acento, los pares que solo cambian en eso (πότε, *PÓ-te*, cuándo; ποτέ, *po-TÉ*,
  nunca), y las costumbres de la ortografía: seis maneras de escribir la i, αυ y ευ, μπ y ντ.
- **Letras › Sonidos:** las 24 letras y las parejas de letras, cada una comparada con el español.
- **Escuchar › Oye el acento:** ¿cuál sílaba es la fuerte?
- **Escuchar › Sonidos difíciles:** θ o δ, δ o ντ, χ o κ, γ o χ, β o μπ, ρ o λ.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta la separa en sílabas y dice qué significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (griego → español, entrena el oído) y *¿Cómo se dice…?* (español → griego, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Nikos y Maria ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** un canto del acento, *Φεγγαράκι μου λαμπρό*, *Περνά, περνά η μέλισσα* y el himno de Pascua.
- **Familias de palabras:** las que comparten una raíz: φωνή, τηλέφωνο, συμφωνώ.

### Las voces

Las voces son las voces neuronales de Microsoft, Nestoras (aquí Nikos) y Athina (Maria), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **41 unidades (A1 y A2)**: 717 frases, 37 conversaciones, frases nuevas para escuchar, 4 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del griego
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          el alfabeto, para la pestaña Letras
app/tones.js            la página Acento, y los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        de qué está hecha cada palabra, y las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('thirsty', 'tengo sed', 'Διψάω.'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin acento, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
