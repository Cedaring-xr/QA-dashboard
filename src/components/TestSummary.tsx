import { StatsCard } from './StatsCard'
import type { DashboardData } from '../types/testData'

interface TestSummaryProps {
	data: DashboardData
}

const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
	unit: 'Unit',
	api: 'API',
	accessibility: 'Accessibility',
	integration: 'Integration',
	e2e: 'E2E',
	regression: 'Regression',
	load: 'Load',
	performance: 'Performance',
	component: 'Component',
	'data-integrity': 'Data Integrity'
}

const CATEGORY_CLASSES: Record<string, string> = {
	unit: 'category-unit',
	api: 'category-api',
	accessibility: 'category-accessibility',
	integration: 'category-integration',
	e2e: 'category-e2e',
	regression: 'category-regression',
	load: 'category-load',
	performance: 'category-performance',
	component: 'category-component',
	'data-integrity': 'category-data-integrity'
}

const CATEGORY_FRAMEWORKS: Record<string, string> = {
	unit: 'Jest',
	api: 'Postman',
	accessibility: 'Playwright',
	integration: 'Jest',
	e2e: 'Playwright',
	regression: 'Playwright',
	load: 'K6 Load Impact',
	performance: 'K6 Load Impact',
	component: 'Playwright',
	'data-integrity': 'Custom Scripts'
}

export function TestSummary({ data }: TestSummaryProps) {
	const { summary } = data

	// Filter out categories with 0 count
	const visibleCategories = summary.byCategory.filter((cat) => cat.count > 0)

	if (visibleCategories.length === 0) {
		return null
	}

	return (
		<div className="test-summary">
			<h2>Test Results Overview</h2>
			<div className="test-summary-content">
				<div className="test-summary-section">
					<h3>Total Tests by Category</h3>
					<div className="stats-grid">
						{visibleCategories.map((categoryData) => (
							<StatsCard
								key={categoryData.category}
								title={CATEGORY_DISPLAY_NAMES[categoryData.category] || categoryData.category}
								value={categoryData.count}
								className={CATEGORY_CLASSES[categoryData.category]}
								framework={CATEGORY_FRAMEWORKS[categoryData.category]}
							/>
						))}
					</div>
				</div>

				<div className="test-summary-section category-breakdown">
					<h3>Category Results Breakdown</h3>
					<table className="category-table">
						<thead>
							<tr>
								<th>Category</th>
								<th>Total</th>
								<th>Passed</th>
								<th>Failed</th>
								<th>Skipped</th>
							</tr>
						</thead>
						<tbody>
							{visibleCategories.map((categoryData) => (
								<tr key={categoryData.category}>
									<td>{CATEGORY_DISPLAY_NAMES[categoryData.category] || categoryData.category}</td>
									<td>{categoryData.count}</td>
									<td className="status-passed">{categoryData.passed || 0}</td>
									<td className="status-failed">{categoryData.failed || 0}</td>
									<td className="status-skipped">{categoryData.skipped || 0}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}
