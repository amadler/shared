# guitar-neck-shared — Agent Instructions

Agent instructions for the `guitar-neck-shared` workspace.

## Scope
- Applies to the shared models and configuration library consumed by `guitar-neck-ui`, `guitar-toolbox`, and `music-theory-api`.
- All canonical data definitions live here; edit this repo first when changing shared types.

## Project Snapshot
- **Runtime:** Node.js (npm workspace)
- **Language:** TypeScript
- **Build:** `npm run build` (compiles `src/` → `dist/` via `tsc`)
- **Tests:** Jest (`npm test`)
- **Package name:** `guitar-neck-shared` (published to npm, also consumed locally via `file:../shared`)

## Key Commands
- Install deps: `npm install`
- Build: `npm run build`
- Test: `npm test`
- Prepare (build on install): `npm run prepare`

## Architecture / Project Map
```
src/
  index.ts                     # barrel export — re-exports all models
  models/
    chordTypes.ts              # CHORD_PATTERNS — chord interval definitions
    scaleTypes.ts              # SCALE_PATTERNS — scale interval definitions
    neckConfig.ts              # neckConfig — guitar tuning, frets, chromatic notes
```

### Exports (from [`src/index.ts`](src/index.ts))
Everything is re-exported via barrel:
- `CHORD_PATTERNS`, `ChordPattern`, `ChordType` — chord models
- `SCALE_PATTERNS`, `ScalePattern`, `ScaleType` — scale models
- `neckConfig`, `GuitarString`, `NeckConfig` — guitar configuration

## Conventions
- Keep changes backward-compatible — consumers depend on stable type shapes.
- When adding a new scale/chord pattern, ensure intervals sum to exactly 12 semitones (octave invariant enforced by `music-theory-api`).
- Update the barrel export in [`src/index.ts`](src/index.ts) when adding new model files.
- Run `npm test` before committing to avoid breaking downstream consumers.
- Maintain semantic versioning — breaking type changes require a major version bump.

## Git Workflow
- **Never commit directly to `master`** — always create a feature/fix branch first.
- Branch naming: `fix/<short-description>` for bug fixes, `feat/<short-description>` for new features.
- After committing on the branch, ask the user for merge approval before merging to `master`.
- Squash-merge is preferred to keep history clean.

## Documentation Consistency Validation
When updating or reviewing `.md` documentation files, derive a validation checklist from the following template and verify every item:

```
Documentation consistency — checklist template:
- [ ] Nazwy modeli (CHORD_PATTERNS, SCALE_PATTERNS, neckConfig) są takie same we wszystkich .md
- [ ] apiUrl (http://localhost:3000) jest spójny we wszystkich plikach ekosystemu
- [ ] Ścieżki do plików (src/models/...) faktycznie istnieją w repozytorium
- [ ] Wersja package.json (guitar-neck-shared) jest zgodna z zależnościami w innych repo
- [ ] BACKLOG.md statusy są zgodne z resztą dokumentów
- [ ] Żaden .md nie zawiera starych/nieaktualnych nazw modeli
```

Before committing documentation changes, run through all 6 checks. If a check fails, fix the inconsistency before merge.

## High-Value Paths
- Barrel export: [`src/index.ts`](src/index.ts)
- Chord patterns: [`src/models/chordTypes.ts`](src/models/chordTypes.ts)
- Scale patterns: [`src/models/scaleTypes.ts`](src/models/scaleTypes.ts)
- Neck configuration: [`src/models/neckConfig.ts`](src/models/neckConfig.ts)
