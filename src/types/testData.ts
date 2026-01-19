export type TestStatus = 'passed' | 'failed' | 'skipped' | 'blocked';

export type TestPriority = 'low' | 'medium' | 'high' | 'critical';

export interface TestCase {
  id: string;
  name: string;
  description: string;
  status: TestStatus;
  priority: TestPriority;
  assignee: string;
  createdAt: string;
  updatedAt: string;
  executionTime?: number;
  tags: string[];
}

export interface TestSuite {
  id: string;
  name: string;
  description: string;
  tests: TestCase[];
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  blockedTests: number;
}

export interface TestRun {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  suites: TestSuite[];
  environment: string;
  buildVersion: string;
}

export interface DashboardData {
  runs: TestRun[];
  summary: {
    totalTests: number;
    passed: number;
    failed: number;
    skipped: number;
    blocked: number;
    passRate: number;
  };
  lastUpdated: string;
}
