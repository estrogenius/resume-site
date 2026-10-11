import { Label } from './ui'
import { education } from '../data/resume'

export default function Education() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-16">
      <div className="reveal rounded-3xl border border-border p-8">
        <Label>Education</Label>
        <h3 className="mt-3 font-display text-2xl font-bold">{education.school}</h3>
        <p className="mt-1 text-muted-foreground">{education.degree} · Graduated {education.date}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {education.courses.map((c) => (
            <li key={c} className="rounded-full bg-muted px-3 py-1 text-sm">{c}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
