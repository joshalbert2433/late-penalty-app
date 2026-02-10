export default function DashboardCard({ title, value }) {
  return (
    <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
      <h2 className="text-text-muted">{title}</h2>
      <p className="text-primary text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}