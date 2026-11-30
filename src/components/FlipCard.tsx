'use client'

import { useId, useState, type ReactNode } from 'react'

export default function FlipCard({ front, back, label }: { front: ReactNode; back: ReactNode; label: string }) {
  const [flipped, setFlipped] = useState(false)
  const detailsId = useId()

  return (
    <div className="flip-card" data-flipped={flipped}>
      <button type="button" className="flip-trigger" aria-expanded={flipped} aria-controls={detailsId}
        aria-label={flipped ? `Свернуть описание ${label}` : `Подробнее о проекте ${label}`} onClick={() => setFlipped(!flipped)}>
        {flipped ? '↶ К обзору' : '↻ Подробнее'}
      </button>
      <div className="flip-deck">
        <div className="flip-face flip-front" aria-hidden={flipped}>{front}</div>
        <div id={detailsId} className="flip-face flip-back" aria-hidden={!flipped}>{back}</div>
      </div>
    </div>
  )
}
