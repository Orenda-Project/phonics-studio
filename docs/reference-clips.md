# Loading your own reference clips

The **Reference course** source lets you hear any course or app's letter sounds inside every tab (Soundboard, Word Blender, Listen & Find), and compare them with our takes in Voice Check. The clips are yours: they stay in your browser, and are not part of this repository or the live site.

## Option 1: load them in the browser (works on the live site)

1. Put the course's letter-sound clips in one folder as `.mp3` files, named as in the table below.
2. Open the live site, go to **Voice Check**, press **Load comparison clips from my computer**, select all the files (Ctrl+A on a computer; on a phone, tap each file or use your file picker's Select all) and open them.
3. A green **Reference course** button appears next to each sound that has a clip. In the top bar, set **Sounds** to **Reference course** to use the clips everywhere.

The clips are saved in your browser (IndexedDB) so you load them once. Clearing site data removes them. A sound with no clip falls back to our own take.

## Option 2: serve them beside a local copy

Run the app locally (`npm run dev`) and copy the files to `public/rc/`. `.gitignore` keeps them out of git and `scripts/deploy-pages.sh` refuses to deploy them.

## File names

File names must match exactly (lower case, `.mp3`). Files with other names are ignored without a message. The app has 46 sounds; the table lists the 45 that have a reference file. The sound `aw-au` (aw / au) has none, so it always plays our own take.

| Sound id | Shown as | IPA | Reference file |
|---|---|---|---|
| `short-a` | a | /æ/ | `a-short.mp3` |
| `short-e` | e | /ɛ/ | `e-short.mp3` |
| `short-i` | i | /ɪ/ | `i-short.mp3` |
| `short-o` | o | /ɑː/ | `o-short.mp3` |
| `short-u` | u | /ʌ/ | `u-short.mp3` |
| `schwa` | ə (schwa) | /ə/ | `schwa.mp3` |
| `long-a` | ai / ay | /eɪ/ | `a-long.mp3` |
| `long-e` | ee / ea | /iː/ | `e-long.mp3` |
| `long-i` | igh / ie | /aɪ/ | `i-long.mp3` |
| `long-o` | oa / ow | /oʊ/ | `o-long.mp3` |
| `long-oo` | oo (long) | /uː/ | `oo-long.mp3` |
| `short-oo` | oo (short) | /ʊ/ | `oo-short.mp3` |
| `ow-ou` | ow / ou | /aʊ/ | `ow.mp3` |
| `oi-oy` | oi / oy | /ɔɪ/ | `oi.mp3` |
| `r-ar` | ar | /ɑːɹ/ | `ar.mp3` |
| `r-or` | or | /ɔːɹ/ | `or.mp3` |
| `r-er` | er / ir / ur | /ɜːɹ/ | `er.mp3` |
| `r-ear` | ear / eer | /ɪɹ/ | `ear.mp3` |
| `r-air` | air / are | /ɛɹ/ | `air.mp3` |
| `cons-f` | f | /f/ | `f.mp3` |
| `cons-h` | h | /h/ | `h.mp3` |
| `cons-l` | l | /l/ | `l.mp3` |
| `cons-m` | m | /m/ | `m.mp3` |
| `cons-n` | n | /n/ | `n.mp3` |
| `cons-r` | r | /ɹ/ | `r.mp3` |
| `cons-s` | s | /s/ | `s.mp3` |
| `cons-v` | v | /v/ | `v.mp3` |
| `cons-w` | w | /w/ | `w.mp3` |
| `cons-y` | y | /j/ | `y.mp3` |
| `cons-z` | z | /z/ | `z.mp3` |
| `stop-b` | b | /b/ | `b.mp3` |
| `stop-ck` | c / k | /k/ | `k.mp3` |
| `stop-d` | d | /d/ | `d.mp3` |
| `stop-g` | g | /ɡ/ | `g.mp3` |
| `stop-j` | j | /dʒ/ | `j.mp3` |
| `stop-p` | p | /p/ | `p.mp3` |
| `stop-t` | t | /t/ | `t.mp3` |
| `digraph-ch` | ch | /tʃ/ | `ch.mp3` |
| `digraph-sh` | sh | /ʃ/ | `sh.mp3` |
| `digraph-th-quiet` | th (quiet) | /θ/ | `th.mp3` |
| `digraph-th-voiced` | th (voiced) | /ð/ | `th_v.mp3` |
| `digraph-ng` | ng | /ŋ/ | `ng.mp3` |
| `digraph-zh` | zh | /ʒ/ | `zh.mp3` |
| `extra-qu` | qu (A–Z extra) | /kw/ | `qu.mp3` |
| `extra-x` | x (A–Z extra) | /ks/ | `x.mp3` |

The same loader also accepts the shipped comparison sets: `human-<sound id>.mp3` (Human teacher), `jugnu-<sound id>.mp3` (Jugnu) and `human-word-<word>.mp3` (words for the Word Blender).
