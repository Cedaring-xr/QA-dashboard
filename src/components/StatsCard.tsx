interface StatsCardProps {
  title: string;
  value: number;
  className?: string;
}

export function StatsCard({ title, value, className = '' }: StatsCardProps) {
  return (
    <div className={`stats-card ${className}`}>
      <h3>{title}</h3>
      <p className="stats-value">{value}</p>
    </div>
  );
}
