# guitar-neck-shared

Shared TypeScript types and configuration for the Guitar Neck App. This package is a library consumed by other parts of the Guitar Neck App (e.g. frontend, backend) to ensure consistent data models across the entire project.

## What it contains

- **Chord types** (`chordTypes.ts`) — Definitions for chord patterns (intervals) covering triads, 7th, 9th, 11th, 13th chords, suspended, altered, and extended chord variations.
- **Scale types** (`scaleTypes.ts`) — Definitions for scale patterns including major/minor modes, pentatonic, blues, harmonic minor/major, melodic minor, whole-tone, diminished, augmented, and exotic scales (Hungarian minor, Persian, Byzantine, Arabic, etc.).
- **Neck config** (`neckConfig.ts`) — Default guitar neck configuration: standard tuning (E A D G B E), 24 frets, 6 strings, chromatic note names, and marked fret positions (dots and double-dots).

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later recommended)
- npm

### Install dependencies

```bash
npm install
```

### Build

Compiles TypeScript to JavaScript into the `dist/` folder:

```bash
npm run build
```

The compiled output includes `.js` files and `.d.ts` type declaration files, ready to be consumed by other packages.

## Usage in another package

Reference this package locally in another package's `package.json`:

```json
"dependencies": {
  "guitar-neck-shared": "file:../shared"
}
```

Then import from it:

```ts
import { CHORD_PATTERNS, SCALE_PATTERNS, neckConfig } from 'guitar-neck-shared';
```

## Project structure

```
src/
  index.ts              # Re-exports all models
  models/
    chordTypes.ts       # ChordPattern interface and CHORD_PATTERNS array
    scaleTypes.ts       # ScalePattern interface and SCALE_PATTERNS array
    neckConfig.ts       # NeckConfig interface and default neckConfig object
```
