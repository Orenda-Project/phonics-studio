# Contributing

Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

Thanks for helping. The most useful contributions are **listening reviews** (which takes are right or wrong) and **new takes** from more models, voices or languages. Code fixes are welcome too.

## Quick start

```bash
git clone https://github.com/Orenda-Project/phonics-studio.git
cd phonics-studio
npm install
npm run dev        # http://localhost:3000
npm run lint       # type check, must pass
npm run build      # production build into dist/
```

## Pull requests

1. Open an issue first for anything bigger than a bug fix.
2. Keep a PR to one thing. Run `npm run lint` and `npm run build`.
3. Check the layout at 360x640, 412x915 and a wide desktop. Phones and tablets are the main users.
4. UI text must be plain and kind: the readers are teachers.

## Adding takes

See [docs/DATA.md](docs/DATA.md) for the full steps. In short: put the mp3 under `public/voices/<uk|us>/<sound-id>/<n>.mp3` (or `public/sentences/...`) and add a matching entry with the model name to the manifest. Do not send audio from a model whose licence forbids redistribution, and add the model to [AUDIO-LICENSES.md](AUDIO-LICENSES.md) in the same PR.

## Never commit

- Clips from a commercial course or app (anything in `public/rc/` that is not `human-*` or `jugnu-*`). The deploy script refuses them.
- API keys. Keys typed into Audio Settings stay in the browser's local storage only.

## Licence

By contributing you agree that your code is MIT-licensed, and that audio you add can be shared under the terms you state in AUDIO-LICENSES.md.
