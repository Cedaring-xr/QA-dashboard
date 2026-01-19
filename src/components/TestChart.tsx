import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import type { DashboardData } from '../types/testData';

interface TestChartProps {
  data: DashboardData;
}

const COLORS = {
  passed: '#4caf50',
  failed: '#f44336',
  skipped: '#ff9800',
  blocked: '#9e9e9e',
};

export function TestChart({ data }: TestChartProps) {
  const barChartData = data.runs.map((run) => ({
    name: run.name,
    passed: run.suites.reduce((acc, suite) => acc + suite.passedTests, 0),
    failed: run.suites.reduce((acc, suite) => acc + suite.failedTests, 0),
    skipped: run.suites.reduce((acc, suite) => acc + suite.skippedTests, 0),
    blocked: run.suites.reduce((acc, suite) => acc + suite.blockedTests, 0),
  }));

  const pieChartData = [
    { name: 'Passed', value: data.summary.passed },
    { name: 'Failed', value: data.summary.failed },
    { name: 'Skipped', value: data.summary.skipped },
    { name: 'Blocked', value: data.summary.blocked },
  ];

  const PIE_COLORS = ['#4caf50', '#f44336', '#ff9800', '#9e9e9e'];

  return (
    <div className="test-charts">
      <div className="chart-container">
        <h2>Test Results by Run</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="passed" fill={COLORS.passed} />
            <Bar dataKey="failed" fill={COLORS.failed} />
            <Bar dataKey="skipped" fill={COLORS.skipped} />
            <Bar dataKey="blocked" fill={COLORS.blocked} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h2>Overall Test Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieChartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieChartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
