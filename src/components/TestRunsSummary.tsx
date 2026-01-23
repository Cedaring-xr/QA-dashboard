import type { DashboardData } from '../types/testData';

interface TestRunsSummaryProps {
  data: DashboardData;
}

export function TestRunsSummary({ data }: TestRunsSummaryProps) {
  const { summary, runs } = data;

  const stagingRuns = runs.filter((run) => run.location === 'staging').length;
  const ciRuns = runs.filter((run) => run.location === 'ci').length;
  const localRuns = runs.filter((run) => run.location === 'local').length;

  const formatRunTime = (startDate: string, endDate?: string) => {
    if (!endDate) return 'N/A';
    const duration = new Date(endDate).getTime() - new Date(startDate).getTime();
    const hours = Math.floor(duration / (1000 * 60 * 60));
    const minutes = Math.round((duration % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="test-runs-summary">
      <h2>Test Runs Summary</h2>
      <div className="runs-stats-grid">
        <div className="runs-stat-card">
          <h3>Total Runs</h3>
          <p className="runs-stat-value">{summary.totalRuns}</p>
        </div>
        <div className="runs-stat-card">
          <h3>Passed Runs</h3>
          <p className="runs-stat-value status-passed">{summary.passedRuns}</p>
        </div>
        <div className="runs-stat-card">
          <h3>Run Pass Rate</h3>
          <p className="runs-stat-value">{summary.runPassRate.toFixed(1)}%</p>
        </div>
        <div className="runs-stat-card">
          <h3>Staging Runs</h3>
          <p className="runs-stat-value">{stagingRuns}</p>
        </div>
        <div className="runs-stat-card">
          <h3>CI Build Runs</h3>
          <p className="runs-stat-value">{ciRuns}</p>
        </div>
        <div className="runs-stat-card">
          <h3>Local Runs</h3>
          <p className="runs-stat-value">{localRuns}</p>
        </div>
      </div>

      <div className="runs-list">
        <h3>Recent Test Runs</h3>
        <table className="runs-table">
          <thead>
            <tr>
              <th>Run Name</th>
              <th>Date</th>
              <th>Location</th>
              <th>Run Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {runs.map((run) => (
              <tr key={run.id}>
                <td>{run.name}</td>
                <td>{new Date(run.startDate).toLocaleDateString()}</td>
                <td>
                  <span className={`location-badge location-${run.location}`}>
                    {run.location === 'staging'
                      ? 'Staging URL'
                      : run.location === 'ci'
                      ? 'CI Build'
                      : 'Local'}
                  </span>
                </td>
                <td>{formatRunTime(run.startDate, run.endDate)}</td>
                <td>
                  <span className={`status-badge ${run.passed ? 'status-passed' : 'status-failed'}`}>
                    {run.passed ? 'Passed' : 'Failed'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
