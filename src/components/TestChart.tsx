import { TestPyramid } from './TestPyramid';
import type { DashboardData } from '../types/testData';

interface TestChartProps {
  data: DashboardData;
}

const OTHER_CATEGORIES = ['accessibility', 'load', 'performance', 'data-integrity'];

const CATEGORY_COLORS: Record<string, string> = {
  accessibility: '#9c27b0',
  load: '#ff5722',
  performance: '#ffc107',
  'data-integrity': '#009688',
};

const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
  accessibility: 'Accessibility',
  load: 'Load',
  performance: 'Performance',
  'data-integrity': 'Data Integrity',
};

function StackedBar({ data }: { data: DashboardData }) {
  const otherCategoriesData = data.summary.byCategory
    .filter((cat) => OTHER_CATEGORIES.includes(cat.category) && cat.count > 0)
    .map((cat) => ({
      name: CATEGORY_DISPLAY_NAMES[cat.category] || cat.category,
      count: cat.count,
      category: cat.category,
    }));

  const totalCount = otherCategoriesData.reduce((sum, cat) => sum + cat.count, 0);

  if (totalCount === 0) {
    return null;
  }

  return (
    <div className="stacked-bar-container">
      <h2>Additional Categories</h2>
      <div className="stacked-bar">
        {otherCategoriesData.map((cat) => {
          const heightPercent = totalCount > 0 ? (cat.count / totalCount) * 100 : 0;
          return (
            <div
              key={cat.category}
              className="stacked-bar-segment"
              style={{
                height: `${heightPercent}%`,
                backgroundColor: CATEGORY_COLORS[cat.category],
              }}
              title={`${cat.name}: ${cat.count} tests`}
            >
              <span className="stacked-bar-label">{cat.name}</span>
              <span className="stacked-bar-count">{cat.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TestDescriptions() {
  return (
    <div className="test-descriptions">
      <h2>Test Descriptions</h2>
      <div className="description-list">
        <div className="description-item">
          <h4>Unit Tests</h4>
          <p>Test individual functions and methods in isolation</p>
        </div>
        <div className="description-item">
          <h4>Component Tests</h4>
          <p>Test UI components and their interactions</p>
        </div>
        <div className="description-item">
          <h4>Integration Tests</h4>
          <p>Test multiple modules working together</p>
        </div>
        <div className="description-item">
          <h4>API Tests</h4>
          <p>Test backend endpoints and responses</p>
        </div>
        <div className="description-item">
          <h4>Regression Tests</h4>
          <p>Ensure new changes don't break existing features</p>
        </div>
        <div className="description-item">
          <h4>E2E Tests</h4>
          <p>Test complete user workflows end-to-end</p>
        </div>
      </div>
    </div>
  );
}

export function TestChart({ data }: TestChartProps) {
  return (
    <div className="test-charts">
      <div className="chart-container pyramid-container">
        <div className="pyramid-content">
          <StackedBar data={data} />
          <TestPyramid categories={data.summary.byCategory} />
          <TestDescriptions />
        </div>
      </div>
    </div>
  );
}
