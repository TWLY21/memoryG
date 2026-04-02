# Memory Match Arena (React + Tailwind)

A modern and polished memory card game built with React, JavaScript, and Tailwind CSS.

## Features

- Responsive card grid with smooth 3D flip animation
- Easy / Medium / Hard difficulty modes
  - Easy: 8 cards (4 pairs)
  - Medium: 12 cards (6 pairs)
  - Hard: 16 cards (8 pairs)
- Proper memory game logic:
  - only 2 cards can be flipped at once
  - matching pairs stay revealed
  - mismatches flip back after delay
  - clicks are locked during mismatch delay
- Game stats:
  - move counter
  - live timer (starts on first move)
  - matched-pair completion detection
- Win modal with final results and replay action
- Restart/New Game button resets full state
- Best score per difficulty saved in `localStorage`
- Optional dark mode toggle
- Optional sound effects toggle

## Tech Stack

- React
- Tailwind CSS
- JavaScript
- Vite

## Project Structure

```text
memory-card-game/
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
  src/
    main.jsx
    App.jsx
    index.css
    data/
      cardData.js
    components/
      GameBoard.jsx
      MemoryCard.jsx
      ScorePanel.jsx
      WinModal.jsx
```

## How to Run

```bash
cd "C:\Users\User\Projects\memory-card-game"
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Notes

- No backend is required.
- The game is fully frontend and runs immediately after install.
