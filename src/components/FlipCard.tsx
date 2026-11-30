'use client'

import { useId, useState, type ReactNode } from 'react'

export default function FlipCard({ front, back, label, children }: {
  front: string; back: string; label: string; children?: ReactNode
}) {
  const [flipped, setFlipped] = useState(false)
  const detailsId = useId()

  return (
    <div className="flip-card" data-flipped={flipped}>
      <div className="flip-deck">
        <p className="flip-face" aria-hidden={flipped}>{front}</p>
        <p id={detailsId} className="flip-face" aria-hidden={!flipped}>{back}</p>
      </div>
      <div className="project-actions">
        {children}
        <button type="button" className="flip-trigger" aria-expanded={flipped} aria-controls={detailsId}
          aria-label={flipped ? `Свернуть описание ${label}` : `Подробнее о проекте ${label}`} onClick={() => setFlipped(!flipped)}>
          {flipped ? 'К обзору' : 'Подробнее'} <span aria-hidden="true">{flipped ? '−' : '+'}</span>
        </button>
      </div>
    </div>
  )
}
