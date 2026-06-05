# AI Dungeon Architect — Project Rules

## File naming conventions

| Type | Pattern | Example |
|---|---|---|
| Zustand slice | `<name>.slice.ts` | `player.slice.ts` |
| React component | `PascalCase.tsx` | `ExplorationPanel.tsx` |
| Lib / utility | `camelCase.ts` | `i18n.ts`, `copilot-actions.ts` |

New Zustand slices go in `src/lib/store/slices/<name>/` with three files:
- `<name>.slice.ts` — the `StateCreator` implementation
- `types.ts` — the slice interface
- `index.ts` — barrel re-export of both

The combined `GameState` type lives in `src/lib/store/types.ts`.
The store is created and exported from `src/lib/store/index.ts`.
