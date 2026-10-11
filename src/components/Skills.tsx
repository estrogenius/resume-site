import { SectionHead } from './ui'
import { skills } from '../data/resume'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 pt-24">
      <SectionHead label="03 / Skills" title="Tools of the trade" />
      <div className="grid gap-10 md:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group} className="reveal">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li key={i} className="rounded-full border border-border px-4 py-2 text-sm transition hover:border-primary hover:bg-tint">{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
