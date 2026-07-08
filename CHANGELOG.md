# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added
- Initial project setup with TypeScript compilation
- Chord pattern definitions (`CHORD_PATTERNS`) — triads, 7th, 9th, 11th, 13th, suspended, altered, and extended chords
- Scale pattern definitions (`SCALE_PATTERNS`) — major/minor modes, pentatonic, blues, harmonic, melodic, whole-tone, diminished, augmented, and exotic scales
- Neck configuration (`neckConfig`) — standard tuning (E A D G B E), 24 frets, 6 strings, chromatic notes, marker positions
- Barrel export via `src/index.ts`
- Jest test suite with snapshot testing

## [1.0.2] — 2026-07-01

### Changed
- Published as `guitar-neck-shared` npm package
- Consistent version consumed by `guitar-neck-ui`, `guitar-toolbox`, and `music-theory-api`

## [1.0.0] — 2026-06-01

### Added
- Initial release of shared types and configuration