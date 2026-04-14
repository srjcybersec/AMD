export function PageHeader({ title, subtitle, action }) {
  return (
    <header className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-3xl font-semibold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-[#F5EDD6]/70">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}
