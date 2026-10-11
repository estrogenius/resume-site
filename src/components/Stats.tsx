import { stats } from '../data/resume'

export default function Stats() {
  return (
    <section className="border-y border-border">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-border px-6 md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="reveal px-4 py-10 md:px-8 md:first:pl-0">
            <dt className="font-display text-5xl font-extrabold md:text-6xl">{s.value}</dt>
            <dd className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
