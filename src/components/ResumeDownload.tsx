import { useEffect, useRef, useState } from 'react'

const RESUME_URL = `${import.meta.env.BASE_URL}Naomi-Nelson-Resume.pdf`

function newChallenge() {
  const a = 2 + Math.floor(Math.random() * 8)
  const b = 2 + Math.floor(Math.random() * 8)
  return { a, b }
}

export default function ResumeDownload({ className = '', label = 'Download resume' }: { className?: string; label?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openedAt = useRef(0)
  const interacted = useRef(false)
  const [challenge, setChallenge] = useState(newChallenge)
  const [answer, setAnswer] = useState('')
  const [human, setHuman] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const reset = () => {
    setChallenge(newChallenge())
    setAnswer('')
    setHuman(false)
    setError('')
    setDone(false)
  }

  const open = () => {
    reset()
    openedAt.current = Date.now()
    interacted.current = false
    dialogRef.current?.showModal()
  }

  useEffect(() => {
    const d = dialogRef.current
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d?.close()
    }
    d?.addEventListener('click', onClick)
    return () => d?.removeEventListener('click', onClick)
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!human) return setError('Please confirm you are human.')
    if (Date.now() - openedAt.current < 1500) return setError('That was quick. Take a second and try again.')
    if (!interacted.current) {
      setHuman(false)
      return setError('Please tick the box with your mouse, finger or keyboard.')
    }
    if (Number(answer) !== challenge.a + challenge.b) {
      setChallenge(newChallenge())
      setAnswer('')
      return setError('Not quite. Here is a fresh question.')
    }
    setError('')
    setDone(true)
    const link = document.createElement('a')
    link.href = RESUME_URL
    link.download = 'Naomi-Nelson-Resume.pdf'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={`inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:-translate-y-0.5 hover:bg-foreground ${className}`}
      >
        {label}
        <span aria-hidden>↓</span>
      </button>

      <dialog ref={dialogRef} className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-border bg-background p-0 text-foreground">
        <form onSubmit={submit} className="space-y-5 p-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Quick check</p>
              <h2 className="mt-1 font-display text-2xl font-bold">Verify to download</h2>
            </div>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close" className="rounded-full p-2 text-muted-foreground hover:bg-muted">
              ✕
            </button>
          </div>

          {done ? (
            <p role="status" className="rounded-xl bg-tint p-4 text-sm">
              Thanks, you are verified. Your download should start now.
            </p>
          ) : (
            <>
              <label onPointerDown={() => (interacted.current = true)} className="flex cursor-pointer items-center gap-3 rounded-xl border border-border p-4 hover:bg-muted">
                <input type="checkbox" checked={human} onKeyDown={() => (interacted.current = true)} onChange={(e) => setHuman(e.target.checked)} className="size-5 accent-[var(--primary)]" />
                <span className="text-sm font-medium">I am not a robot</span>
              </label>

              <label className="block">
                <span className="text-sm text-muted-foreground">
                  What is <span className="font-mono font-medium text-foreground">{challenge.a} + {challenge.b}</span>?
                </span>
                <input
                  inputMode="numeric"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ''))}
                  className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 font-mono"
                  placeholder="Your answer"
                  autoComplete="off"
                />
              </label>

              <p role="alert" aria-live="polite" className="min-h-5 text-sm text-primary">
                {error}
              </p>

              <button type="submit" className="w-full rounded-full bg-foreground px-6 py-3 font-medium text-background transition hover:bg-primary">
                Verify &amp; download
              </button>
            </>
          )}
        </form>
      </dialog>
    </>
  )
}
