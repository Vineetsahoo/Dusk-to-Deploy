<div align="center">
  <img src="public/favicon.svg" alt="VS logo" width="96" height="96">
  <h1>Dusk to Deploy</h1>
  <p><strong>One page, one day at a lake.</strong><br>The portfolio of Vineet Sahoo, full-stack developer and DevOps engineer, with a QR business card you can keep on your phone.</p>
  <p>
    <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-0B1220">
    <img alt="Plain JavaScript, no framework" src="https://img.shields.io/badge/JavaScript-no_framework-0B1220">
    <img alt="GSAP 3" src="https://img.shields.io/badge/GSAP-3-0B1220">
    <img alt="WebGL" src="https://img.shields.io/badge/WebGL-live_scene-0B1220">
    <img alt="Installable web app" src="https://img.shields.io/badge/PWA-installable-F2A93B">
  </p>
  <p>
    <a href="https://vineetsahoo.vercel.app">Live site</a> |
    <a href="https://vineetsahoo.vercel.app/card">Business card</a> |
    <a href="#whats-on-the-page">What's on the page</a> |
    <a href="#run-it-on-your-computer">Run it</a> |
    <a href="DESIGN.md">Design notes</a>
  </p>
</div>

![The top of the page: "Vineet Sahoo" beside a gold chronograph, over a lake at dusk](docs/images/landing.webp)

## Why it looks like this

I build web apps, then the pipelines, security checks and monitoring that keep them running. That work is hard to see in a list of skills, so the page shows it:

- Scrolling moves the clock. The sky, water and light change from dusk to night, sunrise, midday and back.
- How I work is told as one night with a deploy in it. A sheet of paper is folded into a plane, and pressing **Ship** sends it off.
- The tools are stops on a transit map, so you can see where each one sits between writing code and running it.

## Screenshots

| Process | Projects |
|---|---|
| ![22:30 in the deploy story: a sheet of notes half folded into a paper plane, above two rows of runway lights](docs/images/process.webp) | ![A project folder open on Mora AI, with its picture and links](docs/images/projects.webp) |
| **About** | **Record** |
| ![A polaroid of Vineet with hand-drawn doodles, beside a short introduction](docs/images/about.webp) | ![A record player with six album sleeves around it, one for each award, certification and training](docs/images/record.webp) |
| **Toolkit** | **Menu** |
| ![Fourteen tools drawn as stops on a transit map](docs/images/toolkit.webp) | ![The full-screen menu: large stacked section names, with About lit in amber and its picture in brackets](docs/images/menu.webp) |

![Both sides of the card: a cartoon of Vineet, and a QR code in a speech bubble](docs/images/card.webp)

<p align="center">
  <img src="docs/images/phone-home.webp" alt="The top of the page on a phone" width="30%">
  <img src="docs/images/phone-projects.webp" alt="A project folder on a phone" width="30%">
  <img src="docs/images/phone-card.webp" alt="The QR business card on a phone" width="30%">
</p>

## What's on the page

| Part | What you get |
|---|---|
| **Projects** | Folders that stack as you scroll, each with pictures, the live site and the code |
| **Process** | One night and one deploy, told with a sheet of paper that folds into a plane as you scroll. **Ship** and **Roll back** both work |
| **About** | A polaroid you can turn over, with doodles that draw themselves |
| **Toolkit** | Fourteen tools on four lines. Point at one to see what I use it for and where |
| **Record** | A record player with an album for the award and each certification and training. Pick a sleeve to play it, with sound if you want it |
| **Menu** | The round button is a small sunset. Its outer ring fills as you read down the page. Open it to scroll, tap or use the arrow keys through the sections |
| **Business card** | A two-sided card at `/card`. Tap to flip it, share it, or save it as a picture |
| **Installable** | The portfolio and the card each get their own icon, and both open offline |
| **For everyone** | With reduced motion switched on, every scene is laid out still with all its text |

### Projects shown

| Project | Live | Code |
|---|---|---|
| Mora AI | [Open](https://mora-ai-ten.vercel.app) | [Mora-AI](https://github.com/Vineetsahoo/Mora-AI) |
| PassVault | [Open](https://passvault-liard.vercel.app) | [Passvault](https://github.com/Vineetsahoo/Passvault) |
| CollabTask | [Open](https://collab-task-two.vercel.app) | [CollabTask](https://github.com/Vineetsahoo/CollabTask) |
| GhostCred | [Open](https://ghostcred-site.vercel.app) | [GhostCred](https://github.com/Vineetsahoo/GhostCred) |

## Put it on your phone

1. Open [the portfolio](https://vineetsahoo.vercel.app) or [the card](https://vineetsahoo.vercel.app/card) on your phone.
2. **Android, in Chrome:** open the menu and choose **Add to Home screen**, then **Install**.
   **iPhone, in Safari:** tap **Share**, then **Add to Home Screen**.
3. On Android, hold the portfolio's icon to jump straight to **Show my QR**.

For a QR code on the home screen itself, tap **Save widget** on the card page and use that picture in a photo widget.

## Built with

| Part | Tools |
|---|---|
| Pages | HTML, CSS and JavaScript, built by Vite |
| Motion | GSAP, Lenis |
| Lake | One WebGL shader behind the whole page |
| Type | Space Grotesk, Instrument Serif, JetBrains Mono, Covered By Your Grace, Anton, Londrina Solid |
| Offline | A hand-written service worker |
| Hosting | Vercel |

```mermaid
flowchart LR
  G[Push to main] --> V[Vercel runs the build]
  V --> P["/ : portfolio"]
  V --> C["/card : business card"]
  V --> S["sw.js : list of files to keep"]
  S -.->|saved for offline| P
  S -.->|saved for offline| C
```

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or later.

```sh
git clone https://github.com/Vineetsahoo/Dusk-to-Deploy.git
cd Dusk-to-Deploy
npm install
npm run dev         # open the address it prints, and add /card for the card
```

To check the finished version, including offline use:

```sh
npm run build       # writes the site to dist
npm run preview
```

There are no settings, keys or database.

## Put it online

Import the repository in Vercel and keep the defaults. [`vercel.json`](vercel.json) sets the build and the `/card` address. After that, every push to `main` updates the site.

If you use another address, change it in `index.html` and `card.html`. The QR code is drawn for `vineetsahoo.vercel.app`, so it needs replacing too, in `card.html`, `public/img/card.png` and `public/img/widget.png`.

## Where things are

| File or folder | What's in it |
|---|---|
| `index.html`, `src/main.js`, `src/style.css`, `src/scenes.css` | The portfolio |
| `src/world.js` | The lake and its light |
| `src/loader.js` | The opening scene |
| `src/night.js`, `src/paper.js` | The deploy story and its folding paper |
| `src/about.js`, `src/route.js` | The About scene and the toolkit map |
| `src/record.js`, `src/covers.js` | The record player and its album covers |
| `src/menu.js`, `src/menu.css` | The round button and the full-screen menu |
| `src/watch.js` | The chronograph |
| `card.html`, `src/card.js`, `src/card.css` | The business card |
| `src/sw.js`, `vite.config.js` | Offline use, and the build that fills in its file list |
| `public` | Pictures, icons and the two install files |
| `docs/images` | The images on this page |
| `DESIGN.md` | Colours, type and how each scene works |
| `old-site`, `public/New-One` | Earlier versions. The second is still at [`/New-One/`](https://vineetsahoo.vercel.app/New-One/) |

## Contact

[LinkedIn](https://www.linkedin.com/in/vineet-sahoo-81b022311/) | [GitHub](https://github.com/Vineetsahoo) | [Contact section](https://vineetsahoo.vercel.app/#contact)

© 2026 Vineet Sahoo
