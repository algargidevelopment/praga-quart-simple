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
