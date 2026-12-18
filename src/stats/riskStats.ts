// Deterministic warranty status cues based on expiry window and receipt status.

import type { WarrantyItem } from "../domain/warranty"
import type { StatModule } from "./types"

export type RiskLevel = "low" | "watch" | "high" | "expired"

export type WarrantyRisk = {
  item: WarrantyItem
  level: RiskLevel
  recommendation: string
}

export function computeWarrantyRisk(
  item: WarrantyItem,
  days: number,
): WarrantyRisk {
  if (days < 0) {
    return {
      item,
      level: "expired",
      recommendation: "Warranty ended — kept in archive for reference.",
    }
  }
  if (!item.receipt) {
    return {
      item,
      level: "high",
      recommendation: "Receipt missing — attach a copy to support claims.",
    }
  }
  if (days <= 60) {
    return {
      item,
      level: "watch",
      recommendation: "Expiring soon — check the item while cover is active.",
    }
  }
  return {
    item,
    level: "low",
    recommendation: "Covered and receipt on file.",
  }
}

export const warrantyRiskStat: StatModule<WarrantyRisk[]> = {
  id: "warranty-risk",
  label: "Cover status",
  compute: (ctx) => ctx.all.map(({ it, days }) => computeWarrantyRisk(it, days)),
}
