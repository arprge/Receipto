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
    <div className="relative mb-3 border-t border-line pt-3">
      <div className="flex items-start gap-2">
        <span className={`mt-0.5 h-2 w-2 shrink-0 ${tone}`} aria-hidden />
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {t(`risk.${risk.level}.label`)}
          </div>
          <div
            role="tooltip"
            className="pointer-events-none absolute left-0 right-0 top-full z-20 mt-1 border border-line bg-paper px-3 py-2 opacity-0 shadow-[0_8px_18px_-4px_var(--contact)] transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            <p className="font-mono text-[11px] leading-snug text-ink">
              {t(`risk.${risk.level}.rec`)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
