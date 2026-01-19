import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import type { DashboardData } from '../types/testData';

const REGION = import.meta.env.VITE_AWS_REGION || 'us-east-1';
const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME || '';
const FILE_KEY = import.meta.env.VITE_S3_FILE_KEY || 'test-data.json';

const s3Client = new S3Client({
  region: REGION,
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
  },
});

export async function fetchTestData(): Promise<DashboardData> {
  try {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: FILE_KEY,
    });

    const response = await s3Client.send(command);

    if (!response.Body) {
      throw new Error('No data received from S3');
    }

    const bodyContents = await response.Body.transformToString();
    const data: DashboardData = JSON.parse(bodyContents);

    return data;
  } catch (error) {
    console.error('Error fetching test data from S3:', error);
    throw error;
  }
}

export function getMockData(): DashboardData {
  return {
    runs: [
      {
        id: '1',
        name: 'Sprint 24 - Regression Test',
        startDate: '2026-01-15T08:00:00Z',
        endDate: '2026-01-15T12:30:00Z',
        environment: 'Staging',
        buildVersion: 'v2.5.0',
        suites: [
          {
            id: 's1',
            name: 'Authentication Tests',
            description: 'Tests for login, logout, and session management',
            totalTests: 25,
            passedTests: 22,
            failedTests: 2,
            skippedTests: 1,
            blockedTests: 0,
            tests: [],
          },
          {
            id: 's2',
            name: 'API Tests',
            description: 'Backend API endpoint tests',
            totalTests: 40,
            passedTests: 38,
            failedTests: 1,
            skippedTests: 1,
            blockedTests: 0,
            tests: [],
          },
        ],
      },
    ],
    summary: {
      totalTests: 65,
      passed: 60,
      failed: 3,
      skipped: 2,
      blocked: 0,
      passRate: 92.3,
    },
    lastUpdated: new Date().toISOString(),
  };
}
