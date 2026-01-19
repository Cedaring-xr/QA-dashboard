import { useState, useEffect } from 'react';
import { DashboardHeader } from './DashboardHeader';
import { TestSummary } from './TestSummary';
import { TestChart } from './TestChart';
import { fetchTestData, getMockData } from '../services/s3Service';
import type { DashboardData } from '../types/testData';

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useMockData, setUseMockData] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        if (useMockData) {
          const mockData = getMockData();
          setData(mockData);
        } else {
          const testData = await fetchTestData();
          setData(testData);
        }
      } catch (err) {
        console.error('Failed to load test data:', err);
        setError('Failed to load test data. Using mock data instead.');
        const mockData = getMockData();
        setData(mockData);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [useMockData]);

  if (loading) {
    return <div className="loading">Loading test data...</div>;
  }

  if (error && !data) {
    return <div className="error">Error: {error}</div>;
  }

  if (!data) {
    return <div className="error">No data available</div>;
  }

  return (
    <div className="dashboard">
      <DashboardHeader lastUpdated={data.lastUpdated} />

      <div className="data-source-toggle">
        <label>
          <input
            type="checkbox"
            checked={useMockData}
            onChange={(e) => setUseMockData(e.target.checked)}
          />
          Use Mock Data (for development)
        </label>
      </div>

      {error && <div className="warning">{error}</div>}

      <TestSummary data={data} />
      <TestChart data={data} />
    </div>
  );
}
