import { CHORD_PATTERNS } from '../src/models/chordTypes';

describe('CHORD_PATTERNS', () => {
  it('should not be empty', () => {
    expect(CHORD_PATTERNS.length).toBeGreaterThan(0);
  });

  it.each(CHORD_PATTERNS)('$name intervals must be positive and within range', ({ name, intervals }) => {
    for (const interval of intervals) {
      expect(interval).toBeGreaterThan(0);
      expect(interval).toBeLessThanOrEqual(14);
    }
  });

  it('should have no duplicate names', () => {
    const names = CHORD_PATTERNS.map((c) => c.name);
    const unique = new Set(names);
    expect(unique.size).toBe(names.length);
  });

  it('should match snapshot', () => {
    expect(CHORD_PATTERNS).toMatchSnapshot();
  });
});
