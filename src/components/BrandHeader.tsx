import { useEffect, useState } from 'react'

const mapUrl = 'https://www.google.com/maps/place/PRAGA+QUART/@39.4808524,-0.4465503,17z/data=!3m1!4b1!4m6!3m5!1s0xd604fd5a24cb2ed:0x874aa30f6ca41d13!8m2!3d39.4808483!4d-0.4439754!16s%2Fg%2F11j5cflz7r?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D'

function isKitchenOpen() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? 0)
  const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? 0)
  const time = hour * 60 + minute
  return time >= 18 * 60 && time < 22 * 60 + 30
}

export function BrandHeader() {
  const [kitchenOpen, setKitchenOpen] = useState(isKitchenOpen)
  const [menuOpen, setMenuOpen] = useState(false)
  const homeUrl = import.meta.env.BASE_URL

  useEffect(() => {
    const timer = window.setInterval(() => setKitchenOpen(isKitchenOpen()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <>
      <div className="topline"><span>UN LUGAR PARA ALARGAR LA CONVERSACIÓN</span><span className="kitchen-status"><i className={`status-dot${kitchenOpen ? '' : ' closed'}`} /><span>Cocina {kitchenOpen ? 'abierta' : 'cerrada'}</span><b>18:00–22:30</b></span></div>
      <header className="site-header">
        <a className="brand-lockup" href={homeUrl} aria-label="Volver a la web de Praga Quart">
          <img className="brand-mark" src={`${homeUrl}praga-favicon.png`} alt="" />
          <span className="brand-copy"><strong>PRAGA <i>QUART</i></strong><small>CERVECERÍA · DESDE 2012</small></span>
        </a>
        <button className="nav-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        <nav className={`navigation${menuOpen ? ' open' : ''}`} aria-label="Navegación principal">
          <a href={`${homeUrl}#la-casa`} onClick={() => setMenuOpen(false)}>Nuestra casa</a>
          <a href={`${homeUrl}#seleccion`} onClick={() => setMenuOpen(false)}>Nuestras cervezas</a>
          <a className="nav-menu nav-maps" href={mapUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Cómo llegar <span>↗</span></a>
          <a className="nav-menu" href="#carta" onClick={() => setMenuOpen(false)}>Ver la carta <span>↗</span></a>
        </nav>
      </header>
    </>
  )
}
