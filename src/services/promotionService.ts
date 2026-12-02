import type { Promotion } from '../data/promotion'
import { promotions } from '../data/promotion'

/**
 * Single access point for the current promotion.
 * Replace this implementation with an API/database query when that backend is ready.
 */
export async function getCurrentPromotion(now = new Date()): Promise<Promotion | null> {
  const timestamp = now.getTime()
  return promotions
    .filter((promotion) => {
      if (!promotion.enabled) return false
      return timestamp >= new Date(promotion.startsAt).getTime()
        && timestamp < new Date(promotion.endsAt).getTime()
    })
    .sort((a, b) => b.priority - a.priority)[0] ?? null
}
