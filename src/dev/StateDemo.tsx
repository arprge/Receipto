// Self-contained state & accessibility demo. To remove: delete src/dev/ and
// the two lines marked "DEMO" in src/components/Header.tsx.
import { useEffect, useRef, useState } from "react"

import { faultSource, type Fault } from "../domain/repo"

type Mode = "off" | "loading" | "load-error" | "save-error"

const FAULTS: Record<Mode, Fault> = {
  off: {},
  loading: { loadDelayMs: 4000 },
  "load-error": { fail: "load" },
  "save-error": { fail: "save" },
}

const OPTIONS: { mode: Mode; label: string; hint: string }[] = [
  { mode: "off", label: "Normal", hint: "no injected faults" },
  { mode: "loading", label: "Loading", hint: "4s skeleton hold" },
  { mode: "load-error", label: "Load error", hint: "register fails to read" },
  { mode: "save-error", label: "Save error", hint: "next filing fails" },
]

export default function StateDemo({ onReload }: { onReload: () => void }) {
  const [mode, setMode] = useState<Mode>("off")
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [cvd, setCvd] = useState(false)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    faultSource.current = () => FAULTS[mode]
    return () => {
      faultSource.current = null
    }
  }, [mode])

  useEffect(() => {
    const root = document.documentElement
    if (highContrast) root.dataset.contrast = "more"
    else delete root.dataset.contrast
    return () => {
      delete root.dataset.contrast
    }
  }, [highContrast])

  useEffect(() => {
    const root = document.documentElement
    if (reducedMotion) root.dataset.motion = "reduce"
    else delete root.dataset.motion
    return () => {
      delete root.dataset.motion
    }
  }, [reducedMotion])

  useEffect(() => {
    const app = document.getElementById("root")
    if (!app) return
    app.style.filter = cvd ? "url(#demo-deuteranopia)" : ""
    return () => {
      app.style.filter = ""
    }
  }, [cvd])

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
  }, [open])

  const pick = (next: Mode) => {
    faultSource.current = () => FAULTS[next]
    setMode(next)
    setOpen(false)
    if (next !== "save-error") onReload()
  }

  const a11yCount = Number(highContrast) + Number(reducedMotion) + Number(cvd)
  const active = mode !== "off" || a11yCount > 0
  const badge =
    mode !== "off"
      ? ` · ${mode.replace("-", " ")}`
      : a11yCount > 0
        ? ` · ${a11yCount} a11y`
        : ""

  return (
    <div ref={box} className="relative">
      {cvd && (
        <svg className="sr-only" aria-hidden="true">
          <defs>
            {/* Machado 2009 deuteranopia simulation matrix */}
            <filter id="demo-deuteranopia">
              <feColorMatrix
                type="matrix"
                values="0.367322 0.860646 -0.227968 0 0  0.280085 0.672501 0.047413 0 0  -0.011820 0.042940 0.968881 0 0  0 0 0 1 0"
              />
            </filter>
          </defs>
        </svg>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`border border-dashed px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] transition-colors sm:text-[10px] ${
          !active
            ? "border-muted/60 text-muted hover:border-ink hover:text-ink"
            : "border-ink bg-ink text-paper"
        }`}
      >
        Demo{badge}
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-72 border border-ink bg-paper p-1 text-left shadow-[0_10px_24px_-6px_var(--contact),0_2px_6px_var(--contact-soft)]"
        >
          {OPTIONS.map((o) => (
            <button
              key={o.mode}
              role="menuitemradio"
              aria-checked={mode === o.mode}
              onClick={() => pick(o.mode)}
              className="flex w-full items-baseline justify-between gap-3 px-2 py-1.5 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-paper"
            >
              <span className="whitespace-nowrap">
                {mode === o.mode ? "▸ " : ""}
                {o.label}
              </span>
              <span className="whitespace-nowrap text-[8px] normal-case tracking-normal opacity-60">
                {o.hint}
              </span>
            </button>
          ))}
          <div className="my-1 border-t border-line" />
          <div className="px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
            Accessibility
          </div>
          {[
            {
              label: "High contrast",
              hint: "stronger ink & lines",
              checked: highContrast,
              toggle: () => setHighContrast((v) => !v),
            },
            {
              label: "Reduced motion",
              hint: "disable animations",
              checked: reducedMotion,
              toggle: () => setReducedMotion((v) => !v),
            },
            {
              label: "Red-green CVD",
              hint: "deuteranopia preview",
              checked: cvd,
              toggle: () => setCvd((v) => !v),
            },
          ].map((item) => (
            <button
              key={item.label}
              role="menuitemcheckbox"
              aria-checked={item.checked}
              onClick={item.toggle}
              className="flex w-full items-baseline justify-between gap-3 px-2 py-1.5 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-paper"
            >
              <span className="whitespace-nowrap">
                {item.checked ? "✓ " : "· "}
                {item.label}
              </span>
              <span className="whitespace-nowrap text-[8px] normal-case tracking-normal opacity-60">
                {item.hint}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
