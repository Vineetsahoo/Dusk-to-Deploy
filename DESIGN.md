# Design: one night, one deploy

**Idea.** The page is a day at a lake. A single live scene (`world.js`) sits behind everything, and scrolling moves the clock: dusk at the hero, night through Process, sunrise, morning, midday, golden hour, dusk at the record, night again at Contact. All depth and colour come from that one place.

**Colour.** Ink `#0B1220`, bone `#EDEBE4`, amber `#F2A93B`, butter `#FFD27A`, copper `#C8651F`, blue `#7FB2F0`, ice `#9CC6F5`. Amber is the light source: lamps, windows, pulse, medal, sun.

**Type.** Space Grotesk (headings, body), Instrument Serif (quotes, captions, one accent word per heading), JetBrains Mono (data), Covered By Your Grace (handwriting in About), Anton (loader only).

**Scenes**
- `loader.js`: about 2.6 seconds. A meadow in the hero's own dusk colours, a small monitor that boots, then its VS logo grows off the glass and flies into the nav bar. Any click, key or scroll jumps to the logo.
- `night.js`, `paper.js`: Process is one sheet of paper through one night. Scrolling folds it into a plane, passing tests light the runway, and Ship and Roll back scroll the plane out and back.
- `about.js`: a polaroid that turns over, a cartoon sticker you can drag, and ink doodles that draw themselves.
- `route.js`: the toolkit as a still transit map. Four lines, fourteen stops; pointing at one names its job and projects. On phones it is one vertical line.
- `record.js`, `covers.js`: a record player in the middle with six album sleeves around it, one for the award and each certification and training. Sound is off until asked for.
- Folders: pin under the header and stack at every size; `--seat` is the pin position, `--gap` the scroll between them.
- `menu.js`, `menu.css`: the button is a sunset, an amber sun with copper and rust bands on navy. The outer ring is reading progress; the inner two turn with scroll speed. Opening it grows the sunset over the screen and cools it into the stacked menu.
- `watch.js`: the chronograph.

**Performance.** Noise is a texture, ridgelines are computed per column, hidden pixels are skipped, and the backdrop lowers its own resolution if a machine falls behind.

**Reduced motion.** No loader, pinning or parallax. Every scene is laid out still, with all text visible.

**Business card (`/card`).** Two sides in a hand-drawn style: the cartoon with tools on strings, and the cartoon saying the QR code. Londrina Solid, cream `#F8EED6`, amber, navy, ink outlines. The QR side opens first. `img/card.png` and `img/widget.png` are the pictures people save.

**Installable.** `site.webmanifest` and `card.webmanifest` install separately. `vite.config.js` writes `sw.js` with the list of files both pages need offline.
