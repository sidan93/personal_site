'use client'

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'

type Side = { id: string; label: string; action: string; content: ReactNode }

// React 18 emits the native inert attribute when its value is an empty string.
const inertFace: Record<string, string> = { inert: '' }

export default function SlidingPanel({ variant, sides }: { variant: 'profile' | 'portfolio'; sides: [Side, Side] }) {
  const [active, setActive] = useState<number | null>(null)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [height, setHeight] = useState<number>()
  const faces = useRef<(HTMLDivElement | null)[]>([])
  const deck = useRef<HTMLDivElement>(null)
  const [dragOffset, setDragOffset] = useState<number>()
  const drag = useRef<{
    id: number; x: number; y: number; left: number; width: number; moving: boolean; onEdge: boolean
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
      setAnchor(index >= 0 ? target : null)
      if (index >= 0) {
        setActive(index)
      } else {
        setActive(current => current ?? 0)
      }
    }
    followHash()
    window.addEventListener('hashchange', followHash)
    return () => window.removeEventListener('hashchange', followHash)
  }, [])

  useEffect(() => {
    if (!anchor || active === null || !faces.current[active]?.contains(anchor)) return
    // The static page stacks both faces. Scroll after hydration places them side by side.
    const frame = requestAnimationFrame(() => {
      anchor.scrollIntoView({ block: 'start', inline: 'nearest' })
      if (anchor.hasAttribute('tabindex')) anchor.focus({ preventScroll: true })
      setAnchor(null)
    })
    return () => cancelAnimationFrame(frame)
  }, [active, anchor])

  useEffect(() => {
    if (active === null || variant === 'profile') return
    const face = faces.current[active]
    if (!face) return
    const measure = () => setHeight(face.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(face)
    return () => observer.disconnect()
  }, [active, variant])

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

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const target = event.target as HTMLElement
    const edge = target.closest('button.portfolio-edge')
    if (!edge && (variant !== 'profile' || event.pointerType === 'mouse' || target.closest('a, button'))) return
    const panel = faces.current[0]?.getBoundingClientRect()
    if (!panel || !deck.current) return
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: panel.left - deck.current.getBoundingClientRect().left,
      width: panel.width, moving: false, onEdge: !!edge,
    }
    skipClick.current = false
    edge?.setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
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
      if (!start.onEdge) event.currentTarget.setPointerCapture(event.pointerId)
    }
    setDragOffset(Math.max(-start.width, Math.min(0, start.left + dx)))
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (!start || start.id !== event.pointerId) return
    if (event.type === 'lostpointercapture' && event.currentTarget.hasPointerCapture(event.pointerId)) return
    drag.current = null
    setDragOffset(undefined)
    if (event.type !== 'pointerup') {
      skipClick.current = true
      return
    }
    // A touch release on the moving handle does not always generate a click.
    skipClick.current = true
    const dx = event.clientX - start.x
    const tap = start.onEdge && !start.moving && Math.max(Math.abs(dx), Math.abs(event.clientY - start.y)) < 6
    const inward = active === 1 ? dx : -dx
    if (tap || (start.moving && inward >= Math.min(56, start.width * 0.16))) turnPage()
  }

  return (
    <div ref={deck} className={`sliding-panel ${variant}-flip`} data-side={active === null ? undefined : sides[active].id}
      data-back={active === 1}>
      <div className="portfolio-scene" style={{ height }}>
        <div className="portfolio-sheet" data-dragging={dragOffset !== undefined}
          onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={finishDrag}
          onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
          style={dragOffset === undefined ? undefined : { transform: `translateX(${dragOffset}px)` }}>
          {active !== null && (
            <button type="button" className="portfolio-edge"
              aria-label={sides[next].action}
              aria-controls={sides[next].id + '-panel'}
              onClick={event => {
                if (event.detail === 0 || !skipClick.current) turnPage()
                skipClick.current = false
              }}>
              <span>{sides[next].label}</span>
            </button>
          )}
          {sides.map(({ id, content }, index) => {
            const inactive = active !== null && active !== index
            return (
              <div key={id} id={id + '-panel'} className="portfolio-face"
                aria-hidden={inactive} {...(inactive ? inertFace : {})}
                ref={el => { faces.current[index] = el }}>
                {content}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
