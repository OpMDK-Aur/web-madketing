"use client"

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react"

type Motif = "s1" | "s2" | "s3" | "s4"

function MotifSvg({ motif }: { motif: Motif }) {
  if (motif === "s1") {
    return (
      <svg className="mdk-motif" viewBox="0 0 1200 640" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="#FF7F00" strokeWidth="1.1" opacity="0.55">
          <path d="M80 120 L260 210 L430 150 L610 250 L790 180 L980 270" />
          <path d="M140 420 L320 340 L500 430 L700 330 L900 410 L1100 320" />
          <path d="M260 210 L320 340" />
          <path d="M610 250 L700 330" />
          <path d="M790 180 L900 410" />
        </g>
        <g fill="#FFBC80">
          {[
            [80, 120],
            [260, 210],
            [430, 150],
            [610, 250],
            [790, 180],
            [980, 270],
            [140, 420],
            [320, 340],
            [500, 430],
            [700, 330],
            [900, 410],
            [1100, 320],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />
          ))}
        </g>
      </svg>
    )
  }

  if (motif === "s2") {
    return (
      <svg className="mdk-motif mdk-signal-pulse" viewBox="0 0 1200 640" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="#FF7F00" strokeWidth="1.2">
          <path d="M0 180 C 180 120, 260 240, 420 180 S 700 120, 860 190 S 1080 250, 1200 180" />
          <path d="M0 320 C 160 380, 280 250, 460 320 S 760 390, 940 310 S 1100 250, 1200 320" opacity="0.7" />
          <path d="M0 470 C 200 420, 340 520, 540 460 S 820 400, 1200 470" opacity="0.45" />
        </g>
        <g fill="#FF0049" opacity="0.7">
          <circle cx="420" cy="180" r="3.5" />
          <circle cx="860" cy="190" r="3.5" />
          <circle cx="460" cy="320" r="3.5" />
        </g>
      </svg>
    )
  }

  if (motif === "s3") {
    return (
      <svg className="mdk-motif" viewBox="0 0 1200 640" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <g stroke="#FF7F00" strokeWidth="1" opacity="0.28">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h-${i}`} x1="40" x2="1160" y1={70 + i * 60} y2={70 + i * 60} />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <line key={`v-${i}`} y1="40" y2="600" x1={60 + i * 95} x2={60 + i * 95} />
          ))}
        </g>
        <path d="M70 470 C 220 430, 300 300, 430 340 S 640 470, 760 280 S 980 180, 1140 150" fill="none" stroke="#FFBC80" strokeWidth="2" opacity="0.55" />
        <path d="M70 390 C 240 400, 340 360, 470 300 S 700 250, 860 270 S 1040 220, 1140 210" fill="none" stroke="#FF0049" strokeWidth="1.6" opacity="0.4" />
      </svg>
    )
  }

  return (
    <svg className="mdk-motif" viewBox="0 0 1200 640" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <g stroke="#F0F0F0" strokeWidth="1" opacity="0.18">
        <path d="M48 48 H92 M48 48 V92" />
        <path d="M1152 48 H1108 M1152 48 V92" />
        <path d="M48 592 H92 M48 592 V548" />
        <path d="M1152 592 H1108 M1152 592 V548" />
        <line x1="80" y1="320" x2="1120" y2="320" />
        <line x1="600" y1="70" x2="600" y2="570" />
      </g>
      <path d="M120 500 L300 430 L480 455 L660 300 L840 340 L1080 180" fill="none" stroke="#FF7F00" strokeWidth="1.4" opacity="0.45" />
      <g fill="#FFBC80" opacity="0.55">
        <circle cx="300" cy="430" r="3.5" />
        <circle cx="480" cy="455" r="3.5" />
        <circle cx="660" cy="300" r="3.5" />
        <circle cx="840" cy="340" r="3.5" />
      </g>
    </svg>
  )
}

type DecorAccent =
  | "nodes"
  | "signal"
  | "finance"
  | "line"
  | "rule"
  | "route"
  | "glow"
  | "geo"
  | "arcs"
  | "dots"
  | "flow"
  | "coords"
  | "diagonal"
  | "rings"
  | "hatch"
  | "blocks"
  | "wave"
  | "ticks"
  | "circles"
  | "halftone"
  | "pills"
  | "none"

export function SectionDecor({ accent = "none" }: { accent?: DecorAccent }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    const section = node?.parentElement
    if (!node || !section) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const onMove = (event: globalThis.PointerEvent) => {
      const rect = section.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 14
      node.style.setProperty("--dx", `${x.toFixed(1)}px`)
      node.style.setProperty("--dy", `${y.toFixed(1)}px`)
    }
    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const shift = Math.max(-28, Math.min(28, (window.innerHeight * 0.5 - rect.top) * 0.045))
      node.style.setProperty("--sy", `${shift.toFixed(1)}px`)
    }

    section.addEventListener("pointermove", onMove)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      section.removeEventListener("pointermove", onMove)
      window.removeEventListener("scroll", onScroll)
    }
  }, [accent])

  if (accent === "none") return null
  if (accent === "nodes") return <MotifSvg motif="s1" />
  if (accent === "signal") return <MotifSvg motif="s2" />
  if (accent === "finance") return <MotifSvg motif="s3" />
  if (accent === "line") return <div className="mdk-accent mdk-accent-line" aria-hidden="true" />
  if (accent === "rule") return <div className="mdk-accent mdk-accent-rule" aria-hidden="true" />
  if (accent === "glow") {
    return (
      <div ref={ref} className="mdk-bg mdk-decor mdk-decor-arcs" aria-hidden="true">
        <div className="mdk-close-glow" />
        <span className="mdk-shape mdk-shape-arc mdk-shape-arc-a" />
        <span className="mdk-shape mdk-shape-arc mdk-shape-arc-b" />
      </div>
    )
  }
  if (accent === "route") {
    return (
      <svg className="mdk-route-trace" viewBox="0 0 800 72" aria-hidden="true" preserveAspectRatio="none">
        <path d="M10 50 L180 28 L340 42 L520 16 L790 34" fill="none" stroke="#FF7F00" strokeWidth="1.5" />
        <circle cx="180" cy="28" r="3.5" fill="#FF7F00" />
        <circle cx="340" cy="42" r="3.5" fill="#FF7F00" />
        <circle cx="520" cy="16" r="3.5" fill="#FF7F00" />
      </svg>
    )
  }

  const kind = accent === "circles" || accent === "rings" || accent === "arcs" ? "arcs" : accent === "pills" || accent === "blocks" ? "pills" : "halftone"

  return (
    <div ref={ref} className={`mdk-bg mdk-decor mdk-decor-${kind}`} aria-hidden="true">
      {kind === "halftone" ? <span className="mdk-shape mdk-shape-halftone" /> : null}
      {kind === "arcs" ? (
        <>
          <span className="mdk-shape mdk-shape-arc mdk-shape-arc-a" />
          <span className="mdk-shape mdk-shape-arc mdk-shape-arc-b" />
        </>
      ) : null}
      {kind === "pills" ? (
        <>
          <span className="mdk-shape mdk-shape-pill mdk-shape-pill-a" />
          <span className="mdk-shape mdk-shape-pill mdk-shape-pill-b" />
          <span className="mdk-shape mdk-shape-pill mdk-shape-pill-c" />
        </>
      ) : null}
    </div>
  )
}

export function Spotlight({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`)
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`)
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      node.style.setProperty("--tilt-x", `${(-py * 4).toFixed(2)}deg`)
      node.style.setProperty("--tilt-y", `${(px * 5).toFixed(2)}deg`)
    }
  }

  return (
    <div ref={ref} onPointerMove={onPointerMove} className={`mdk-spotlight ${className}`.trim()}>
      {children}
    </div>
  )
}
