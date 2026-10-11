import { Label } from './ui'
import { profile } from '../data/resume'

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Label>04 / Contact</Label>
          <h2 className="mt-4 max-w-3xl font-display text-5xl font-extrabold leading-none tracking-tight md:text-7xl">
            Let&apos;s build something people want<span className="text-primary">.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={`mailto:${profile.email}`} className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:-translate-y-0.5">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="rounded-full border border-background/40 px-6 py-3 font-medium transition hover:border-primary hover:text-primary">
              {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-background/40 px-6 py-3 font-medium transition hover:border-primary hover:text-primary">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
      <footer className="border-t border-border py-6 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </>
  )
}
