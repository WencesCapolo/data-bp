import { describe, expect, it } from 'vitest';
import { missingAllReportDays } from './allReportCoverage';

const scheduled = (generatedOn: string) => `ALLReport-${generatedOn}-021207.csv`;

describe('missingAllReportDays', () => {
  it('flags the day whose scheduled file never arrived', () => {
    const missing = missingAllReportDays({
      fileNames: [scheduled('2026-11-30'), scheduled('2026-12-01'), scheduled('2026-12-03')],
      releasedDays: new Set(),
      now: new Date('2026-12-03T18:00:00Z'),
      lookbackDays: 3,
    });

    expect(missing).toEqual(['2026-12-01']);
  });

  it('counts a day as covered when its movements came from a manual backfill', () => {
    const missing = missingAllReportDays({
      fileNames: [scheduled('2026-12-01'), scheduled('2026-12-03'), 'ALLReport-manual-2026-12-04-141209.csv'],
      releasedDays: new Set(['2026-12-01']),
      now: new Date('2026-12-04T18:00:00Z'),
      lookbackDays: 3,
    });

    expect(missing).toEqual(['2026-12-03']);
  });

  it('stays quiet for a day whose file arrived with no movements', () => {
    const missing = missingAllReportDays({
      fileNames: [scheduled('2026-12-02')],
      releasedDays: new Set(),
      now: new Date('2026-12-02T12:00:00Z'),
      lookbackDays: 1,
    });

    expect(missing).toEqual([]);
  });

  it('does not expect yesterday before the midday sync', () => {
    const before = { fileNames: [scheduled('2026-12-06')], releasedDays: new Set<string>(), lookbackDays: 1 };

    expect(missingAllReportDays({ ...before, now: new Date('2026-12-07T11:59:00Z') })).toEqual([]);
    expect(missingAllReportDays({ ...before, now: new Date('2026-12-07T12:00:00Z') })).toEqual(['2026-12-06']);
  });

  it('ignores files that are not ALLReports', () => {
    const missing = missingAllReportDays({
      fileNames: ['collection-20261202121006-9a17.csv', 'CONNECTION-CHECK-FILE.csv'],
      releasedDays: new Set(),
      now: new Date('2026-12-02T12:00:00Z'),
      lookbackDays: 1,
    });

    expect(missing).toEqual(['2026-12-01']);
  });
});
