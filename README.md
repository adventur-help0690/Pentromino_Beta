# Endless Tetris

A single-player, browser-based Tetris game built with HTML canvas and vanilla JavaScript.

## Run

Open `index.html` in a modern desktop browser, or serve this directory with a static file server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Gameplay

- Endless classic gameplay with score, lines, elapsed time, and levels
- Seven-bag pieces, hold, five-piece preview, ghost piece, and SRS rotation
- T-spins, combos, back-to-back clears, perfect-clear feedback, and animated action text
- Adjustable DAS, ARR, soft-drop speed, and keybindings
- Display and appearance settings, including custom piece sprites and background images
- Settings are stored locally in the browser; the game requires no account or network service

## Controls

| Action | Key |
|---|---|
| Move left / right | Left / Right Arrow |
| Soft drop | Down Arrow |
| Rotate clockwise | Up Arrow or X |
| Rotate 180 degrees | A |
| Rotate counterclockwise | Z |
| Hard drop | Space |
| Hold piece | C or Shift |

Use the settings button to adjust handling, display, keybindings, and appearance. Settings are saved in browser storage.
