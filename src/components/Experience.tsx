import { SectionHead } from './ui'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <section id="experience" className="bg-muted">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHead label="02 / Experience" title="Where I've worked" />
        <div className="divide-y divide-border border-y border-border">
          {experience.map((e) => (
            <article key={e.company} className="reveal grid gap-4 py-10 lg:grid-cols-[14rem_1fr]">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{e.dates}</p>
              <div>
                <h3 className="font-display text-2xl font-bold">{e.company}</h3>
                <p className="mt-1 text-muted-foreground">{e.role} · {e.place}</p>
                <ul className="mt-5 space-y-3">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
