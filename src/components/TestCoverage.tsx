import type { DashboardData } from '../types/testData'

interface TestCoverageProps {
	data: DashboardData
}

interface CoverageItemProps {
	label: string
	percentage: number
	className: string
	description: string
}

function CoverageItem({ label, percentage, className, description }: CoverageItemProps) {
	return (
		<div className={`coverage-item ${className}`}>
			<div className="coverage-header">
				<span className="coverage-label">{label}</span>
				<span className="coverage-percentage">
					{percentage}% of {description}
				</span>
			</div>
			<div className="coverage-bar-container">
				<div className="coverage-bar-fill" style={{ width: `${percentage}%` }} />
			</div>
		</div>
	)
}

export function TestCoverage({ data }: TestCoverageProps) {
	const { coverage } = data.summary

	if (!coverage) {
		return null
	}

	return (
		<div className="test-coverage">
			<h2>Test Coverage Statistics</h2>
			<div className="coverage-content">
				<CoverageItem
					label="Unit Test Coverage"
					percentage={coverage.unit}
					className="coverage-unit"
					description="functions"
				/>
				<CoverageItem
					label="Component Test Coverage"
					percentage={coverage.component}
					className="coverage-component"
					description="React components"
				/>
				<CoverageItem
					label="API Test Coverage"
					percentage={coverage.api}
					className="coverage-api"
					description="endpoints"
				/>
			</div>
		</div>
	)
}
