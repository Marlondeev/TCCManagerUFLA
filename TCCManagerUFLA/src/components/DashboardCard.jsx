function DashboardCard({ title, value, icon, tone = 'green' }) {
  return (
    <article className={`dashboard-card tone-${tone}`}>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
      <i className={`bi ${icon}`} />
    </article>
  );
}

export default DashboardCard;
