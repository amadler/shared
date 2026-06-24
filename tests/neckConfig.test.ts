import { neckConfig } from '../src/models/neckConfig';

describe('neckConfig', () => {
  it('stringNotes count matches numberOfStrings', () => {
    expect(neckConfig.stringNotes.length).toBe(neckConfig.numberOfStrings);
  });

  it('chromaticNotes contains all 12 semitones', () => {
    expect(neckConfig.chromaticNotes.length).toBe(12);
  });

  it('markedFrets are within fret range', () => {
    for (const fret of neckConfig.markedFrets) {
      expect(fret).toBeGreaterThan(0);
      expect(fret).toBeLessThanOrEqual(neckConfig.numberOfFrets);
    }
  });

  it('markedTwelveFrets are multiples of 12', () => {
    for (const fret of neckConfig.markedTwelveFrets) {
      expect(fret % 12).toBe(0);
    }
  });

  it('should match snapshot', () => {
    expect(neckConfig).toMatchSnapshot();
  });
});
