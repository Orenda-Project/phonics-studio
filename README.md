<h1 align="center">Phonics Studio</h1>

<p align="center">
  Hear the <b>sound</b> of a letter, not its name. An open-source workbench for teaching early reading,<br>
  and for checking whether synthetic voices say the sounds correctly.
</p>

<p align="center">
  <a href="https://orenda-project.github.io/phonics-studio/"><b>Open the live site</b></a> ·
  <a href="#what-the-tabs-do">Tabs</a> ·
  <a href="#run-it-locally">Run locally</a> ·
  <a href="docs/DATA.md#adding-new-takes">Add takes</a> ·
  <a href="https://github.com/Orenda-Project/phonics-studio/discussions">Discussions</a> ·
  <a href="AUDIO-LICENSES.md">Audio licences</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/code-MIT-blue.svg"></a>
  <a href="AUDIO-LICENSES.md"><img alt="Audio licences vary" src="https://img.shields.io/badge/audio-see%20AUDIO--LICENSES-orange.svg"></a>
  <a href="https://github.com/Orenda-Project/phonics-studio/releases"><img alt="Latest release" src="https://img.shields.io/github/v/release/Orenda-Project/phonics-studio?include_prereleases"></a>
  <img alt="React 19, Vite, TypeScript, Tailwind 4" src="https://img.shields.io/badge/React%2019%20%C2%B7%20Vite%20%C2%B7%20TypeScript%20%C2%B7%20Tailwind%204-444.svg">
</p>

<p align="center">
  <img src="docs/screenshots/soundboard.png" alt="The Soundboard tab: 46 sound tiles with example words" width="860">
</p>

## Why this exists

Children learn to read by hearing that the letter **m** says "mmm", not "em". In foundational literacy and numeracy (FLN) work, the audio of those letter sounds matters: if the recording says "muh" or "em", a child learns the wrong thing and a teacher cannot tell.

We built Phonics Studio to answer one question: **can open text-to-speech models produce correct letter sounds, and can a teacher judge them quickly?** It plays all 46 English sounds, lets a teacher blend them into words, and holds a review bench with about 3,100 takes (and about 2,400 carrier sentences) from 13 open TTS models, ElevenLabs, and voice conversion of a human teacher's clips by 7 models into 5 voices, for a teacher to mark right or wrong.

### What we found

1. In our review, the letter sounds used today in Rumi's FLN child reading check (Jugnu) are not all correct. You can hear them next to a human teacher in the **Sounds** picker and judge for yourself.
2. In our listening review, none of the 13 open TTS models, across about 2,800 takes in British and American voices, produced a fully correct set. Every take is in Voice Check, so you can repeat the review yourself.
3. Several models only work for a bare sound when it sits inside a carrier phrase such as "The word is cat", so we also generated full sentences ("The sound of this letter is mmm.").
4. The "closeness" score on each take is a cheap automatic measure. It saves time and is not a verdict. Nobody should trust it over their ear.
5. Our recommendation: **an intensive review by teachers, or human recordings.** Do not ship synthetic letter sounds unreviewed.

**Added 2026-12-11.** ElevenLabs takes (v3, Multilingual v2, and Flash v2 with an IPA `<phoneme>` tag; Alice for UK, Sarah for US). In a first British review, v3 got the vowels, the r-vowels and the stops b, d, g, p, t right, but failed most held consonants (f, h, l, n, r, s, v, z, j, ch, th, zh). For those we added a second route: the human teacher's own clip re-voiced into the same Alice voice with Seed-VC and Chatterbox VC, so the pronunciation is a real person's and only the voice changes. Filter Voice Check by those model names to hear them. A later round (2026-12-12) re-voiced the teacher's clips into five voices (Alice, and Kokoro Emma, Bella, George and Heart) with Praat, kNN-VC, OpenVoice v2 and CosyVoice3 VC. FreeVC, Vevo and RVC were also tried and dropped after listening.

The full write-up of the method and results is on the Orenda Tinkering blog: [Rumi's phonics sounds failed one listener's ear. 13 TTS models got 33 of 46 past it](https://orenda-project.github.io/tinkering-rnd/posts/phonics-voices-13-models/).

## What the tabs do

| Tab | What it is for |
|---|---|
| **Soundboard** | All 46 sounds as tiles, grouped (short vowels, long vowels, r-controlled, stretchy, bouncy, digraphs). Tap one to hear the pure sound, see the IPA, an example word and a mouth tip. Try a custom spelling for your browser's own voice, or download the MP3. |
| **Word Blender** | Tap each sound in a word, then blend them. Built-in levels plus a custom mode where you pick the sounds. |
| **Listen & Find** | A listening game: hear a sound, tap the matching tile. |
| **Teacher Audio Lab** | Fine-tune respellings for browser voices, copy W3C SSML `<phoneme>` tags, and export MP3s as a ZIP. Optional keys for ElevenLabs, Azure or Google voices are kept in your browser only. |
| **Voice Check** | The review bench. For each sound, every take from every model, with the model, voice and the spelling it was given. Press **Right** or **Wrong** (Wrong opens a comment box and a "better spelling" box), press **Use** to make the whole app play that take. Marks are saved in your browser only: press **Copy my review** and paste the text into a [review issue](https://github.com/Orenda-Project/phonics-studio/issues/new?template=take_review.yml) to share it. A green "Closest" tag shows the takes nearest a reference clip (a few sounds, such as `aw-au`, have none because there is no reference clip for them). Filter by model and accent. |
| **Sentences** | The same sounds inside full carrier sentences, from every model, so you can judge the sound in running speech. |

<p align="center">
  <img src="docs/screenshots/voice-check.png" alt="The Voice Check tab: takes per sound with model, spelling, Right, Wrong and Use buttons" width="860">
</p>

### The Sounds picker

The **Sounds** menu in the top bar chooses where every tab gets its audio:

| Option | Plays |
|---|---|
| **Our voices** | The takes marked with **Use** in Voice Check (take 1 of each sound until you press Use on another). |
| **Reference course** | Clips you load from your own computer. Not shipped. See [docs/reference-clips.md](docs/reference-clips.md). |
| **Human teacher** | Recordings by a Taleemabad staff member, shipped with permission. |
| **Jugnu now** | Letter sounds from Rumi's FLN child reading check, shipped for comparison. |

Human teacher and Jugnu each cover 23 of the 46 sounds (the short vowels, most consonants and stops; none of the long vowels, r-vowels or digraphs), and Reference course is empty until you load clips. When a source has no clip for a sound, our own take plays instead.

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
npm install
npm run dev          # http://localhost:3000
npm run lint         # type check
npm run build        # production build in dist/ (relative base, works on GitHub Pages)
npm run preview      # serve dist/ locally
```

If your npm reports a peer-dependency conflict, `npm install --legacy-peer-deps` also works.

To publish your own copy to GitHub Pages: `sh scripts/deploy-pages.sh`, then set Pages to deploy from the `gh-pages` branch.

## Data layout

Everything the app plays lives under `public/`, so there is no server. Voices are in `public/voices/`, carrier sentences in `public/sentences/`, and the shipped human teacher and Jugnu clips in `public/rc/`. The take format, manifest fields and the steps for adding new takes are in **[docs/DATA.md](docs/DATA.md)**.

## Our own phonics models (next step)

Phonics Studio compared 13 existing TTS models. We then trained our own two small models: a speaker that says the 47 isolated phonics sounds and a 3 MB listener that checks them. Both run in the browser. Research preview, not for commercial use.

- Try them: [Phonics Lab](https://orenda-project.github.io/tinkering-rnd/phonics-lab/)
- All links: [Open phonics models](https://orenda-project.github.io/tinkering-rnd/phonics-models/)
- Models: [huggingface.co/oyekamal/phonics-models](https://huggingface.co/oyekamal/phonics-models)
- Code: [phonics-model](https://github.com/Orenda-Project/phonics-model) (training) · [phonics-lab](https://github.com/Orenda-Project/phonics-lab) (browser app)
- Write-ups: [13 TTS models](https://orenda-project.github.io/tinkering-rnd/posts/phonics-voices-13-models/) · [our own tiny models](https://orenda-project.github.io/tinkering-rnd/posts/phonics-own-tiny-models/)

## Contributing

Listening reviews, new models and fixes are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Ask questions in [Discussions](https://github.com/Orenda-Project/phonics-studio/discussions); report security or leaked-audio problems privately as described in [SECURITY.md](SECURITY.md).

## Licence

Code: [MIT](LICENSE). Audio: depends on the model or source, see [AUDIO-LICENSES.md](AUDIO-LICENSES.md) and [NOTICE.md](NOTICE.md). Some synthetic clips (F5-TTS, Fish S2-Pro) are non-commercial only.

## Credits

Built by the Orenda Project team at Taleemabad, with the Kokoro, Chatterbox, Parler-TTS, F5-TTS, Higgs Audio, CosyVoice, IndexTTS2, Fish Audio, Zonos, StyleTTS2, Kyutai, VibeVoice and Dia2 teams' open models, Seed-VC (Plachtaa), kNN-VC, OpenVoice, CosyVoice and Praat/parselmouth for voice conversion, and ElevenLabs (elevenlabs.io) for the ElevenLabs takes. Human teacher clips recorded by a Taleemabad staff member with permission. Jugnu letter sounds come from Rumi's FLN child reading check (Taleemabad). Built with React, Vite, Tailwind CSS, lucide-react and JSZip.
