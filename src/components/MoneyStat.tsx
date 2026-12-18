import { useId, useState } from "react"

import { useI18n } from "../i18n"
import { useFocusTrap } from "../lib/useFocusTrap"
import type { PriceStats } from "../stats"

/** Value-covered cell with a torn-edge breakdown popover. */
export default function MoneyStat({
  value,
  stats,
}: {
  value: string
  stats: PriceStats
}) {
  const { t, fmt } = useI18n()
  const [open, setOpen] = useState(false)
  const titleId = useId()
  const popRef = useFocusTrap<HTMLDivElement>(open, () => setOpen(false))
  const hasMissing = stats.missingReceipts > 0
  const hasSoon = stats.soon > 0
  const ruleTone = hasMissing ? "bg-signal" : hasSoon ? "bg-warn" : "bg-ink"

  return (
    <div className="relative bg-receipt">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group h-full w-full px-5 py-6 text-left transition-colors hover:bg-lift"
      >
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {t("stats.value")}
          </span>
          <span
            className={`inline-block font-mono text-[9px] leading-none text-muted opacity-60 transition-all group-hover:opacity-100 ${
              open ? "rotate-180" : "rotate-90"
            }`}
          >
            &gt;
          </span>
        </div>
        <div className="mt-3 font-display text-3xl font-extrabold leading-none tracking-tight text-ink">
          {value}
        </div>
      </button>

      {open && (
        <>
          {/* click-away catcher */}
          <button
            type="button"
            aria-label={t("breakdown.close")}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />
          {/* popover — thermal-ticket voice, anchored near the value */}
          <div
            ref={popRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="absolute right-3 top-[calc(100%-6px)] z-50 w-[min(320px,calc(100vw-2rem))] origin-top-right animate-[moneyPop_120ms_ease-out] border-t border-x border-ink bg-paper shadow-[0_12px_28px_-6px_var(--contact),0_2px_6px_var(--contact-soft)]"
          >
            {/* caret */}
            <div className="absolute -top-[5px] right-6 h-2.5 w-2.5 rotate-45 border-l border-t border-ink bg-paper" />

            <div className={`h-[3px] w-full ${ruleTone}`} />

            <div className="px-4 pb-4 pt-3">
              <div className="mb-3 flex items-baseline justify-between gap-2">
                <span
                  id={titleId}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink"
                >
                  {t("breakdown.title")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted tabular-nums">
                  {t("breakdown.items", { count: stats.n })}
                </span>
              </div>

              <dl className="space-y-2 font-mono text-[11px]">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">{t("breakdown.activeCover")}</dt>
                  <dd className="shrink-0 tabular-nums text-ink">
                    <span className="font-bold">{fmt.money(stats.activeValue)}</span>
                    <span className="text-muted"> · {stats.activeCount}</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">{t("breakdown.soonValue")}</dt>
                  <dd className="shrink-0 tabular-nums text-ink">
                    <span className={hasSoon ? "font-bold text-warn" : "font-bold"}>
                      {fmt.money(stats.soonValue)}
                    </span>
                    <span className="text-muted"> · {stats.soon}</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">{t("breakdown.average")}</dt>
                  <dd className="shrink-0 tabular-nums text-ink">
                    {fmt.money(stats.average)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0 text-muted">{t("breakdown.topItem")}</dt>
                  <dd className="min-w-0 truncate text-right tabular-nums text-ink">
                    {stats.topItem
                      ? `${stats.topItem.label} · ${fmt.money(stats.topItem.price)}`
                      : t("breakdown.none")}
                  </dd>
                </div>
              </dl>

              <div className="receipt-dash my-3" />

              <div className="flex items-start gap-2">
                <span
                  className={`mt-[3px] h-2 w-2 shrink-0 ${
                    hasMissing ? "bg-signal" : hasSoon ? "bg-warn" : "bg-ok"
                  }`}
                  aria-hidden
                />
                <div className="min-w-0">
                  <div
                    className={`font-mono text-[11px] font-bold leading-snug ${
                      hasMissing ? "text-signal" : "text-ink"
                    }`}
                  >
                    {hasMissing
                      ? t("breakdown.missingTitle", { count: stats.missingReceipts })
                      : hasSoon
                        ? t("breakdown.soonShare", { pct: stats.soonPct })
                        : t("breakdown.allReady")}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] leading-snug text-muted">
                    {hasMissing
                      ? t("breakdown.missingDetail", { value: fmt.money(stats.missingValue) })
                      : hasSoon
                        ? t("breakdown.soonDetail", {
                            soon: stats.soon,
                            n: stats.n,
                            value: fmt.money(stats.soonValue),
                          })
                        : t("breakdown.allReadyDetail", { count: stats.n })}
                  </div>
                </div>
              </div>
            </div>

            {/* An uneven hand-torn edge — intentionally irregular rather than a repeating zigzag. */}
            <div
              className="relative -mb-[27px] block h-[28px] w-full"
              aria-hidden="true"
            >
              <svg
                className="block h-[28px] w-full overflow-visible"
                viewBox="0 0 320 30"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 0H320V13L306 14L294 18L281 16L266 22L251 19L237 26L221 22L207 28L190 24L174 26L158 20L141 27L123 23L106 28L89 22L73 25L57 19L42 24L26 17L11 20L0 14Z"
                  fill="var(--color-paper)"
                />
                <path
                  d="M0 0V14L11 20L26 17L42 24L57 19L73 25L89 22L106 28L123 23L141 27L158 20L174 26L190 24L207 28L221 22L237 26L251 19L266 22L281 16L294 18L306 14L320 13V0"
                  fill="none"
                  stroke="var(--color-ink)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M42 24l2.1 3.2M104 27l1.7 2.2M173 25l2.4 3.1M235 25l1.9 2.5"
                  stroke="var(--color-ink)"
                  strokeOpacity=".28"
                  strokeWidth=".7"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
