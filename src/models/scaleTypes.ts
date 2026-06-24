export interface ScalePattern {
  name: string;
  intervals: number[];
}

export const SCALE_PATTERNS: ReadonlyArray<ScalePattern> = [
  {
    name: "major",
    intervals: [2, 2, 1, 2, 2, 2, 1]
  },
  {
    name: "dorian",
    intervals: [2, 1, 2, 2, 2, 1, 2]
  },
  {
    name: "phrygian",
    intervals: [1, 2, 2, 2, 1, 2, 2]
  },
  {
    name: "lydian",
    intervals: [2, 2, 2, 1, 2, 2, 1]
  },
  {
    name: "mixolydian",
    intervals: [2, 2, 1, 2, 2, 1, 2]
  },
  {
    name: "minor",
    intervals: [2, 1, 2, 2, 1, 2, 2]
  },
  {
    name: "locrian",
    intervals: [1, 2, 2, 1, 2, 2, 2]
  },
  {
    name: "major-pentatonic",
    intervals: [2, 2, 3, 2, 3]
  },
  {
    name: "minor-pentatonic",
    intervals: [3, 2, 2, 3, 2]
  },
  {
    name: "blues-scale",
    intervals: [3, 2, 1, 1, 3, 2]
  },
  {
    name: "harmonic-minor",
    intervals: [2, 1, 2, 2, 1, 3, 1]
  },
  {
    name: "harmonic-major",
    intervals: [2, 2, 1, 2, 1, 3, 1]
  },
  {
    name: "melodic-minor-ascending",
    intervals: [2, 1, 2, 2, 2, 2, 1]
  },
  {
    name: "melodic-minor-descending",
    intervals: [2, 1, 2, 2, 1, 2, 2]
  },
  {
    name: "whole-tone",
    intervals: [2, 2, 2, 2, 2, 2]
  },
  {
    name: "diminished-scale",
    intervals: [2, 1, 2, 1, 2, 1, 2, 1]
  },
  {
    name: "augmented-scale",
    intervals: [3, 1, 3, 1, 3, 1]
  },
  {
    name: "hungarian-minor",
    intervals: [2, 1, 3, 1, 1, 3, 1]
  },
  {
    name: "phrygian-dominant",
    intervals: [1, 3, 1, 2, 1, 2, 2]
  },
  {
    name: "neapolitan-major",
    intervals: [1, 2, 2, 2, 2, 2, 1]
  },
  {
    name: "neapolitan-minor",
    intervals: [1, 2, 2, 2, 1, 3, 1]
  },
  {
    name: "persian-scale",
    intervals: [1, 3, 1, 1, 2, 3, 1]
  },
  {
    name: "byzantine-scale",
    intervals: [1, 3, 1, 2, 1, 3, 1]
  },
  {
    name: "arabic-scale",
    intervals: [2, 1, 3, 1, 1, 2, 2]
  },
  {
    name: "japanese-scale",
    intervals: [1, 4, 2, 1, 4]
  },
  {
    name: "flamenco-scale",
    intervals: [1, 3, 1, 2, 1, 2, 2]
  },
  {
    name: "chromatic-scale",
    intervals: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
  },
  {
    name: "enigmatic-scale",
    intervals: [1, 3, 2, 2, 2, 1, 1]
  },
  {
    name: "tritone-scale",
    intervals: [1, 3, 1, 3, 1, 3]
  },
  // {
  //   name: 'custom_metal_riff',
  //   intervals: [2, 1, 2, 1, 1, 2, 1], // BUG: intervals sum to 10, not 12
  // }
];
