import ResumeDownload from './ResumeDownload'

const links = ['Work', 'Experience', 'Skills', 'Contact']

export default function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-bold">
          NN<span className="text-primary">.</span>
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-widest text-muted-foreground md:flex">
          {links.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="transition hover:text-primary">
              {n}
            </a>
          ))}
        </nav>
        <ResumeDownload label="Resume" className="!px-4 !py-2 text-sm" />
      </div>
    </header>
  )
}
