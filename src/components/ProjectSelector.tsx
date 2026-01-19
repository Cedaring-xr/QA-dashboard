import type { Project } from '../types/testData'

interface ProjectSelectorProps {
	projects: Project[]
	selectedProjectId: string
	onProjectChange: (projectId: string) => void
	lastUpdated: string
}

export function ProjectSelector({ projects, selectedProjectId, onProjectChange, lastUpdated }: ProjectSelectorProps) {
	const formattedDate = new Date(lastUpdated).toLocaleString(undefined, {
		year: 'numeric',
		month: 'numeric',
		day: 'numeric',
		hour: 'numeric',
		minute: 'numeric'
	})

	return (
		<div className="project-selector">
			<div className="project-selector-content">
				<label htmlFor="project-select">
					<span className="project-label">Project:</span>
					<select
						id="project-select"
						value={selectedProjectId}
						onChange={(e) => onProjectChange(e.target.value)}
						className="project-select"
					>
						{projects.map((project) => (
							<option key={project.id} value={project.id}>
								{project.name}
							</option>
						))}
					</select>
				</label>
				<p className="last-updated">Last Test Run: {formattedDate}</p>
			</div>
		</div>
	)
}
