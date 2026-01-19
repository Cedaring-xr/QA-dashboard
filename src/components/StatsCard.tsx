interface StatsCardProps {
  title: string;
  value: number;
  className?: string;
  framework?: string;
}

export function StatsCard({ title, value, className = '', framework }: StatsCardProps) {
  return (
    <div className={`stats-card ${className}`}>
      <h3>{title}</h3>
      <p className="stats-value">{value}</p>
      {framework && <p className="stats-framework">{framework}</p>}
    </div>
  );
}
