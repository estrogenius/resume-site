import type { CSSProperties } from 'react'
import ResumeDownload from '../components/ResumeDownload'
import { HEADSHOT_SRC, profile, stats, experience, work, skills, education } from '../data/resume'

const BLUE = '#1d3be3', SUN = '#ffd23f', PAPER = '#f6f3ec', INK = '#101426'
const theme = {
  '--background': BLUE, '--foreground': PAPER, '--muted': '#2a49f0', '--muted-foreground': '#dbe1ff',
  '--primary': SUN, '--primary-foreground': INK, '--tint': '#2a49f0', '--border': '#5870ee', '--ring': SUN,
  '--font-display': "'Archivo Black', Impact, sans-serif",
} as CSSProperties
const wrap = 'mx-auto max-w-6xl px-6'
const h2 = 'mb-10 font-archivo-black text-4xl tracking-tight md:text-6xl'

export default function DesignB() {
  return (
    <div style={theme} className="min-h-screen bg-background font-archivo text-lg text-foreground">
      <div className={wrap}>
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 font-bold">
          <span>{profile.location}</span>
          <nav className="flex gap-6">
            <a href="#work" className="hover:underline">Work</a><a href="#experience" className="hover:underline">Experience</a><a href="#skills" className="hover:underline">Skills</a><a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
        <section className="pb-20 pt-8 md:pb-28">
          <h1 className="font-archivo-black leading-[0.86] tracking-tighter" style={{ fontSize: 'clamp(4rem, 17vw, 13rem)' }}>Naomi<br />Nelson</h1>
          <div className="mt-10 grid items-end gap-10 md:grid-cols-[1fr_17rem]">
          <div>
          <p className="max-w-[30ch] text-2xl font-medium leading-snug md:text-4xl">{profile.title} who turns market data into products that sell.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ResumeDownload label="Download resume" />
            <a href={`mailto:${profile.email}`} className="rounded-full border-2 border-foreground px-6 py-3 font-bold hover:bg-foreground hover:text-background">Say hello</a>
          </div>
          </div>
          <div className="relative max-w-xs md:max-w-none"><div aria-hidden className="absolute -right-3 -top-3 size-full bg-primary" /><img src={HEADSHOT_SRC} alt="Portrait of Naomi Nelson" className="relative aspect-[4/5] w-full object-cover" /></div>
          </div>
        </section>
      </div>

      <section style={{ background: SUN, color: INK }} className="py-16 md:py-24">
        <div className={wrap}>
          <h2 className={h2}>The results so far</h2>
          <dl className="grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-12">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-archivo-black leading-[0.95]" style={{ fontSize: 'clamp(3.5rem, 9vw, 6.5rem)', color: BLUE }}>{s.value}</dt>
                <dd className="mt-2 max-w-[28ch] font-medium">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" style={{ background: PAPER, color: INK }} className="py-16 md:py-24">
        <div className={wrap}>
          <h2 className={h2}>What I built</h2>
          {work.map((w) => (
            <article key={w.title} style={{ borderColor: INK }} className="grid gap-3 border-t-[3px] py-7 md:grid-cols-[1fr_2fr] md:gap-10">
              <h3 className="font-archivo-black text-2xl leading-tight">{w.title}</h3>
              <div>
                <p className="max-w-[60ch]">{w.body}</p>
                <p className="mt-3 font-bold" style={{ color: BLUE }}>{w.result}</p>
                <p className="mt-1 text-base opacity-75">{w.tools.join(', ')}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="py-16 md:py-24">
        <div className={wrap}>
          <h2 className={h2}>Where I've worked</h2>
          {experience.map((e) => (
            <article key={e.company} className="grid gap-4 border-t-[3px] border-foreground py-7 md:grid-cols-[1fr_2fr] md:gap-10">
              <div>
                <h3 className="font-archivo-black text-2xl leading-tight">{e.company}</h3>
                <p className="mt-2 font-medium">{e.role}</p>
                <p className="text-base text-muted-foreground">{e.place}. {e.dates}</p>
              </div>
              <ul className="max-w-[64ch] list-disc space-y-2.5 pl-5 marker:text-primary">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" style={{ background: INK }} className="py-16 md:py-24">
        <div className={wrap}>
          <h2 className={h2}>What I work with</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="mb-3 font-bold text-primary">{g.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((i) => <li key={i} className="rounded-full border-2 border-foreground px-4 py-1.5 text-base">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-[60ch]"><b>{education.school}</b>, {education.date}. {education.degree}</p>
        </div>
      </section>

      <footer id="contact" style={{ background: SUN, color: INK }} className="py-16 md:py-24">
        <div className={wrap}>
          <h2 className={h2}>Let's talk</h2>
          <a href={`mailto:${profile.email}`} className="break-words font-archivo-black text-2xl underline md:text-5xl">{profile.email}</a>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-bold">
            <a className="underline" href={`tel:${profile.phone}`}>{profile.phone}</a>
            <a className="underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
      </footer>
    </div>
  )
}
