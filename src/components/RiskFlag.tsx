import { useI18n } from "../i18n"
import type { WarrantyRisk } from "../stats"

/** Persistent service-priority dot with a hover/focus-revealed recommendation. */
export default function RiskFlag({ risk }: { risk: WarrantyRisk }) {
  const { t } = useI18n()
  const tone =
    risk.level === "high" || risk.level === "expired"
      ? "bg-signal text-white"
      : risk.level === "watch"
        ? "bg-warn text-ink"
        : "bg-muted/70 text-white"

  return (
    <div
      className="mb-3 border-t border-line pt-3"
      title={t(`risk.${risk.level}.rec`)}
    >
      <div className="flex items-start gap-2">
        <span className={`mt-0.5 h-2 w-2 shrink-0 ${tone}`} aria-hidden />
        <div className="min-w-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          {t(`risk.${risk.level}.label`)}
        </div>
      </div>
    </div>
  )
}
