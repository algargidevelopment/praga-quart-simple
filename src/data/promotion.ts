export type Promotion = {
  id: string
  enabled: boolean
  priority: number
  startsAt: string
  endsAt: string
  productIds: string[]
  content: {
    badge: string
    badgeNote: string
    eyebrow: string
    title: string
    description: string
    offer: string
    validity: string
    callout: string
    homepageLinkText: string
    conditions: string[]
  }
  display: {
    homepage: boolean
    menu: boolean
    menuPopup: boolean
    popupOncePerSession: boolean
  }
}

/*
 * CATÁLOGO EDITABLE DE PROMOCIONES
 * Para cambiar la oferta, actualiza este registro. Las fechas usan hora de Valencia.
 * `endsAt` es exclusivo: la promoción deja de mostrarse justo a esa hora.
 * `conditions` admite una lista de condiciones adicionales; puede quedarse vacía.
 * En el futuro, `src/services/promotionService.ts` podrá leer estos mismos campos de la base de datos.
 */
export const promotions: Promotion[] = [
  {
    id: '2x1-nachos-guacamole-diciembre-2026',
    enabled: true,
    priority: 100,
    startsAt: '2026-12-02T00:00:00+01:00',
    endsAt: '2026-12-07T00:00:00+01:00',
    productIds: ['nachos-guacamole-picogallo'],
    content: {
      badge: '2×1',
      badgeNote: '2.ª GRATIS',
      eyebrow: 'PROMOCIÓN DE ESTA SEMANA',
      title: 'Nachos Guacamole Picogallo',
      description: 'Pide una ración y te invitamos a la segunda.',
      offer: '2 raciones por 9 €',
      validity: 'Válida hasta el domingo 6 de diciembre',
      callout: '¡El doble de nachos, por el precio de uno!',
      homepageLinkText: 'Ver la carta',
      conditions: [],
    },
    display: {
      homepage: true,
      menu: true,
      menuPopup: true,
      popupOncePerSession: true,
    },
  },
]
