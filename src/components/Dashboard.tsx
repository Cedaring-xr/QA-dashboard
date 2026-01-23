import { useState, useEffect } from 'react';
import { DashboardHeader } from './DashboardHeader';
import { ProjectSelector } from './ProjectSelector';
import { TestSummary } from './TestSummary';
import { TestRunsSummary } from './TestRunsSummary';
import { TestChart } from './TestChart';
import { TestCoverage } from './TestCoverage';
import { AdditionalNotes } from './AdditionalNotes';
import { fetchTestData, getMockData, AVAILABLE_PROJECTS } from '../services/s3Service';
import type { DashboardData } from '../types/testData';

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(AVAILABLE_PROJECTS[0].id);
  const [usingMockData, setUsingMockData] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      // Only show loading screen on initial load
      if (data === null) {
        setLoading(true);
      } else {
        // For subsequent loads, use transition animation
        setIsTransitioning(true);
        // Wait for fade-out animation
        await new Promise(resolve => setTimeout(resolve, 300));
      }

      try {
        const testData = await fetchTestData(selectedProjectId);
        setData(testData);
        setUsingMockData(false);
      } catch (err) {
        console.error('Failed to load test data:', err);
        const mockData = getMockData(selectedProjectId);
        setData(mockData);
        setUsingMockData(true);
      } finally {
        setLoading(false);
        // Wait a bit before fading in
        await new Promise(resolve => setTimeout(resolve, 50));
        setIsTransitioning(false);
      }
    };

    loadData();
  }, [selectedProjectId]);

  if (loading && data === null) {
    return <div className="loading">Loading test data...</div>;
  }

  if (!data) {
    return <div className="error">No data available</div>;
  }

  return (
    <div className="dashboard">
      <DashboardHeader />

      {usingMockData && (
        <div className="alert-notification">
          Failed to load data from S3. Displaying mock data instead.
        </div>
      )}

      <ProjectSelector
        projects={AVAILABLE_PROJECTS}
        selectedProjectId={selectedProjectId}
        onProjectChange={setSelectedProjectId}
        lastUpdated={data.lastUpdated}
      />

      <div className={`dashboard-content ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
        <TestRunsSummary data={data} />
        <TestCoverage data={data} />
        <TestSummary data={data} />
        <TestChart data={data} />
        <AdditionalNotes projectId={selectedProjectId} />
      </div>
    </div>
  );
}
