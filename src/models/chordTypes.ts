export interface ChordPattern {
  name: string;
  intervals: number[];
}

export const CHORD_PATTERNS: ReadonlyArray<ChordPattern> = [
  {
    name: "major",
    intervals: [4, 3]
  },
  {
    name: "minor",
    intervals: [3, 4]
  },
  {
    name: "diminished",
    intervals: [3, 3]
  },
  {
    name: "augmented",
    intervals: [4, 4]
  },
  {
    name: "dominant-7th",
    intervals: [4, 3, 3]
  },
  {
    name: "major-7th",
    intervals: [4, 3, 4]
  },
  {
    name: "minor-7th",
    intervals: [3, 4, 3]
  },
  {
    name: "half-diminished-7th",
    intervals: [3, 3, 4]
  },
  {
    name: "diminished-7th",
    intervals: [3, 3, 3]
  },
  {
    name: "9",
    intervals: [4, 3, 3, 4]
  },
  {
    name: "minor-9",
    intervals: [3, 4, 3, 4]
  },
  {
    name: "major-9",
    intervals: [4, 3, 4, 3]
  },
  {
    name: "11",
    intervals: [4, 3, 3, 4, 3]
  },
  {
    name: "minor-11",
    intervals: [3, 4, 3, 4, 3]
  },
  {
    name: "13",
    intervals: [4, 3, 3, 4, 3, 4]
  },
  {
    name: "minor-13",
    intervals: [3, 4, 3, 4, 3, 4]
  },
  {
    name: "sus2",
    intervals: [2, 5]
  },
  {
    name: "sus4",
    intervals: [5, 2]
  },
  {
    name: "add9",
    intervals: [4, 3, 7]
  },
  {
    name: "add11",
    intervals: [4, 3, 10]
  },
  {
    name: "add13",
    intervals: [4, 3, 14]
  },
  {
    name: "7♭5",
    intervals: [4, 2, 4]
  },
  {
    name: "7♯5",
    intervals: [4, 4, 2]
  },
  {
    name: "7♭9",
    intervals: [4, 3, 3, 3]
  },
  {
    name: "7♯9",
    intervals: [4, 3, 3, 5]
  },
  {
    name: "5",
    intervals: [7]
  }
];
