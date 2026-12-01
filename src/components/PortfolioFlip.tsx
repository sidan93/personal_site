'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

const sides = [
  { id: 'projects', label: 'Проекты' },
  { id: 'experience', label: 'Работа' },
]

// React 18 emits the native inert attribute when its value is an empty string.
const inertFace: Record<string, string> = { inert: '' }

export default function PortfolioFlip({ projects, experience }: { projects: ReactNode; experience: ReactNode }) {
  const [active, setActive] = useState<number | null>(null)
  const [height, setHeight] = useState<number>()
  const faces = useRef<(HTMLDivElement | null)[]>([])
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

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

  function select(index: number) {
    setActive(index)
    const target = document.getElementById(window.location.hash.slice(1))
    if (target && faces.current.some(face => face?.contains(target))) {
      window.history.replaceState(window.history.state, '', '#' + sides[index].id)
    }
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowRight': next = 1 - index; break
      case 'Home': next = 0; break
      case 'End': next = 1; break
      default: return
    }
    event.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="portfolio-flip" data-side={active === null ? undefined : sides[active].id}>
      {active !== null && (
        <div className="portfolio-tabs" role="tablist" aria-label="Раздел портфолио">
          {sides.map(({ id, label }, index) => (
            <button key={id} id={id + '-tab'} type="button" role="tab"
              className={index === active ? 'project-link' : 'flip-trigger'}
              ref={el => { tabs.current[index] = el }}
              aria-controls={id + '-panel'} aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => select(index)} onKeyDown={event => onTabKey(event, index)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="portfolio-viewport">
        <div className="portfolio-scene" style={{ height }}>
          <div className="portfolio-sheet">
            {sides.map(({ id }, index) => {
              const inactive = active !== null && active !== index
              return (
                <div key={id} id={id + '-panel'} className="portfolio-face"
                  role={active === null ? undefined : 'tabpanel'}
                  aria-labelledby={active === null ? undefined : id + '-tab'}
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
