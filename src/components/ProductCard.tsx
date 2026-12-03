import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Product } from '../data/menu'

type Props = { product: Product; photo?: string }

export function ProductCard({ product, photo }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const originRectRef = useRef<DOMRect | null>(null)
  const animationRef = useRef<Animation | null>(null)
  const closingRef = useRef(false)
  const firstPrice = product.formats[0]
  const displayPrice = firstPrice
    ? `${product.formats.length > 1 ? 'Desde ' : ''}${firstPrice.price.toFixed(2)} €`
    : 'Consultar'
  const visibleFormats = product.formats.filter((format) => format.name.trim().toLocaleLowerCase('es') !== 'unidad')

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const origin = originRectRef.current
    if (!isOpen || !dialog || !origin || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = dialog.getBoundingClientRect()
    const dx = origin.left - target.left
    const dy = origin.top - target.top
    const sx = Math.max(.08, origin.width / target.width)
    const sy = Math.max(.08, origin.height / target.height)
    dialog.style.willChange = 'transform, opacity'
    const animation = dialog.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
      { transform: 'translate(0, 0) scale(1, 1)' },
    ], { duration: 440, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' })
    animationRef.current = animation
    animation.onfinish = () => {
      dialog.style.willChange = ''
      if (closingRef.current) {
        closingRef.current = false
        animationRef.current = null
        setIsOpen(false)
        requestAnimationFrame(() => triggerRef.current?.focus())
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  function close() {
    if (closingRef.current) return
    const dialog = dialogRef.current
    const animation = animationRef.current
    if (!dialog || !animation || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      closingRef.current = false
      setIsOpen(false)
      requestAnimationFrame(() => triggerRef.current?.focus())
      return
    }

    closingRef.current = true
    dialog.style.willChange = 'transform, opacity'
    backdropRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in' })
    animation.reverse()
  }

  function open() {
    const trigger = triggerRef.current
    if (!trigger) return
    originRectRef.current = trigger.getBoundingClientRect()
    closingRef.current = false
    setIsOpen(true)
  }

  return (
    <article className={`product-card ${photo ? 'has-photo' : 'no-photo'}`}>
      <button ref={triggerRef} type="button" className="product-card-trigger" aria-haspopup="dialog" aria-label={`Ver detalles de ${product.name}`} onClick={open}>
        {photo ? (
          <div className="product-photo">
            <img src={photo} alt="" loading="lazy" decoding="async" width="640" height="360" />
            <div className="product-photo-overlay">
              <strong className="photo-price">{displayPrice}</strong>
              <div className="photo-caption"><span>PRAGA · SELECCIÓN</span><h3>{product.name}</h3>{product.description && <p>{product.description}</p>}</div>
            </div>
          </div>
        ) : (
          <div className="product-detail">
            <div className="product-title-line"><h3>{product.name}</h3><span className="leader" /><strong className="product-price">{displayPrice}</strong></div>
            {product.description && <p className="product-description">{product.description}</p>}
          </div>
        )}
        {photo && <div className="product-detail">
          {visibleFormats.length > 1 && <div className={`product-formats ${visibleFormats.length === 2 ? 'product-formats-pair' : ''}`}>{visibleFormats.map((format) => <span key={format.name} title={format.name}><span className="format-label">{format.name}</span><b>{format.price.toFixed(2)} €</b></span>)}</div>}
          {visibleFormats.length === 1 && product.formats.length > 1 && <div className="product-formats"><span>{visibleFormats[0].name}<b>{visibleFormats[0].price.toFixed(2)} €</b></span></div>}
          {visibleFormats.length === 1 && product.formats.length === 1 && <span className="format-note">{visibleFormats[0].name}</span>}
        </div>}
        {!photo && <div className="product-card-meta">
          {visibleFormats.length > 1 && <div className={`product-formats ${visibleFormats.length === 2 ? 'product-formats-pair' : ''}`}>{visibleFormats.map((format) => <span key={format.name}><span className="format-label">{format.name}</span><b>{format.price.toFixed(2)} €</b></span>)}</div>}
          {visibleFormats.length === 1 && product.formats.length === 1 && <span className="format-note">{visibleFormats[0].name}</span>}
        </div>}
        <span className="product-card-hint" aria-hidden="true">Ver detalle <span>↗</span></span>
      </button>

      {isOpen && createPortal(<div ref={backdropRef} className="product-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
        <section ref={dialogRef} className="product-dialog" role="dialog" aria-modal="true" aria-labelledby={`product-dialog-title-${product.id}`}>
          <button ref={closeRef} type="button" className="product-dialog-close" onClick={close} aria-label="Cerrar detalles">×</button>
          <div className="product-dialog-image">
            {photo ? <img src={photo} alt={product.name} /> : <div className="product-dialog-placeholder" aria-hidden="true"><span className="placeholder-sparkle">✳</span><span className="placeholder-glass">◡</span><span className="placeholder-label">PRAGA · QUART</span></div>}
            <span className="product-dialog-kicker">UNA ELECCIÓN DE LA CASA</span>
          </div>
          <div className="product-dialog-content">
            <p className="eyebrow">{product.style || 'SELECCIÓN PRAGA'}</p>
            <h2 id={`product-dialog-title-${product.id}`}>{product.name}</h2>
            <p className="product-dialog-description">{product.detailDescription || product.description || `Descubre ${product.name} en Praga Quart y pregunta a nuestro equipo por los detalles de esta referencia.`}</p>
            <div className="product-facts">
              {product.origin && <div><span>Procedencia</span><b>{product.origin}</b></div>}
              {product.abv && <div><span>Graduación</span><b>{product.abv}</b></div>}
            </div>
            <div className="product-dialog-formats">
              <span className="product-dialog-section-title">Formatos y precios</span>
              {product.formats.length ? product.formats.map((format) => <div key={format.name}><span>{format.name}</span><b>{format.price.toFixed(2)} €</b></div>) : <p>Consulta disponibilidad y precio en el local.</p>}
            </div>
            <p className="product-allergen-note">¿Necesitas información sobre alérgenos o ingredientes? Consúltala con nuestro equipo.</p>
          </div>
        </section>
      </div>, document.body)}
    </article>
  )
}
