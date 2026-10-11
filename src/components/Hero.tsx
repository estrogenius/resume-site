import ResumeDownload from './ResumeDownload'
import { HEADSHOT_SRC, profile } from '../data/resume'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-16 lg:grid-cols-[1.35fr_1fr] lg:pt-24">
      <div className="rise">
        <p className="inline-flex items-center gap-2 rounded-full bg-tint px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          <span className="size-1.5 rounded-full bg-primary" /> {profile.location}
        </p>
        <h1 className="mt-6 font-display text-6xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
          Hi, I&apos;m Naomi<span className="text-primary">.</span>
        </h1>
        <p className="mt-6 font-display text-2xl font-medium md:text-3xl">
          Product Manager who turns data into products people buy.
        </p>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">{profile.summary}</p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <ResumeDownload />
          <a href={`mailto:${profile.email}`} className="rounded-full border border-foreground px-6 py-3 font-medium transition hover:bg-foreground hover:text-background">
            Say hello
          </a>
        </div>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <a href={`tel:${profile.phone}`} className="transition hover:text-primary">{profile.phone}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-primary">LinkedIn ↗</a>
        </p>
      </div>

      <figure className="rise mx-auto w-full max-w-sm [animation-delay:150ms]">
        <div className="relative">
          <div aria-hidden className="absolute -right-3 -top-3 size-full rounded-[2rem] bg-primary" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-foreground bg-muted">
            {HEADSHOT_SRC ? (
              <img src={HEADSHOT_SRC} alt="Portrait of Naomi Nelson" className="size-full object-cover" />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-3">
                <span className="font-display text-9xl font-extrabold text-foreground/90">NN</span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Headshot coming soon</span>
              </div>
            )}
          </div>
        </div>
        <figcaption className="mt-6 flex justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span>{profile.name}</span>
          <span>{profile.title}</span>
        </figcaption>
      </figure>
    </section>
  )
}
