interface DashboardHeaderProps {
  lastUpdated: string;
}

export function DashboardHeader({ lastUpdated }: DashboardHeaderProps) {
  const formattedDate = new Date(lastUpdated).toLocaleString();

  return (
    <header className="dashboard-header">
      <h1>QA Test Dashboard</h1>
      <p className="last-updated">Last Updated: {formattedDate}</p>
    </header>
  );
}
