export function GlassCard({ title, children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-[#A8FF3E]/20 bg-[#112922]/70 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur ${className}`}
    >
      {title && (
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#A8FF3E]">
          {title}
        </h3>
      )}
      {children}
    </section>
  );
}
