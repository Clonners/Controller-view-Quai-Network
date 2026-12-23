# Kataribe Panel

The public dashboard of the Quai Network market and of the Kataribe node: **[panel.kataribe.org](https://panel.kataribe.org)**.

Every number is explained in plain words: tap it and a small being made of text comes over and says what it means, where it
comes from and how old it is.

## Today

- What 1 Qi is worth in Quai and in dollars, and how it moved.
- What you would get if you exchanged Qi or Quai now, and what the network gives compared with the market.
- How the network is running, the Kataribe mining node, your own node, and any single miner.
- A recorded voice, and six languages: Spanish, English, Portuguese, Russian, Japanese and Chinese.
- It can be installed as an app from the browser.

The page only reads public data. It never asks for keys, signs or moves funds, and no AI runs when you visit it: the
sentences are built in your browser from the data.

## What comes next

- Changes to the drawing and the voice come from one shared Kataribe standard, so every Kataribe page looks and speaks alike.

## Files

| path | what |
|---|---|
| `_panel/` | the sources of the page, and the script that puts them together |
| `index.html` | the page |
| `lengua/`, `letra/`, `fonts/` | voice data for three languages, the letters and their licenses |
| `voz/` | the recorded voice |
| `app/`, `sw.js`, `site.webmanifest`, `brand/` | the installable app and the brand |
| `pagina*.txt` | the same page as plain text, one per language |
| `_estandar/` | what comes from the shared standard (colors, letters, pieces), its fingerprints, and the check that compares them |

`main` is what is published, through GitHub Pages.

- `index.html` and `pagina*.txt` are generated. Edit `_panel/` and run `node _panel/armar.mjs`; the repository check fails if they differ.
- The files listed in `_estandar/huellas.sha256` come from the shared standard. Do not edit them here.
