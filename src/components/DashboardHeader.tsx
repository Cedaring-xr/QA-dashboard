import { ThemeToggle } from './ThemeToggle'

export function DashboardHeader() {
	return (
		<header className="dashboard-header">
			<ThemeToggle />
			<h1>QA Project Dashboard</h1>
			<svg className="header-separator" viewBox="0 0 100 2" preserveAspectRatio="none">
				<line x1="0" y1="1" x2="100" y2="1" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
			</svg>
			<div className="description-box">
				<p className="dashboard-description">
					Visualize and track test metrics across your projects. Statistics are generated from automated test runs and stored in AWS S3, providing real-time insights into test coverage, pass rates, and quality trends.
				</p>
			</div>
		</header>
	)
}
