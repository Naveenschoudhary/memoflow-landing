export default function ScrollableTable({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <p className="memo-table-hint text-sm text-[var(--muted)]" aria-hidden="true">Swipe for more columns →</p>
      <div tabIndex={0} role="region" aria-label={`${label}; scroll horizontally if needed`}
        className="memo-table-wrap overflow-x-auto rounded-2xl border border-[var(--line)]">
        {children}
      </div>
    </>
  );
}
