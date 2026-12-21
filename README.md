# Kataribe Panel

The public dashboard of the Quai Network market and of the Kataribe node: **[panel.kataribe.org](https://panel.kataribe.org)**.

A small being made of text lives on the page and tells you, in plain words, what the numbers say. Everything you see is a
character in a grid.

## Today

- What 1 Qi is worth in Quai and in dollars, and how it moved.
- What you would get if you sold Qi now, and what the network gives compared with the market.
- How the network is running, and the Kataribe mining node.
- A calculator, a recorded voice, and six languages: Spanish, English, Portuguese, Russian, Japanese and Chinese.
- It can be installed as an app from the browser.

The page only reads public data. It never asks for keys, signs or moves funds, and no AI runs when you visit it: the
sentences are built in your browser from the data.

## What comes next

- Changes to the drawing and the voice come from one shared Kataribe standard, so every Kataribe page looks and speaks alike.

## Files

| path | what |
|---|---|
| `index.html`, `grabado.js` | the page and a recorded sample of the chain data |
| `lengua/`, `letra/`, `fonts/` | languages and letters |
| `voz/` | the recorded voice |
| `app/`, `sw.js`, `site.webmanifest`, `brand/` | the installable app and the brand |
| `pagina*.txt` | the same page as plain text, one per language |

`main` is what is published, through GitHub Pages. The page files are generated from the shared standard: do not edit them by hand.
