# Presenter

A tiny, offline slide presenter. Point it at a folder of images and videos,
list them in `config.js`, and step through with a click or the keyboard.
No server, no build step, no dependencies — open the file and it runs.

## Run

Double-click `index.html`. That's it. (Or serve the folder:
`python -m http.server 8000`, then open `http://localhost:8000`.)

## Set the slides

Edit `config.js` — the order of the list is the play order. Drop your files in
`media/` and reference them:

```js
const SLIDES = [
  "media/intro.jpg",            // type is auto-detected from the extension
  "media/photo.png",
  { src: "media/clip.mp4", type: "video", loop: false, muted: true, autoplay: true },
];
```

Video options (all optional): `loop`, `muted` (default `true`, needed for
autoplay), `autoplay` (default `true`). Use **forward slashes** in paths.

## Controls

| Action | Keyboard | Mouse |
| --- | --- | --- |
| Next | `→` / `Space` / `End`(last) | click the slide, or **Next** |
| Previous | `←` / `Home`(first) | **Prev** |
| Fullscreen | `F` | |
| Hide/show controls | `H` | |

## Supported media

- Images: `.jpg` `.jpeg` `.png` `.gif` `.webp` `.svg`
- Videos: `.mp4` `.webm` `.mov` `.m4v` `.ogv`

## Portable

Everything is referenced by relative path, so zipping the `webpresent` folder
and extracting it anywhere — any directory, any drive — works. Keep
`index.html`, `config.js`, and `media/` together, and keep using forward
slashes in `config.js`.

The `media/sample-*` files are placeholders so it runs out of the box — delete
them and use your own.

## AI Disclosure

This module's creation was assisted with a local AI model (ornith-ai/Ornith-1.5-122B-GGUF Q8_0) and Hermes Agent running on my in-house business systems. Code was manually reviewed and tested by me.
