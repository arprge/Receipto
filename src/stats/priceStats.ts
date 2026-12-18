// "Value covered" summary — practical breakdown of active cover, expiring soon,
// highest-value item, and receipt readiness.

import type { WarrantyItem } from "../domain/warranty"
import type { StatModule } from "./types"

export type PriceStats<T = unknown> = {
  n: number
  totalValue: number
  average: number
  activeCount: number
  activeValue: number
  soon: number
  soonValue: number
  soonPct: number
  topItem: { label: string; price: number; item: T } | null
  missingReceipts: number
  missingValue: number
}

export function computePriceStats<T extends { product: string; price: number; receipt: boolean }>(
  covered: { price: number; status: string; item: T }[],
): PriceStats<T> {
  const n = covered.length
  const totalValue = covered.reduce((sum, e) => sum + e.price, 0)
  const average = n ? totalValue / n : 0

  const activeEntries = covered.filter((e) => e.status === "active")
  const soonEntries = covered.filter((e) => e.status === "soon")

  const activeValue = activeEntries.reduce((sum, e) => sum + e.price, 0)
  const soonValue = soonEntries.reduce((sum, e) => sum + e.price, 0)
  const soonPct = totalValue > 0 ? Math.round((soonValue / totalValue) * 100) : 0

  let topEntry: { price: number; item: T } | null = null
  for (const e of covered) {
    if (!topEntry || e.price > topEntry.price) topEntry = e
  }

  const missing = covered.filter((e) => !e.item.receipt)
  const missingValue = missing.reduce((sum, e) => sum + e.price, 0)

  return {
    n,
    totalValue,
    average,
    activeCount: activeEntries.length,
    activeValue,
    soon: soonEntries.length,
    soonValue,
    soonPct,
    topItem: topEntry
      ? { label: topEntry.item.product, price: topEntry.price, item: topEntry.item }
      : null,
    missingReceipts: missing.length,
    missingValue,
  }
}

export const priceCoverStat: StatModule<PriceStats<WarrantyItem>> = {
  id: "price-cover",
  label: "Value covered",
  compute: (ctx) =>
    computePriceStats(
      ctx.covered.map((e) => ({
        price: e.it.price,
        status: e.status,
        item: e.it,
      })),
    ),
}
