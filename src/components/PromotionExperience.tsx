import { useEffect, useState } from 'react'
import type { Promotion } from '../data/promotion'
import { getCurrentPromotion } from '../services/promotionService'

export function PromotionExperience() {
  const [promotion, setPromotion] = useState<Promotion | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    void getCurrentPromotion().then((current) => {
      if (cancelled || !current) return
      setPromotion(current)
      if (!current.display.menuPopup) return
      const seenKey = `praga-promotion-seen-${current.id}`
      const alreadySeen = current.display.popupOncePerSession && window.sessionStorage.getItem(seenKey)
      if (!alreadySeen) {
        if (current.display.popupOncePerSession) window.sessionStorage.setItem(seenKey, 'true')
        setIsOpen(true)
      }
    })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  if (!promotion || !promotion.display.menu) return null

  const { content } = promotion

  return (
    <>
      <section className="menu-promotion" aria-labelledby="menu-promo-title">
        <div className="menu-promo-badge">{content.badge}<small>{content.badgeNote}</small></div>
        <div className="menu-promo-copy">
          <p className="eyebrow dark-eyebrow">✳ {content.eyebrow}</p>
          <h2 id="menu-promo-title">{content.title}</h2>
          <p>{content.description}</p>
          <strong className="menu-promo-offer">{content.offer}</strong>
          <span>{content.validity}</span>
          {content.conditions.length > 0 && <ul className="promo-conditions">{content.conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>}
        </div>
        <p className="menu-promo-cta"><span aria-hidden="true">✳</span>{content.callout}</p>
      </section>

      {isOpen && (
        <div className="promotion-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false) }}>
          <section className="promotion-dialog" role="dialog" aria-modal="true" aria-labelledby="promo-dialog-title" aria-describedby="promo-dialog-description">
            <button className="promotion-close" type="button" aria-label="Cerrar promoción" onClick={() => setIsOpen(false)}>×</button>
            <p className="eyebrow">✳ {content.eyebrow}</p>
            <span className="promotion-dialog-badge">{content.badge}<small>{content.badgeNote}</small></span>
            <h2 id="promo-dialog-title">{content.title}</h2>
            <p id="promo-dialog-description">{content.description}</p>
            <strong className="promotion-dialog-offer">{content.offer}</strong>
            <span className="promotion-dialog-validity">{content.validity}</span>
            {content.conditions.length > 0 && <ul className="promo-conditions promo-dialog-conditions">{content.conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>}
            <p className="promotion-dialog-cta"><span aria-hidden="true">✳</span>{content.callout}</p>
          </section>
        </div>
      )}
    </>
  )
}
