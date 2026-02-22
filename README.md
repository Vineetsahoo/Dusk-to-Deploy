# Creative Developer Portfolio

A modern, minimalist portfolio website built with TypeScript, featuring bold typography and kinetic motion.

## Features

-  Bold, minimalist design
-  Fully responsive
-  TypeScript for type-safe code
-  Custom cursor with blend modes
-  Smooth parallax scrolling effects
-  Entrance animations

## Tech Stack

- **TypeScript** - Type-safe JavaScript
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **Node.js** - Development environment

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

1. Build TypeScript files:
```bash
npm run build
```

2. Watch for changes (auto-compile):
```bash
npm run watch
```

3. Start development server:
```bash
npm start
```

## Project Structure

```
portfolio-design/
├── src/
│   └── script.ts          # TypeScript source
├── dist/
│   └── script.js          # Compiled JavaScript
├── index.html             # Main HTML file
├── styles.css             # Styles
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
└── README.md              # This file
```

## Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run watch` - Watch mode for development
- `npm start` - Start live server
- `npm run dev` - Watch and serve simultaneously

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --bg-color: #0a0a0a;
    --text-color: #ffffff;
    --text-muted: #888888;
}
```

### Typography
Font: Space Grotesk (imported from Google Fonts)

## License

MIT
