import { SCALE_PATTERNS } from '../src/models/scaleTypes';

describe('SCALE_PATTERNS', () => {
  it('should not be empty', () => {
    expect(SCALE_PATTERNS.length).toBeGreaterThan(0);
  });

  it.each(SCALE_PATTERNS)('$name intervals must sum to 12', ({ name, intervals }) => {
    const sum = intervals.reduce((a, b) => a + b, 0);
    expect(sum).toBe(12);
  });

  it('should have no duplicate names', () => {
    const names = SCALE_PATTERNS.map((s) => s.name);
    const unique = new Set(names);
    expect(unique.size).toBe(names.length);
  });

  it('should match snapshot', () => {
    expect(SCALE_PATTERNS).toMatchSnapshot();
  });
});
