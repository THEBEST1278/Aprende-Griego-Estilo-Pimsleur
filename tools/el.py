"""Greek text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
_L = 'A-Za-zΆΈ-ώ'
LETTERS = _L + "'’"  # letters and the apostrophe of σ'αγαπώ (app/lang.js: notLetters)
WORD_RE = re.compile(f"[{_L}]+(?:['’][{_L}]+)?")
UNIT_RE = re.compile('[^\\s—–]+')
_names = re.search(r"const NAMES = \[([^\]]*)\]", (ROOT / 'app' / 'lang.js').read_text(encoding='utf-8'))
NAMES = set(re.findall(r"'([^']+)'", _names.group(1))) if _names else set()


def tts(text):
    """The text as the voice is given it (Greek is read as written)."""
    return text


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    w = re.sub(f'[^{LETTERS}]', '', text[start:end]).strip("'’")
    first = re.search(f'[{_L}]', text[start:end])
    before = re.sub(r'[\s"«»„“”\'()—–-]+$', '', text[:start + (first.start() if first else 0)])
    starts = not before or before[-1] in '.!?;…:'
    if starts and re.match('[ΆΈ-Ώ]|[Α-Ω]', w) and w.lower() not in NAMES:
        return w[:1].lower() + w[1:]
    return w
