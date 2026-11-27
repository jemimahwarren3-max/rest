export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-sans text-[length:var(--text-sm)] uppercase tracking-[0.25em] text-[var(--color-accent)]">
      — {children}
    </span>
  );
}
