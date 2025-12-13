/**
 * Generate a random 5-digit promo code (00000-99999)
 */
export function generatePromoCode(): string {
  const code = Math.floor(Math.random() * 100000)
  return code.toString().padStart(5, '0')
}

