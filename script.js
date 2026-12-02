import { products, subcategories } from './src/data/menu.ts'
import { getCurrentPromotion } from './src/services/promotionService.ts'

// Datos del local: cambia este bloque cuando se actualice la información.
const bar = {
  menuUrl: new URL('menu/', document.baseURI).href,
  address: 'Carrer Concórdia, 1, 46930 Quart de Poblet, Valencia',
  mapUrl: 'https://www.google.com/maps/place/PRAGA+QUART/@39.4808524,-0.4465503,17z/data=!3m1!4b1!4m6!3m5!1s0xd604fd5a24cb2ed:0x874aa30f6ca41d13!8m2!3d39.4808483!4d-0.4439754!16s%2Fg%2F11j5cflz7r?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
  hours: [
    ['Domingo – miércoles', '18:00 – 23:00'],
    ['Jueves', '18:00 – 01:00'],
    ['Viernes – sábado', '18:00 – 03:00'],
  ],
  phones: [
    { label: '961 29 65 02', href: 'tel:+34961296502' },
    { label: '+34 625 84 58 60', href: 'tel:+34625845860' },
  ],
  email: 'info@pragavalencia.com',
  website: 'https://pragavalencia.com',
}

document.querySelectorAll('[data-menu-link]').forEach((link) => { link.href = bar.menuUrl })
document.querySelectorAll('[data-address]').forEach((el) => { el.textContent = bar.address })
document.querySelectorAll('[data-map-link]').forEach((link) => { link.href = bar.mapUrl; link.target = '_blank'; link.rel = 'noopener noreferrer' })
document.querySelectorAll('[data-hours]').forEach((el) => {
  el.replaceChildren(...bar.hours.map(([days, hours], index) => {
    const line = document.createElement('span')
    line.className = 'hours-line'
    line.textContent = `${days}: ${hours}`
    return line
  }))
})
document.querySelectorAll('[data-phone-primary]').forEach((link) => { link.textContent = bar.phones[0].label; link.href = bar.phones[0].href })
document.querySelectorAll('[data-phone-secondary]').forEach((link) => { link.textContent = bar.phones[1].label; link.href = bar.phones[1].href })
document.querySelectorAll('[data-email-link]').forEach((link) => { link.textContent = bar.email; link.href = `mailto:${bar.email}` })
document.querySelectorAll('[data-site-link]').forEach((link) => { link.href = bar.website; link.target = '_blank'; link.rel = 'noopener noreferrer' })
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear() })

const promotionBanner = document.querySelector('[data-promotion-banner]')
void getCurrentPromotion().then((promotion) => {
  if (!promotionBanner || !promotion || !promotion.display.homepage) return
  const { content } = promotion
  promotionBanner.hidden = false
  promotionBanner.querySelector('[data-promo-badge]').textContent = content.badge
  promotionBanner.querySelector('[data-promo-badge-note]').textContent = content.badgeNote
  promotionBanner.querySelector('[data-promo-eyebrow]').textContent = content.eyebrow
  promotionBanner.querySelector('[data-promo-title]').textContent = content.title
  promotionBanner.querySelector('[data-promo-description]').textContent = content.description
  promotionBanner.querySelector('[data-promo-offer]').textContent = content.offer
  promotionBanner.querySelector('[data-promo-validity]').textContent = content.validity
  promotionBanner.querySelector('[data-promo-action]').textContent = content.callout
  const promoMenuLink = promotionBanner.querySelector('[data-promo-menu-link]')
  promoMenuLink.href = `${bar.menuUrl}#carta`
  promoMenuLink.querySelector('[data-promo-menu-link-text]').textContent = content.homepageLinkText
  const conditions = promotionBanner.querySelector('[data-promo-conditions]')
  conditions.replaceChildren(...content.conditions.map((condition) => {
    const item = document.createElement('li')
    item.textContent = condition
    return item
  }))
  conditions.hidden = content.conditions.length === 0
})

const kitchenStatus = document.querySelector('[data-kitchen-status]')
const updateKitchenStatus = () => {
  if (!kitchenStatus) return
  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const hour = Number(timeParts.find((part) => part.type === 'hour')?.value ?? 0)
  const minute = Number(timeParts.find((part) => part.type === 'minute')?.value ?? 0)
  const time = hour * 60 + minute
  const open = time >= 18 * 60 && time < 22 * 60 + 30
  const label = kitchenStatus.querySelector('[data-kitchen-label]')
  const dot = kitchenStatus.querySelector('.status-dot')
  if (label) label.textContent = `Cocina ${open ? 'abierta' : 'cerrada'}`
  if (dot) dot.classList.toggle('closed', !open)
}
updateKitchenStatus()
window.setInterval(updateKitchenStatus, 30_000)

const toggle = document.querySelector('.nav-toggle')
const navigation = document.querySelector('.navigation')
toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true'
  toggle.setAttribute('aria-expanded', String(!expanded))
  toggle.setAttribute('aria-label', expanded ? 'Abrir menú de navegación' : 'Cerrar menú de navegación')
  navigation.classList.toggle('open', !expanded)
})
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open')
  toggle.setAttribute('aria-expanded', 'false')
  toggle.setAttribute('aria-label', 'Abrir menú de navegación')
}))

const productImages = import.meta.glob('./src/assets/products/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

function renderBeerCarousel() {
  const track = document.querySelector('[data-beer-track]')
  if (!track) return

  const subcategoryById = new Map(subcategories.map((subcategory) => [subcategory.id, subcategory]))
  const beerChoices = products.filter((product) => {
    const subcategory = subcategoryById.get(product.subcategoryId)
    return (subcategory?.categoryId === 'cervezas' && subcategory.id !== 'sidras')
      || subcategory?.id === 'cerveza-sin-alcohol'
  })
  const brandGroups = [
    ['el-aguila-', 'el-aguila'],
    ['amstel-', 'amstel'],
    ['cruzcampo-', 'cruzcampo'],
    ['paulaner-', 'paulaner'],
    ['heineken', 'heineken'],
    ['desperados', 'desperados'],
    ['tyris-', 'tyris'],
    ['leffe-', 'leffe'],
  ]
  const preferredBeers = new Map([
    ['el-aguila', 'el-aguila-sin-filtrar'],
    ['amstel', 'amstel-oro-tostada'],
    ['paulaner', 'paulaner-weissbier'],
    ['tyris', 'tyris-ipa'],
    ['leffe', 'leffe-blonde'],
  ])
  const brandKey = (product) => brandGroups.find(([prefix]) => product.id.startsWith(prefix))?.[1] ?? product.id
  const uniqueBeers = new Map()
  beerChoices.forEach((product) => {
    const key = brandKey(product)
    const current = uniqueBeers.get(key)
    if (!current || preferredBeers.get(key) === product.id) uniqueBeers.set(key, product)
  })
  const beerProducts = [...uniqueBeers.values()]

  const cards = beerProducts.map((product, index) => {
    const card = document.createElement('article')
    card.className = 'beer-card'
    card.setAttribute('role', 'listitem')
    card.style.setProperty('--entry-delay', `${Math.min(index % 4, 3) * 45}ms`)

    const imageStage = document.createElement('div')
    imageStage.className = 'beer-image'
    const imageUrl = product.imagePath ? productImages[`./src/assets/${product.imagePath}`] : undefined

    if (imageUrl) {
      const image = document.createElement('img')
      image.src = imageUrl
      image.alt = `${product.name}, cerveza de la carta de Praga Quart`
      image.loading = 'lazy'
      image.decoding = 'async'
      imageStage.append(image)
    } else {
      const placeholder = document.createElement('div')
      placeholder.className = 'beer-placeholder'
      placeholder.setAttribute('aria-hidden', 'true')
      imageStage.append(placeholder)
    }

    const subcategory = subcategoryById.get(product.subcategoryId)
    const styleLabel = document.createElement('span')
    styleLabel.textContent = subcategory?.name ?? 'Nuestra selección'
    imageStage.append(styleLabel)

    const info = document.createElement('div')
    info.className = 'beer-info'
    const name = document.createElement('h3')
    name.textContent = product.name
    const number = document.createElement('span')
    number.className = 'beer-mark'
    number.textContent = String(index + 1).padStart(2, '0')
    info.append(name, number)
    card.append(imageStage, info)
    return card
  })

  track.replaceChildren(...cards)
  const counter = document.querySelector('[data-beer-count]')
  const previous = document.querySelector('[data-beer-prev]')
  const next = document.querySelector('[data-beer-next]')
  let activeIndex = 0
  let isAnimating = false
  let pointer = null
  let dragFrame = 0
  let pendingDrag = null
  const pendingMoves = []

  const renderStack = () => {
    cards.forEach((card, index) => {
      const distance = (index - activeIndex + cards.length) % cards.length
      card.classList.remove('stack-active', 'stack-next', 'stack-third', 'stack-back', 'swipe-out-left', 'swipe-out-right', 'is-promoting')
      card.style.removeProperty('transform')
      card.style.removeProperty('opacity')
      card.style.removeProperty('will-change')
      card.classList.add(distance === 0 ? 'stack-active' : distance === 1 ? 'stack-next' : distance === 2 ? 'stack-third' : 'stack-back')
      card.setAttribute('aria-hidden', String(distance !== 0))
    })
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`
    previous.disabled = cards.length < 2
    next.disabled = cards.length < 2
  }

  const advance = (direction) => {
    if (cards.length < 2) return
    if (isAnimating) {
      pendingMoves.push(direction)
      return
    }
    if (dragFrame) window.cancelAnimationFrame(dragFrame)
    dragFrame = 0
    pendingDrag = null
    isAnimating = true
    const incomingIndex = (activeIndex + direction + cards.length) % cards.length
    const outgoingCard = cards[activeIndex]
    const incomingCard = cards[incomingIndex]
    track.classList.remove('is-dragging')
    outgoingCard.style.willChange = 'transform, opacity'
    incomingCard.style.willChange = 'transform, opacity'
    outgoingCard.style.removeProperty('transform')
    incomingCard.style.removeProperty('transform')
    incomingCard.style.removeProperty('opacity')
    outgoingCard.classList.add(direction > 0 ? 'swipe-out-left' : 'swipe-out-right')
    incomingCard.classList.add('is-promoting')
    activeIndex = incomingIndex
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`
    window.setTimeout(() => {
      renderStack()
      isAnimating = false
      if (pendingMoves.length) advance(pendingMoves.shift())
    }, 430)
  }

  const resetDrag = () => {
    if (dragFrame) window.cancelAnimationFrame(dragFrame)
    dragFrame = 0
    pendingDrag = null
    cards.forEach((card) => {
      card.style.removeProperty('transform')
      card.style.removeProperty('opacity')
      card.style.removeProperty('will-change')
    })
    track.classList.remove('is-dragging')
    pointer = null
  }

  track.addEventListener('pointerdown', (event) => {
    if (event.button > 0 || event.target.closest('button')) return
    pointer = { id: event.pointerId, startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, dragging: false, deferred: isAnimating }
    track.setPointerCapture(event.pointerId)
  })

  track.addEventListener('pointermove', (event) => {
    if (!pointer || pointer.id !== event.pointerId) return
    pointer.dx = event.clientX - pointer.startX
    pointer.dy = event.clientY - pointer.startY
    if (!pointer.dragging && Math.abs(pointer.dx) > 7 && Math.abs(pointer.dx) > Math.abs(pointer.dy) * 1.15) {
      pointer.dragging = true
      track.classList.add('is-dragging')
    }
    if (!pointer.dragging) return
    if (pointer.deferred || isAnimating) return
    event.preventDefault()
    pendingDrag = { dx: pointer.dx, dy: pointer.dy }
    if (dragFrame) return
    dragFrame = window.requestAnimationFrame(() => {
      dragFrame = 0
      if (!pendingDrag || isAnimating) return
      const { dx, dy } = pendingDrag
      pendingDrag = null
      const activeCard = cards[activeIndex]
      const incomingIndex = (activeIndex + (dx < 0 ? 1 : -1) + cards.length) % cards.length
      const incomingCard = cards[incomingIndex]
      activeCard.style.willChange = 'transform'
      incomingCard.style.willChange = 'transform, opacity'
      const progress = Math.min(1, Math.abs(dx) / Math.max(track.clientWidth * 0.42, 120))
      const lift = Math.max(-8, Math.min(8, dy * 0.05))
      activeCard.style.transform = `translate3d(calc(-50% + ${dx}px), ${lift}px, 38px) rotateZ(${dx * 0.035}deg) scale(1.01)`
      incomingCard.style.transform = `translate3d(calc(-50% + ${16 * (1 - progress)}px), ${8 * (1 - progress)}px, ${20 * progress}px) rotateZ(${2 * (1 - progress)}deg) scale(${0.96 + 0.04 * progress})`
      incomingCard.style.opacity = String(0.72 + 0.28 * progress)
    })
  })

  track.addEventListener('pointerup', (event) => {
    if (!pointer || pointer.id !== event.pointerId) return
    const { dx, dragging } = pointer
    pointer = null
    if (dragging && Math.abs(dx) > Math.max(track.clientWidth * 0.18, 58)) advance(dx < 0 ? 1 : -1)
    else resetDrag()
  })
  track.addEventListener('pointercancel', (event) => {
    if (pointer?.id === event.pointerId) resetDrag()
  })
  track.addEventListener('dragstart', (event) => event.preventDefault())
  track.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    advance(event.key === 'ArrowRight' ? 1 : -1)
  })
  previous.addEventListener('click', () => advance(-1))
  next.addEventListener('click', () => advance(1))
  renderStack()
}

renderBeerCarousel()
