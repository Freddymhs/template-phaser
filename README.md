# template-phaser

Vite + Phaser 3 + TypeScript — game dev template.

## Stack

| Layer       | Tool                  |
| ----------- | --------------------- |
| Bundler     | Vite 8                |
| Game engine | Phaser 3.90           |
| Language    | TypeScript 6 (strict) |
| Testing     | Vitest + happy-dom    |
| E2E         | Playwright            |
| Lint        | ESLint 10 + Prettier  |
| Git hooks   | Husky + commitlint    |

## Scripts

```bash
npm install           # Install deps
npm run dev          # Dev server (http://localhost:5173)
npm run build        # Production build → dist/
npm run preview      # Preview production build
npm run lint         # ESLint
npm run lint:fix     # ESLint + auto-fix
npm run format       # Prettier write
npm run format:check # Prettier check
npm run type-check   # tsc -b
npm run test         # Vitest (watch)
npm run test:run     # Vitest (single run)
npm run test:e2e     # Playwright
```

## Structure

```
src/
├── main.ts                    # Bootstrap entry
├── game/
│   ├── main.ts               # Phaser.Game instance
│   ├── config/
│   │   ├── GameConfig.ts    # Phaser config (type-safe)
│   │   ├── ScaleConfig.ts   # Scale/FIT settings
│   │   └── constants.ts     # WIDTH, HEIGHT, ASSETS_PATH
│   ├── scenes/
│   │   ├── BootScene.ts    # First scene → starts Preload
│   │   ├── PreloadScene.ts  # Asset loading
│   │   ├── MenuScene.ts    # Main menu
│   │   └── GameScene.ts    # Main gameplay
│   ├── entities/
│   │   └── Player.ts       # Player entity (composition)
│   ├── systems/
│   │   ├── InputManager.ts # Keyboard input
│   │   └── AudioManager.ts # SFX management
│   └── data/
│       └── types.ts        # Shared types/enums
└── tests/
    ├── setup.ts            # happy-dom + testing-library setup
    └── systems/            # Unit tests for pure TS logic
e2e/
└── home.spec.ts           # Canvas smoke test
```

## Phaser + TypeScript notes

- Phaser 3.90 ships built-in TypeScript definitions — no extra `@types/phaser` needed
- Scenes use `phaser` import for types; `Phaser.Scene` base class provides `this.add`, `this.scene`, `this.input`
- Player movement via `InputManager` wrapping `Phaser.Input.Keyboard.CursorKeys`
- Asset loading in `PreloadScene.preload()` — add `this.load.image()` calls there

## CI

GitHub Actions pipeline: `type-check → lint → format:check → test:run → build → test:e2e`

## Usage

```bash
# Clone as new project
cp -r template-phaser my-game
cd my-game
npm install
npm run dev
```
