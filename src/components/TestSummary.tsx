import { StatsCard } from './StatsCard';
import type { DashboardData } from '../types/testData';

interface TestSummaryProps {
  data: DashboardData;
}

export function TestSummary({ data }: TestSummaryProps) {
  const { summary } = data;

  return (
    <div className="test-summary">
      <h2>Test Summary</h2>
      <div className="stats-grid">
        <StatsCard title="Total Tests" value={summary.totalTests} />
        <StatsCard title="Passed" value={summary.passed} className="passed" />
        <StatsCard title="Failed" value={summary.failed} className="failed" />
        <StatsCard title="Skipped" value={summary.skipped} className="skipped" />
        <StatsCard title="Blocked" value={summary.blocked} className="blocked" />
        <StatsCard
          title="Pass Rate"
          value={Math.round(summary.passRate)}
          className="pass-rate"
        />
      </div>
    </div>
  );
}
