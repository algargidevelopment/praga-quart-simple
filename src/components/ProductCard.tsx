import type { Product } from '../data/menu'

type Props = { product: Product; photo?: string }

export function ProductCard({ product, photo }: Props) {
  const firstPrice = product.formats[0]
  const displayPrice = firstPrice
    ? `${product.formats.length > 1 ? 'Desde ' : ''}${firstPrice.price.toFixed(2)} €`
    : 'Consultar'
  const visibleFormats = product.formats.filter((format) => format.name.trim().toLocaleLowerCase('es') !== 'unidad')

  return (
    <article className={`product-card ${photo ? 'has-photo' : 'no-photo'}`}>
      {photo && (
        <div className="product-photo">
          <img src={photo} alt="" loading="lazy" decoding="async" width="640" height="360" />
          <div className="product-photo-overlay">
            <strong className="photo-price">{displayPrice}</strong>
            <div className="photo-caption">
              <span>PRAGA · SELECCIÓN</span>
              <h3>{product.name}</h3>
              {product.description && <p>{product.description}</p>}
            </div>
          </div>
        </div>
      )}
      <div className="product-detail">
        {!photo && <>
          <div className="product-title-line"><h3>{product.name}</h3><span className="leader" /><strong className="product-price">{displayPrice}</strong></div>
          {product.description && <p className="product-description">{product.description}</p>}
        </>}
        {visibleFormats.length > 1 && <div className={`product-formats ${visibleFormats.length === 2 ? 'product-formats-pair' : ''}`}>{visibleFormats.map((format) => <span key={format.name} title={format.name}><span className="format-label">{format.name}</span><b>{format.price.toFixed(2)} €</b></span>)}</div>}
        {visibleFormats.length === 1 && product.formats.length > 1 && <div className="product-formats"><span>{visibleFormats[0].name}<b>{visibleFormats[0].price.toFixed(2)} €</b></span></div>}
        {visibleFormats.length === 1 && product.formats.length === 1 && <span className="format-note">{visibleFormats[0].name}</span>}
      </div>
    </article>
  )
}
