'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const sides = [
  { id: 'projects', label: 'Проекты' },
  { id: 'experience', label: 'Опыт работы' },
]

// React 18 emits the native inert attribute when its value is an empty string.
const inertFace: Record<string, string> = { inert: '' }

export default function PortfolioFlip({ projects, experience }: { projects: ReactNode; experience: ReactNode }) {
  const [active, setActive] = useState<number | null>(null)
  const [height, setHeight] = useState<number>()
  const faces = useRef<(HTMLDivElement | null)[]>([])
  const deck = useRef<HTMLDivElement>(null)
  const next = active === 1 ? 0 : 1

  useEffect(() => {
    // Preserve existing links to sections and headings, including direct visits.
    function followHash() {
      const target = document.getElementById(window.location.hash.slice(1))
      const index = target ? faces.current.findIndex(face => face?.contains(target)) : -1
      if (index >= 0) {
        setActive(index)
        requestAnimationFrame(() => target?.scrollIntoView())
      } else {
        setActive(current => current ?? 0)
      }
    }
    followHash()
    window.addEventListener('hashchange', followHash)
    return () => window.removeEventListener('hashchange', followHash)
  }, [])

  useEffect(() => {
    if (active === null) return
    const face = faces.current[active]
    if (!face) return
    const measure = () => setHeight(face.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(face)
    return () => observer.disconnect()
  }, [active])

  function turnPage() {
    // A turn from further down the sheet should open the next side at its heading.
    const sheet = deck.current
    if (sheet && sheet.getBoundingClientRect().top < 0) {
      sheet.scrollIntoView({ block: 'start' })
    }
    setActive(next)
    const target = document.getElementById(window.location.hash.slice(1))
    if (target && faces.current.some(face => face?.contains(target))) {
      window.history.replaceState(window.history.state, '', '#' + sides[next].id)
    }
  }

  return (
    <div ref={deck} className="portfolio-flip" data-side={active === null ? undefined : sides[active].id}>
      {active !== null && (
        <button type="button" className="portfolio-edge"
          aria-label={next === 1 ? 'Показать опыт работы' : 'Вернуться к проектам'}
          aria-controls={sides[next].id + '-panel'} onClick={turnPage}>
          <span>{sides[next].label}</span>
        </button>
      )}
      <div className="portfolio-viewport">
        <div className="portfolio-scene" style={{ height }}>
          <div className="portfolio-sheet">
            {sides.map(({ id }, index) => {
              const inactive = active !== null && active !== index
              return (
                <div key={id} id={id + '-panel'} className="portfolio-face"
                  aria-hidden={inactive} {...(inactive ? inertFace : {})}
                  ref={el => { faces.current[index] = el }}>
                  {index === 0 ? projects : experience}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
