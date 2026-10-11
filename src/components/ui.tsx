export function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{children}</p>
}

export function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 grid gap-3 lg:grid-cols-[14rem_1fr]">
      <Label>{label}</Label>
      <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
    </div>
  )
}
