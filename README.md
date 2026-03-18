# Vineet Sahoo Portfolio

A modern personal portfolio website built with plain HTML, CSS, and JavaScript.

## Overview

This project includes:

- Full-screen animated loader (2-second minimum display)
- Hero section with kinetic text animation
- About section with local profile image
- Animated skills ribbon section
- Project showcase with GitHub links
- Contact section with social links and footer
- Responsive layout for desktop and mobile

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```
portfolio design/
├── index.html
├── styles.css
├── script.js
├── Profile_Pic.jpeg
└── README.md
```

## Run Locally

No build step is required.

1. Open `index.html` directly in your browser.
2. For best live preview, run the project with a local static server (for example VS Code Live Server).

## Main Customization Points

### Personal details

Edit text and links in `index.html`:

- Name, about text, contact details
- Social links
- Project titles and GitHub URLs

### Theme colors

Edit variables in `styles.css` under `:root`:

- `--bg`
- `--text`
- `--muted`
- `--line`
- `--accent`

### Loader timing

Edit `minDisplayMs` in `script.js`.

## Notes

- The About image uses `Profile_Pic.jpeg` from the project root.
- Script is loaded via `script.js` in `index.html`.
