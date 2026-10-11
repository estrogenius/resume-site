import { SectionHead } from './ui'
import { work } from '../data/resume'

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead label="01 / Selected work" title="Things I've built and shipped" />
      <div className="grid gap-5 md:grid-cols-2">
        {work.map((w) => (
          <article key={w.title} className="reveal group flex flex-col rounded-3xl border border-border p-8 transition hover:-translate-y-1 hover:border-foreground">
            <span className="w-fit rounded-full bg-tint px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">{w.tag}</span>
            <h3 className="mt-5 font-display text-2xl font-bold">{w.title}</h3>
            <p className="mt-3 flex-1 text-muted-foreground">{w.body}</p>
            <p className="mt-6 font-display text-lg font-bold text-primary">{w.result}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {w.tools.map((t) => (
                <li key={t} className="rounded-full bg-muted px-3 py-1 font-mono text-xs">{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
