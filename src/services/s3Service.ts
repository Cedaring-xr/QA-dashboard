import type { DashboardData, Project } from '../types/testData'

export const AVAILABLE_PROJECTS: Project[] = [
	{
		id: 'web-app',
		name: 'Template Project 1',
		s3Url: 'https://mray-dev-resources.s3.us-east-2.amazonaws.com/QA_Dashboard/sample-data.json'
	},
	{
		id: 'mobile-app',
		name: 'Template Project 2',
		s3Url: 'https://mray-dev-resources.s3.us-east-2.amazonaws.com/QA_Dashboard/sample-data-mobile.json'
	},
	{
		id: 'Ittero-app',
		name: 'Ittero App',
		s3Url: 'https://mray-dev-resources.s3.us-east-2.amazonaws.com/QA_Dashboard/test-results.json'
	}
]

export async function fetchTestData(projectId: string): Promise<DashboardData> {
	const project = AVAILABLE_PROJECTS.find((p) => p.id === projectId)

	if (!project) {
		throw new Error(`Project not found: ${projectId}`)
	}

	// In development, try to load from local JSON files first if available
	if (project.localPath && import.meta.env.DEV) {
		try {
			const response = await fetch(project.localPath)
			if (response.ok) {
				const data: DashboardData = await response.json()
				return data
			}
		} catch (error) {
			console.warn('Local data not available, falling back to S3:', error)
		}
	}

	// Fetch from public S3 URL
	if (project.s3Url) {
		try {
			// Add cache-busting parameter to prevent browser caching
			const cacheBuster = `?t=${Date.now()}`
			const urlWithCacheBuster = project.s3Url + cacheBuster

			console.log('Attempting to fetch from S3:', urlWithCacheBuster)
			const response = await fetch(urlWithCacheBuster, {
				cache: 'no-store' // Prevent browser caching
			})

			console.log('S3 Response status:', response.status, response.statusText)

			if (!response.ok) {
				throw new Error(`Failed to fetch from S3: ${response.status} ${response.statusText}`)
			}

			const data: DashboardData = await response.json()
			console.log('Successfully loaded data from S3')
			return data
		} catch (error) {
			console.error('Error fetching test data from S3:', error)
			console.error('S3 URL that failed:', project.s3Url)
			throw error
		}
	}

	throw new Error('No data source configured for this project')
}

const MOCK_DATA_WEB: DashboardData = {
	runs: [
		{
			id: '1',
			name: 'Sprint 24 - Regression Test',
			startDate: '2026-01-15T08:00:00Z',
			endDate: '2026-01-15T12:30:00Z',
			environment: 'Staging',
			buildVersion: 'v2.5.0',
			location: 'staging',
			passed: true,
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
					tests: []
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
					tests: []
				}
			]
		}
	],
	summary: {
		totalTests: 285,
		passed: 265,
		failed: 12,
		skipped: 6,
		blocked: 2,
		passRate: 93.0,
		totalRuns: 1,
		passedRuns: 1,
		runPassRate: 100.0,
		byCategory: [
			{ category: 'unit', count: 85, passed: 82, failed: 2, skipped: 1 },
			{ category: 'api', count: 52, passed: 48, failed: 3, skipped: 1 },
			{ category: 'integration', count: 38, passed: 36, failed: 1, skipped: 1 },
			{ category: 'e2e', count: 28, passed: 25, failed: 2, skipped: 1 },
			{ category: 'component', count: 34, passed: 33, failed: 0, skipped: 1 },
			{ category: 'accessibility', count: 18, passed: 17, failed: 1, skipped: 0 },
			{ category: 'regression', count: 15, passed: 14, failed: 1, skipped: 0 },
			{ category: 'performance', count: 8, passed: 8, failed: 0, skipped: 0 },
			{ category: 'load', count: 4, passed: 4, failed: 0, skipped: 0 },
			{ category: 'data-integrity', count: 3, passed: 3, failed: 0, skipped: 0 }
		]
	},
	lastUpdated: new Date().toISOString()
}

const MOCK_DATA_MOBILE: DashboardData = {
	runs: [
		{
			id: 'run-mobile-001',
			name: 'Mobile App - Sprint 15',
			startDate: '2026-01-16T10:00:00Z',
			endDate: '2026-01-16T16:30:00Z',
			environment: 'iOS Simulator',
			buildVersion: 'v3.2.1',
			location: 'ci',
			passed: true,
			suites: [
				{
					id: 'suite-mobile-001',
					name: 'User Authentication',
					description: 'Mobile login and biometric tests',
					totalTests: 18,
					passedTests: 16,
					failedTests: 2,
					skippedTests: 0,
					blockedTests: 0,
					tests: []
				},
				{
					id: 'suite-mobile-002',
					name: 'Push Notifications',
					description: 'Notification delivery and interaction tests',
					totalTests: 22,
					passedTests: 20,
					failedTests: 1,
					skippedTests: 1,
					blockedTests: 0,
					tests: []
				}
			]
		}
	],
	summary: {
		totalTests: 192,
		passed: 178,
		failed: 9,
		skipped: 4,
		blocked: 1,
		passRate: 92.7,
		totalRuns: 1,
		passedRuns: 1,
		runPassRate: 100.0,
		byCategory: [
			{ category: 'unit', count: 48, passed: 46, failed: 1, skipped: 1 },
			{ category: 'component', count: 42, passed: 40, failed: 2, skipped: 0 },
			{ category: 'api', count: 28, passed: 26, failed: 2, skipped: 0 },
			{ category: 'integration', count: 24, passed: 22, failed: 1, skipped: 1 },
			{ category: 'e2e', count: 18, passed: 16, failed: 1, skipped: 1 },
			{ category: 'accessibility', count: 14, passed: 13, failed: 1, skipped: 0 },
			{ category: 'performance', count: 10, passed: 9, failed: 1, skipped: 0 },
			{ category: 'regression', count: 6, passed: 6, failed: 0, skipped: 0 },
			{ category: 'load', count: 2, passed: 2, failed: 0, skipped: 0 },
			{ category: 'data-integrity', count: 0, passed: 0, failed: 0, skipped: 0 }
		]
	},
	lastUpdated: new Date().toISOString()
}

export function getMockData(projectId: string): DashboardData {
	switch (projectId) {
		case 'web-app':
			return MOCK_DATA_WEB
		case 'mobile-app':
			return MOCK_DATA_MOBILE
		default:
			return MOCK_DATA_WEB
	}
}
