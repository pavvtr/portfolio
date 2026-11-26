export default function PageHeader({ title, subtitle }) {
  return (
    <header className="page-header fade-in">
      <h1>{title}</h1>
      {subtitle && <p className="muted">{subtitle}</p>}
    </header>
  );
}
