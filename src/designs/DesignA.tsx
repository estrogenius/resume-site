import type { CSSProperties } from 'react'
import ResumeDownload from '../components/ResumeDownload'
import { HEADSHOT_SRC, profile, stats, experience, work, skills, education } from '../data/resume'

const theme = {
  '--background': '#eef1f4', '--foreground': '#14202b', '--muted': '#e2e7ec', '--muted-foreground': '#53616f',
  '--primary': '#2f5bea', '--primary-foreground': '#ffffff', '--tint': '#dfe6fb', '--border': '#c9d1da', '--ring': '#2f5bea',
  '--font-display': "'Newsreader', Georgia, serif",
} as CSSProperties

const nav = ['Work', 'Experience', 'Skills', 'Contact']

function H2({ children }: { children: string }) {
  return <h2 className="mb-8 font-newsreader text-3xl md:text-4xl">{children}</h2>
}

export default function DesignA() {
  return (
    <div style={theme} className="min-h-screen bg-background font-instrument text-[17px] leading-relaxed text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="font-bold">{profile.name}</a>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-primary">{n}</a>)}
          </nav>
        </div>
      </header>
      <main id="top" className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-12 py-16 md:grid-cols-[1fr_19rem] md:py-24">
          <div>
          <h1 className="max-w-[16ch] font-newsreader text-5xl leading-[1.04] tracking-tight md:text-7xl">
            I find the gap in the product line, then help build what fills it.
          </h1>
          <p className="mt-7 max-w-[56ch] text-lg text-muted-foreground md:text-xl">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ResumeDownload label="Download resume" className="!rounded-none !px-5" />
            <a href={`mailto:${profile.email}`} className="border border-foreground px-5 py-3 font-semibold hover:border-primary hover:text-primary">Email Naomi</a>
          </div>
          </div>
          <img src={HEADSHOT_SRC} alt="Portrait of Naomi Nelson" className="aspect-[4/5] w-full max-w-xs border border-border object-cover md:max-w-none" />
        </section>

        <dl className="grid grid-cols-2 border border-border bg-white md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`border-border p-5 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} ${i === 1 ? 'md:border-r' : ''}`}>
              <dt className="font-newsreader text-4xl">{s.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>

        <section id="work" className="pt-20">
          <H2>Selected work</H2>
          {work.map((w) => (
            <article key={w.title} className="grid gap-3 border-t border-border py-7 md:grid-cols-[15rem_1fr_15rem] md:gap-8">
              <h3 className="font-semibold">{w.title}</h3>
              <p className="max-w-[60ch]">{w.body}</p>
              <p className="text-sm text-muted-foreground"><span className="font-semibold text-primary">{w.result}</span><br />{w.tools.join(', ')}</p>
            </article>
          ))}
        </section>

        <section id="experience" className="pt-20">
          <H2>Experience</H2>
          {experience.map((e) => (
            <article key={e.company} className="grid gap-4 border-t border-border py-7 md:grid-cols-[15rem_1fr] md:gap-8">
              <div>
                <h3 className="font-semibold">{e.role}</h3>
                <p className="text-sm text-muted-foreground">{e.company}, {e.place}<br />{e.dates}</p>
              </div>
              <ul className="max-w-[70ch] list-disc space-y-2.5 pl-5 marker:text-primary">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section id="skills" className="pt-20">
          <H2>Skills and education</H2>
          <dl className="border-t border-border">
            {skills.map((g) => (
              <div key={g.group} className="grid gap-1 border-b border-border py-4 md:grid-cols-[15rem_1fr] md:gap-8">
                <dt className="font-semibold">{g.group}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
            <div className="grid gap-1 py-4 md:grid-cols-[15rem_1fr] md:gap-8">
              <dt className="font-semibold">Education</dt>
              <dd>{education.school}, {education.date}<br /><span className="text-muted-foreground">{education.degree} Coursework: {education.courses.join(', ')}.</span></dd>
            </div>
          </dl>
        </section>
      </main>
      <footer id="contact" className="mt-20 border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-6 text-muted-foreground">
          <span>{profile.location}</span>
          <a className="text-primary underline" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="text-primary underline" href={`tel:${profile.phone}`}>{profile.phone}</a>
          <a className="text-primary underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  )
}
