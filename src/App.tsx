import { useState } from 'react'
import DesignA from './designs/DesignA'
import DesignB from './designs/DesignB'
import DesignC from './designs/DesignC'

type Key = 'a' | 'b' | 'c'
const designs = { a: DesignA, b: DesignB, c: DesignC }
const labels: Record<Key, string> = { a: 'A: Spec sheet', b: 'B: Poster', c: 'C: Showroom' }

// Preview switcher. Once you pick a design, render it directly and delete this wrapper.
export default function App() {
  const [key, setKey] = useState<Key>(() => {
    const q = new URLSearchParams(window.location.search).get('design')
    return q === 'b' || q === 'c' ? q : 'a'
  })
  const pick = (k: Key) => {
    setKey(k)
    const url = new URL(window.location.href)
    url.searchParams.set('design', k)
    window.history.replaceState(null, '', url)
  }
  const Design = designs[key]
  return (
    <>
      <Design />
      <div role="group" aria-label="Preview design" className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full bg-white p-1 text-sm text-black shadow-lg ring-1 ring-black/10">
        {(Object.keys(labels) as Key[]).map((k) => (
          <button key={k} type="button" aria-pressed={key === k} onClick={() => pick(k)} className={`rounded-full px-3 py-1.5 font-medium ${key === k ? 'bg-black text-white' : 'hover:bg-black/10'}`}>
            {labels[k]}
          </button>
        ))}
      </div>
    </>
  )
}
