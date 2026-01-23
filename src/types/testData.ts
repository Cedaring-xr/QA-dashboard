export type TestStatus = 'passed' | 'failed' | 'skipped' | 'blocked';

export type TestPriority = 'low' | 'medium' | 'high' | 'critical';

export type TestCategory =
  | 'unit'
  | 'api'
  | 'accessibility'
  | 'integration'
  | 'e2e'
  | 'regression'
  | 'load'
  | 'performance'
  | 'component'
  | 'data-integrity';

export interface TestCase {
  id: string;
  name: string;
  description: string;
  status: TestStatus;
  priority: TestPriority;
  category: TestCategory;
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

export type TestRunLocation = 'staging' | 'ci' | 'local';

export interface TestRun {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  suites: TestSuite[];
  environment: string;
  buildVersion: string;
  location: TestRunLocation;
  passed: boolean;
}

export interface CategoryCount {
  category: TestCategory;
  count: number;
  passed?: number;
  failed?: number;
  skipped?: number;
}

export interface CoverageStats {
  unit: number;
  component: number;
  api: number;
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
    byCategory: CategoryCount[];
    totalRuns: number;
    passedRuns: number;
    runPassRate: number;
    coverage?: CoverageStats;
  };
  lastUpdated: string;
}

export interface Project {
  id: string;
  name: string;
  s3Url: string;
  localPath?: string;
}
