"use client"

import { useEffect, useRef } from "react"
import { drawScene } from "./draw-scenes"
import { sceneState, setPointer, setScene, subscribeScene, type SceneId } from "./scene-store"

export function SceneCanvas({ scene }: { scene: SceneId }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    setScene({ id: scene, scroll: 0 })
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let running = true
    let visible = document.visibilityState === "visible"
    const mobile = window.matchMedia("(max-width: 1023px)").matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    let scrollRaf = 0
    const onScroll = () => {
      if (scrollRaf) return
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const scroll = Math.min(1, window.scrollY / max)
        const explored = Math.max(sceneState.explored, Math.round(8 + scroll * 52))
        if (scroll !== sceneState.scroll || explored !== sceneState.explored) setScene({ scroll, explored })
      })
    }

    const onPointer = (event: PointerEvent) => {
      const pointerX = event.clientX / window.innerWidth
      const pointerY = event.clientY / window.innerHeight
      document.documentElement.style.setProperty("--mdk-px", `${(pointerX * 100).toFixed(2)}%`)
      document.documentElement.style.setProperty("--mdk-py", `${(pointerY * 100).toFixed(2)}%`)
      setPointer(pointerX, pointerY)
    }

    const onVisibility = () => {
      visible = document.visibilityState === "visible"
      if (visible && running && !reduced && raf === 0) start()
      if (!visible) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    resize()
    onScroll()

    let born = 0
    const paint = (time: number) => {
      if (!visible) return
      if (!born) born = time || performance.now()
      const fade = Math.max(0.2, 1 - sceneState.scroll * 1.35)
      canvas.style.opacity = String(fade)
      drawScene({
        ctx,
        w: window.innerWidth,
        h: window.innerHeight,
        t: time,
        born,
        mobile,
        reduced,
        state: sceneState,
      })
    }

    const start = () => {
      let last = 0
      const tick = (time: number) => {
        if (!running || !visible) {
          raf = 0
          return
        }
        if (time - last >= (mobile ? 48 : 32)) {
          paint(time)
          last = time
        }
        if (!reduced) raf = requestAnimationFrame(tick)
        else raf = 0
      }
      raf = requestAnimationFrame(tick)
    }

    const unsubscribe = reduced ? subscribeScene(() => paint(0)) : () => {}

    let delay = 0
    const schedule = () => {
      const begin = () => {
        if (typeof window.requestIdleCallback === "function") {
          idle = window.requestIdleCallback(start, { timeout: 1800 })
        } else {
          idle = window.setTimeout(start, 600)
        }
      }
      delay = window.setTimeout(begin, mobile ? 2800 : 900)
    }
    let idle = 0
    if (document.readyState === "complete") schedule()
    else window.addEventListener("load", schedule, { once: true })

    window.addEventListener("resize", resize)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointer, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      running = false
      unsubscribe()
      cancelAnimationFrame(raf)
      cancelAnimationFrame(scrollRaf)
      window.removeEventListener("load", schedule)
      window.clearTimeout(delay)
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      window.removeEventListener("resize", resize)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointer)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [scene])

  return <canvas ref={ref} className="mdk-scene-canvas" aria-hidden="true" />
}
