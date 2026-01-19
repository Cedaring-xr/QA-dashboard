import { ThemeToggle } from './ThemeToggle'

export function DashboardHeader() {
	return (
		<header className="dashboard-header">
			<ThemeToggle />
			<h1>QA Project Dashboard</h1>
		</header>
	)
}
