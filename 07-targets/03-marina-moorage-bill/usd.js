// Both desks read the same field. Keep their dollar formatting in one place.
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
export const money = dollars.format

export function amount(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}
