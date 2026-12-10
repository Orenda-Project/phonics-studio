# Data layout and adding takes

Everything the app plays lives under `public/`, so there is no server.

```
public/
  voices/
    manifest.json            take list (shape below)
    uk/<sound-id>/<n>.mp3    British woman takes, 1.mp3, 2.mp3, ...
    us/<sound-id>/<n>.mp3    American woman takes
    words/<uk|us>/<word>.mp3 word audio for the Word Blender
  sentences/
    manifest.json            carrier-sentence list
    uk|us/<sound-id>/<id>.mp3
  rc/
    human-<sound-id>.mp3     Human teacher letter sounds
    human-word-<word>.mp3    Human teacher words
    jugnu-<sound-id>.mp3     Jugnu letter sounds
    index.json               list of the clips above (npm run rc-index rebuilds it)
```

`<sound-id>` is the id in [`src/data/phonemes.ts`](../src/data/phonemes.ts), such as `short-a`, `cons-m`, `digraph-sh`.

A take in `public/voices/manifest.json` (`accents.<uk|us>.<sound-id>` is an array of these):

```json
{
  "n": 3,
  "model": "Chatterbox",
  "voice": "bf_emma ref",
  "text": "aah",
  "kind": "char",
  "g2p": "",
  "close": 33,
  "top": false
}
```

| Field | Meaning |
|---|---|
| `n` | take number, the file is `<n>.mp3`. By convention 1 to 100 are the first batch, **101 to 199 are fix rounds** (shown with a "New fix" tag and sorted to the top) and **201 and up are carrier-sentence takes** ("In a sentence" tag) |
| `model` | which TTS model made it (used for filtering and licences) |
| `voice` | voice or reference used |
| `text` | the spelling the model was given. For `kind: "ipa"` it is IPA typed between slashes (shown as `/ææ/`) |
| `kind` | `char` (letters as written), `spell` (plain spelling whose phonemes were checked), `ipa`, or `carrier` (a bare sound cut out of a carrier phrase such as "The word is cat.") |
| `g2p` | the phonemes the model's text front end produced, when logged |
| `close` | 0 to 100 automatic similarity to a reference clip (a hint, not a verdict) |
| `top` | one of the 3 closest takes for that sound |
| `fix` | optional, what was changed in a fix round, for example `trim only` |
| `id`, `template`, `spelling`, `dur`, `len_err` | optional, only on `carrier` takes: sentence id, template id, the spelling used, duration in seconds and length error against the teacher's length band |

The file also has a top-level `note` string describing the run. Carrier takes (`n` of 201 and up) live in `voices/manifest.json` as well as the full sentences in `public/sentences/`.

A sentence in `public/sentences/manifest.json`: `{ "id": "9d348dcf", "model": "Chatterbox", "text": "Say it with me: aw.", "tpl": "T4", "spell": "aw" }`, played from `sentences/<accent>/<sound-id>/<id>.mp3`.

## Adding new takes

1. Generate clips as mono mp3 (we used 64 kbps), trimmed of silence, with short fades, at about -18 LUFS so takes compare fairly.
2. Copy them into `public/voices/<uk|us>/<sound-id>/`. Number each file above the highest `n` already listed for that sound **within the range you want**: for a plain new take use the next free number below 100 (for example 23 if 1 to 22 exist); for a fix round start at the next free number from 101; do not use 201 and up, which are reserved for carrier takes.
3. Add an entry per file to `public/voices/manifest.json` with at least `n`, `model`, `voice`, `text`, `kind`. Leave out `close` and `top` if you have no reference clip.
4. For carrier sentences, do the same in `public/sentences/` with a unique `id`.
5. Add the model and its licence to [AUDIO-LICENSES.md](../AUDIO-LICENSES.md).
6. `npm run dev` and listen in Voice Check. With the default "closest first" order a take without a `close` value sorts below the scored takes, and fix rounds (101 and up) sort above everything; untick "Closest to the reference course first" to see takes in number order.

To make a commercial-safe build, use `scripts/filter-noncommercial.mjs`, see [AUDIO-LICENSES.md](../AUDIO-LICENSES.md#1-synthetic-clips-from-13-open-tts-models).

