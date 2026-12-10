<h1 align="center">Phonics Studio</h1>

<p align="center">
  Hear the <b>sound</b> of a letter, not its name. An open-source workbench for teaching early reading,<br>
  and for checking whether synthetic voices say the sounds correctly.
</p>

<p align="center">
  <a href="https://orenda-project.github.io/phonics-studio/"><b>Open the live site</b></a> ·
  <a href="#what-the-tabs-do">Tabs</a> ·
  <a href="#run-it-locally">Run locally</a> ·
  <a href="#adding-new-takes">Add takes</a> ·
  <a href="AUDIO-LICENSES.md">Audio licences</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/code-MIT-blue.svg"></a>
  <a href="AUDIO-LICENSES.md"><img alt="Audio licences vary" src="https://img.shields.io/badge/audio-see%20AUDIO--LICENSES-orange.svg"></a>
  <img alt="React 19, Vite, TypeScript, Tailwind 4" src="https://img.shields.io/badge/React%2019%20%C2%B7%20Vite%20%C2%B7%20TypeScript%20%C2%B7%20Tailwind%204-444.svg">
</p>

<p align="center">
  <img src="docs/screenshots/soundboard.png" alt="The Soundboard tab: 46 sound tiles with example words" width="860">
</p>

## Why this exists

Children learn to read by hearing that the letter **m** says "mmm", not "em". In foundational literacy and numeracy (FLN) work, the audio of those letter sounds matters: if the recording says "muh" or "em", a child learns the wrong thing and a teacher cannot tell.

We built Phonics Studio to answer one question: **can open text-to-speech models produce correct letter sounds, and can a teacher judge them quickly?** It plays all 46 English sounds, lets a teacher blend them into words, and holds a review bench with about 2,500 takes (and about 2,000 carrier sentences) from 13 open TTS models for a teacher to mark right or wrong.

### What we found

1. In our review, the letter sounds used today in Rumi's FLN child reading check (Jugnu) are not all correct. You can hear them next to a human teacher in the **Sounds** picker and judge for yourself.
2. 13 open TTS models, with about 2,500 takes in British and American voices, could not produce a fully correct set.
3. Several models only work for a bare sound when it sits inside a carrier phrase such as "The word is cat", so we also generated full sentences ("The sound of this letter is mmm.").
4. The "closeness" score on each take is a cheap automatic measure. It saves time and is not a verdict. Nobody should trust it over their ear.
5. Our recommendation: **an intensive review by teachers, or human recordings.** Do not ship synthetic letter sounds unreviewed.

A write-up of the method and results is coming soon on the Orenda Tinkering blog: <https://orenda-project.github.io/tinkering-rnd/posts/phonics-voices-13-models/> (not live yet).

## What the tabs do

| Tab | What it is for |
|---|---|
| **Soundboard** | All 46 sounds as tiles, grouped (short vowels, long vowels, r-controlled, stretchy, bouncy, digraphs). Tap one to hear the pure sound, see the IPA, an example word and a mouth tip. Try a custom spelling for your browser's own voice, or download the MP3. |
| **Word Blender** | Tap each sound in a word, then blend them. Built-in levels plus a custom mode where you pick the sounds. |
| **Listen & Find** | A listening game: hear a sound, tap the matching tile. |
| **Teacher Audio Lab** | Fine-tune respellings for browser voices, copy W3C SSML `<phoneme>` tags, and export MP3s as a ZIP. Optional keys for ElevenLabs, Azure or Google voices are kept in your browser only. |
| **Voice Check** | The review bench. For each sound, every take from every model, with the model, voice and the spelling it was given. Mark **Right** or **Wrong**, add a comment or a better spelling, press **Use** to make the whole app play that take, and **Copy my review** to share your marks. A green "Closest" tag shows the takes nearest a reference clip. Filter by model and accent. |
| **Sentences** | The same sounds inside full carrier sentences, from every model, so you can judge the sound in running speech. |

<p align="center">
  <img src="docs/screenshots/voice-check.png" alt="The Voice Check tab: takes per sound with model, spelling, Right, Wrong and Use buttons" width="860">
</p>

### The Sounds picker

The **Sounds** menu in the top bar chooses where every tab gets its audio:

| Option | Plays |
|---|---|
| **Our voices** | The takes marked with **Use** in Voice Check (take 1 until you pick another). |
| **Reference course** | Clips you load from your own computer. Not shipped. See [docs/reference-clips.md](docs/reference-clips.md). |
| **Human teacher** | Recordings by a Taleemabad staff member, shipped with permission. |
| **Jugnu now** | Letter sounds from Rumi's FLN child reading check, shipped for comparison. |

If a source has no clip for a sound, our own take plays instead.

### Load your own reference clips

If you have a course or app whose sounds you want to compare against, you can load its clips without uploading them anywhere:

1. Name the `.mp3` files as listed in [docs/reference-clips.md](docs/reference-clips.md).
2. Open **Voice Check**, press **Load comparison clips from my computer**, select the files.
3. Set **Sounds** to **Reference course**.

The clips live in your browser only. The repository and the live site never contain them.

## Run it locally

Needs Node 20.19 or newer.

```bash
git clone https://github.com/Orenda-Project/phonics-studio.git
cd phonics-studio
npm install --legacy-peer-deps
npm run dev          # http://localhost:3000
npm run lint         # type check
npm run build        # production build in dist/ (relative base, works on GitHub Pages)
npm run preview      # serve dist/ locally
```

The project's lockfile was made with `--legacy-peer-deps`; use the same flag if your npm reports a peer-dependency conflict.

To publish your own copy to GitHub Pages: `sh scripts/deploy-pages.sh`, then set Pages to deploy from the `gh-pages` branch.

## Data layout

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

`<sound-id>` is the id in [`src/data/phonemes.ts`](src/data/phonemes.ts), such as `short-a`, `cons-m`, `digraph-sh`.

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
| `n` | take number, the file is `<n>.mp3` |
| `model` | which TTS model made it (used for filtering and licences) |
| `voice` | voice or reference used |
| `text` | the spelling the model was given. `kind: "ipa"` means it was typed as IPA between slashes (shown as `/ææ/`) |
| `kind` | `char` (letters as written), `spell` (plain spelling whose phonemes were checked) or `ipa` |
| `g2p` | the phonemes the model's text front end produced, when logged |
| `close` | 0 to 100 automatic similarity to a reference clip (a hint, not a verdict) |
| `top` | one of the 3 closest takes for that sound |

A sentence in `public/sentences/manifest.json`: `{ "id": "9d348dcf", "model": "Chatterbox", "text": "Say it with me: aw.", "tpl": "T4", "spell": "aw" }`, played from `sentences/<accent>/<sound-id>/<id>.mp3`.

### Adding new takes

1. Generate clips as mono mp3 (we used 64 kbps), trimmed of silence, with short fades, at about -18 LUFS so takes compare fairly.
2. Copy them into `public/voices/<uk|us>/<sound-id>/` as the next free number.
3. Add an entry per file to `public/voices/manifest.json` with at least `n`, `model`, `voice`, `text`, `kind`. Leave out `close` if you have no reference.
4. For carrier sentences, do the same in `public/sentences/` with a unique `id`.
5. Add the model and its licence to [AUDIO-LICENSES.md](AUDIO-LICENSES.md).
6. `npm run dev` and listen in Voice Check. New takes appear at the end of each sound.

To drop non-commercial models from a build, see [AUDIO-LICENSES.md](AUDIO-LICENSES.md#1-synthetic-clips-from-13-open-tts-models).

## Contributing

Listening reviews, new models and fixes are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Code: [MIT](LICENSE). Audio: depends on the model or source, see [AUDIO-LICENSES.md](AUDIO-LICENSES.md) and [NOTICE.md](NOTICE.md). Some synthetic clips (F5-TTS, Fish S2-Pro) are non-commercial only.

## Credits

Built by the Orenda Project team at Taleemabad, with the Kokoro, Chatterbox, Parler-TTS, F5-TTS, Higgs Audio, CosyVoice, IndexTTS2, Fish Audio, Zonos, StyleTTS2, Kyutai, VibeVoice and Dia2 teams' open models. Human teacher clips recorded by a Taleemabad staff member with permission. Jugnu letter sounds come from Rumi's FLN child reading check (Taleemabad). Built with React, Vite, Tailwind CSS, lucide-react and JSZip.
