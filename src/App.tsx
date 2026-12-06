import type { CSSProperties } from 'react'
import ResumeDownload from './components/ResumeDownload'
import { HEADSHOT_SRC, profile, stats, experience, work, skills, education } from './data/resume'

const theme = {
  '--background': '#e6e9e5', '--foreground': '#1b2b2a', '--muted': '#d9dfd9', '--muted-foreground': '#455754',
  '--primary': '#8a6214', '--primary-foreground': '#ffffff', '--tint': '#efe3c6', '--border': '#bcc6c2', '--ring': '#8a6214',
  '--font-display': "'Fraunces', Georgia, serif",
} as CSSProperties
const nav = ['About', 'Work', 'Experience', 'Skills']

export default function App() {
  return (
    <div style={theme} className="min-h-screen bg-background font-public text-[17px] leading-relaxed text-foreground lg:grid lg:grid-cols-[20rem_1fr]">
      <aside className="flex flex-col gap-6 bg-[#1b2f2d] px-6 py-9 text-[#e9eeeb] lg:sticky lg:top-0 lg:h-screen lg:px-9 lg:py-12">
        <div>
          <img src={HEADSHOT_SRC} alt="Portrait of Naomi Nelson" className="mb-5 aspect-[4/5] w-32 border-2 border-[#e0b24f] object-cover lg:w-40" />
          <h1 className="font-fraunces text-4xl font-semibold leading-none">{profile.name}</h1>
          <p className="mt-3 text-[#b9c8c3]">{profile.title} and competitive data analyst</p>
        </div>
        <nav aria-label="Sections" className="flex flex-wrap gap-x-5 gap-y-1 lg:flex-col lg:gap-1">
          {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="border-b-2 border-transparent py-1 hover:border-[#e0b24f] lg:border-b-0 lg:border-l-[3px] lg:pl-3">{n}</a>)}
        </nav>
        <ResumeDownload label="Download resume" className="w-fit !bg-[#e0b24f] !text-[#1b2b2a] hover:!bg-white" />
        <div className="text-[0.95rem] leading-7 lg:mt-auto">
          {profile.location}<br />
          <a className="text-[#f0d79a] underline" href={`mailto:${profile.email}`}>{profile.email}</a><br />
          <a className="text-[#f0d79a] underline" href={`tel:${profile.phone}`}>{profile.phone}</a><br />
          <a className="text-[#f0d79a] underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </aside>

      <main className="mx-auto w-full max-w-4xl px-6 py-14 md:px-14 lg:px-16 lg:py-20">
        <section id="about" className="mb-16 scroll-mt-6">
          <p className="max-w-[28ch] font-fraunces text-3xl leading-snug md:text-4xl">I use business data to decide what a furniture company should make next.</p>
          <p className="mt-6 max-w-[62ch] text-muted-foreground">{profile.summary}</p>
          <dl className="mt-10 grid gap-6 border-y border-border py-7 sm:grid-cols-2 xl:grid-cols-4" style={{ borderTop: '2px solid var(--primary)' }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-fraunces text-4xl font-semibold text-[#1b2f2d]">{s.value}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="mb-16 scroll-mt-6">
          <h2 className="mb-6 font-fraunces text-3xl font-semibold">Selected work</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {work.map((w) => (
              <article key={w.title} className="border-t-2 border-primary pt-4">
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-2 text-muted-foreground">{w.body}</p>
                <p className="mt-3 font-semibold text-primary">{w.result}</p>
                <p className="text-sm text-muted-foreground">{w.tools.join(', ')}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="mb-16 scroll-mt-6">
          <h2 className="mb-6 font-fraunces text-3xl font-semibold">Experience</h2>
          {experience.map((e) => (
            <article key={e.company} className="relative mb-9 border-l-2 border-border pl-6">
              <span aria-hidden className="absolute -left-[7px] top-2 size-3 rounded-full bg-primary" />
              <h3 className="text-lg font-semibold">{e.role}</h3>
              <p className="mb-3 text-muted-foreground">{e.company}, {e.place}. {e.dates}</p>
              <ul className="max-w-[66ch] list-disc space-y-2 pl-5 marker:text-primary">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section id="skills" className="scroll-mt-6">
          <h2 className="mb-6 font-fraunces text-3xl font-semibold">Skills and education</h2>
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[9rem_1fr]">
            {skills.map((g) => (
              <div key={g.group} className="contents">
                <dt className="font-semibold">{g.group}</dt>
                <dd className="mb-2 sm:mb-0">{g.items.join(', ')}</dd>
              </div>
            ))}
            <dt className="font-semibold">Education</dt>
            <dd>{education.school}, {education.date}. {education.degree}<br /><span className="text-muted-foreground">{education.courses.join(', ')}</span></dd>
          </dl>
        </section>
      </main>
    </div>
  )
}
