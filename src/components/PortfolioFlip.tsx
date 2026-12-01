'use client'

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'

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
  const [dragOffset, setDragOffset] = useState<number>()
  const drag = useRef<{
    id: number; x: number; y: number; left: number; width: number; moving: boolean
  } | null>(null)
  const skipClick = useRef(false)
  const next = active === 1 ? 0 : 1

  useEffect(() => {
    // Preserve existing links to sections and headings, including direct visits.
    function followHash() {
      drag.current = null
      setDragOffset(undefined)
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

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const panel = faces.current[0]?.getBoundingClientRect()
    if (!panel || !deck.current) return
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: panel.left - deck.current.getBoundingClientRect().left,
      width: panel.width, moving: false,
    }
    skipClick.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.moving) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return
      skipClick.current = true
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null
        return
      }
      start.moving = true
    }
    setDragOffset(Math.max(-start.width, Math.min(0, start.left + dx)))
  }

  function finishDrag(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current
    if (!start || start.id !== event.pointerId) return
    drag.current = null
    setDragOffset(undefined)
    if (event.type !== 'pointerup') {
      skipClick.current = true
      return
    }
    // A touch release on the moving handle does not always generate a click.
    skipClick.current = true
    const dx = event.clientX - start.x
    const tap = !start.moving && Math.max(Math.abs(dx), Math.abs(event.clientY - start.y)) < 6
    const inward = active === 1 ? dx : -dx
    if (tap || (start.moving && inward >= Math.min(56, start.width * 0.16))) turnPage()
  }

  return (
    <div ref={deck} className="portfolio-flip" data-side={active === null ? undefined : sides[active].id}>
      <div className="portfolio-scene" style={{ height }}>
        <div className="portfolio-sheet" data-dragging={dragOffset !== undefined}
          style={dragOffset === undefined ? undefined : { transform: `translateX(${dragOffset}px)` }}>
          {active !== null && (
            <button type="button" className="portfolio-edge"
              aria-label={next === 1 ? 'Показать опыт работы' : 'Вернуться к проектам'}
              aria-controls={sides[next].id + '-panel'}
              onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={finishDrag}
              onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
              onClick={event => {
                if (event.detail === 0 || !skipClick.current) turnPage()
                skipClick.current = false
              }}>
              <span>{sides[next].label}</span>
            </button>
          )}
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
  )
}
