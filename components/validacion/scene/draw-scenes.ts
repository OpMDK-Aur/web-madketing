import type { SceneState } from "./scene-store"

const ORANGE = "#FF7F00"
const PINK = "#FF0049"
const RED = "#FF0049"
const PEACH = "#FFBC80"
const GRAY = "rgba(240,240,240,0.42)"

type Frame = {
  ctx: CanvasRenderingContext2D
  w: number
  h: number
  t: number
  born: number
  mobile: boolean
  reduced: boolean
  state: SceneState
}

function rand(seed: number) {
  const x = Math.sin(seed * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function introOf(frame: Frame) {
  if (frame.reduced) return 1
  return clamp((frame.t - frame.born) / 1800)
}

function easeOut(t: number) {
  return 1 - (1 - t) * (1 - t)
}

function parallax(frame: Frame) {
  const px = frame.state.pointerActive ? (frame.state.pointerX - 0.5) * 34 : 0
  const py = frame.state.pointerActive ? (frame.state.pointerY - 0.5) * 22 : 0
  const scroll = frame.state.scroll * 42
  return { x: px, y: py - scroll }
}

function brandMarks(frame: Frame) {
  const { ctx, w, h, mobile } = frame
  const cx = mobile ? w * 0.82 : w * 0.9
  const cy = mobile ? h * 0.12 : h * 0.18
  ctx.save()
  ctx.globalAlpha = 0.1
  ctx.strokeStyle = ORANGE
  ctx.lineWidth = 18
  ctx.beginPath()
  ctx.arc(cx, cy, Math.min(w, h) * (mobile ? 0.28 : 0.22), 0, Math.PI * 2)
  ctx.stroke()
  ctx.globalAlpha = 0.08
  ctx.strokeStyle = RED
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.arc(cx + (mobile ? -36 : -70), cy + (mobile ? 28 : 46), Math.min(w, h) * (mobile ? 0.18 : 0.14), 0, Math.PI * 2)
  ctx.stroke()
  ctx.globalAlpha = 0.16
  ctx.fillStyle = PEACH
  const originX = mobile ? w * 0.62 : w * 0.7
  const originY = mobile ? h * 0.04 : h * 0.08
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 8; col++) {
      const fade = 1 - (row + col) / 16
      if (fade <= 0.15) continue
      ctx.globalAlpha = 0.18 * fade
      ctx.beginPath()
      ctx.arc(originX + col * 14, originY + row * 14, 1.25, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

function fog(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const glow = ctx.createRadialGradient(w * 0.7, h * 0.38, 16, w * 0.7, h * 0.38, Math.max(w, h) * 0.62)
  glow.addColorStop(0, "rgba(255,127,0,0.34)")
  glow.addColorStop(0.42, "rgba(255,0,73,0.12)")
  glow.addColorStop(1, "rgba(20,20,20,0)")
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)
  const mist = ctx.createLinearGradient(0, h * 0.48, 0, h)
  mist.addColorStop(0, "rgba(20,20,20,0)")
  mist.addColorStop(1, "rgba(20,20,20,0.28)")
  ctx.fillStyle = mist
  ctx.fillRect(0, 0, w, h)
}

export function drawScene(frame: Frame) {
  const { ctx, w, h } = frame
  ctx.clearRect(0, 0, w, h)
  fog(ctx, w, h)
  ctx.save()
  if (!frame.mobile) {
    ctx.beginPath()
    ctx.rect(w * 0.56, 0, w * 0.44, h)
    ctx.clip()
  } else {
    ctx.beginPath()
    ctx.rect(0, 0, w, h * 0.34)
    ctx.clip()
  }
  brandMarks(frame)
  ctx.restore()
  if (frame.state.id === "s1") drawS1(frame)
  else if (frame.state.id === "s2") drawS2(frame)
  else if (frame.state.id === "s3") drawS3(frame)
  else drawS4(frame)
}

function bustPoint(i: number, cx: number, cy: number, scale: number) {
  const band = rand(i + 11)
  if (band < 0.52) {
    const a = rand(i + 1) * Math.PI * 2
    const r = Math.sqrt(rand(i + 2))
    return {
      x: cx + Math.cos(a) * r * scale * 0.24,
      y: cy - scale * 0.26 + Math.sin(a) * r * scale * 0.3,
    }
  }
  if (band < 0.64) {
    return {
      x: cx + (rand(i + 3) - 0.5) * scale * 0.14,
      y: cy + scale * 0.02 + rand(i + 4) * scale * 0.16,
    }
  }
  const sx = (rand(i + 5) - 0.5) * 2
  const sy = rand(i + 6)
  return {
    x: cx + sx * scale * 0.46 * (0.55 + sy * 0.45),
    y: cy + scale * 0.2 + sy * scale * 0.34,
  }
}

function drawS1(frame: Frame) {
  const { ctx, w, h, t, mobile, reduced, state } = frame
  ctx.save()
  if (!mobile) {
    ctx.beginPath()
    ctx.rect(w * 0.56, 0, w * 0.44, h)
    ctx.clip()
  } else {
    ctx.beginPath()
    ctx.rect(0, 0, w, h * 0.36)
    ctx.clip()
  }
  const intro = easeOut(introOf(frame))
  const shift = parallax(frame)
  const authority = state.control
  const count = mobile ? 220 : 980
  const cx = (mobile ? w * 0.52 : w * 0.78) + shift.x
  const cy = (mobile ? h * 0.2 : h * 0.4) + shift.y
  const scale = Math.min(w, h) * (mobile ? 0.46 : 0.5)
  const meeting = {
    x: (mobile ? w * 0.78 : w * 0.88) + shift.x * 0.3,
    y: (mobile ? h * 0.12 : h * 0.22) + shift.y * 0.3,
  }
  const nodes = mobile ? 7 : 12

  ctx.save()
  ctx.globalAlpha = 0.22 * intro
  ctx.fillStyle = ORANGE
  ctx.beginPath()
  ctx.ellipse(cx, cy - scale * 0.26, scale * 0.28, scale * 0.34, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(cx, cy + scale * 0.34, scale * 0.5, scale * 0.2, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  for (let n = 0; n < nodes; n++) {
    const a = -Math.PI * 0.85 + (n / Math.max(1, nodes - 1)) * Math.PI * 1.7
    const dist = scale * (0.62 + authority * 0.38 + rand(n + 20) * 0.12)
    let nx = cx + Math.cos(a) * dist
    let ny = cy + Math.sin(a) * dist * 0.72
    const icp = n % 3 === 0
    if (icp) {
      const pull = clamp((authority - 0.2) * 1.15)
      nx = lerp(nx, meeting.x + (rand(n) - 0.5) * 28, pull)
      ny = lerp(ny, meeting.y + (rand(n + 2) - 0.5) * 18, pull)
    }
    ctx.globalAlpha = (0.25 + authority * 0.7) * intro
    ctx.strokeStyle = icp ? "rgba(255,0,73,0.85)" : "rgba(255,188,128,0.7)"
    ctx.lineWidth = 1.4 + authority * 1.4
    ctx.beginPath()
    ctx.moveTo(cx, cy - scale * 0.08)
    ctx.lineTo(nx, ny)
    ctx.stroke()
    ctx.globalAlpha = intro
    ctx.fillStyle = icp ? PINK : ORANGE
    ctx.shadowColor = icp ? "rgba(255,0,73,0.8)" : "rgba(255,127,0,0.7)"
    ctx.shadowBlur = mobile ? 0 : 10 + authority * 10
    ctx.beginPath()
    ctx.arc(nx, ny, 4.5 + authority * 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }

  for (let i = 0; i < count; i++) {
    const target = bustPoint(i, cx, cy, scale)
    const scatterX = mobile ? rand(i + 1) * w : w * 0.52 + rand(i + 1) * w * 0.46
    const scatterY = mobile ? rand(i + 7) * h * 0.34 : rand(i + 7) * h
    let x = lerp(scatterX, target.x, intro)
    let y = lerp(scatterY, target.y, intro)
    if (!reduced) {
      x += Math.sin(t * 0.0011 + i) * 1.1
      y += Math.cos(t * 0.0009 + i) * 0.9
    }
    const near = state.pointerActive && Math.hypot(x - state.pointerX * w, y - state.pointerY * h) < 120
    ctx.globalAlpha = 0.78 + intro * 0.22
    ctx.fillStyle = near ? PINK : rand(i + 8) > 0.72 ? ORANGE : PEACH
    ctx.beginPath()
    ctx.arc(x, y, near ? 3.4 : 2.3 + authority * 0.8, 0, Math.PI * 2)
    ctx.fill()
  }

  if (intro > 0.62) {
    const show = clamp((intro - 0.62) / 0.38)
    ctx.globalAlpha = show
    ctx.strokeStyle = PINK
    ctx.lineWidth = 2.5
    ctx.shadowColor = "rgba(255,0,73,0.85)"
    ctx.shadowBlur = 18
    const cw = mobile ? 46 : 64
    const ch = mobile ? 34 : 46
    ctx.strokeRect(meeting.x - cw / 2, meeting.y - ch / 2, cw, ch)
    ctx.beginPath()
    ctx.moveTo(meeting.x - cw / 2, meeting.y - ch / 2 + 10)
    ctx.lineTo(meeting.x + cw / 2, meeting.y - ch / 2 + 10)
    ctx.stroke()
    ctx.fillStyle = PEACH
    ctx.font = mobile ? "600 10px 'Neue Montreal', sans-serif" : "600 12px 'Neue Montreal', sans-serif"
    ctx.fillText("Reunión", meeting.x - 22, meeting.y + ch / 2 + 16)
    ctx.shadowBlur = 0
  }
  ctx.globalAlpha = 1
  ctx.restore()
}

function drawS2(frame: Frame) {
  const { ctx, w, h, t, mobile, reduced, state } = frame
  ctx.save()
  if (!mobile) {
    ctx.beginPath()
    ctx.rect(w * 0.56, 0, w * 0.44, h)
    ctx.clip()
  } else {
    ctx.beginPath()
    ctx.rect(0, 0, w, h * 0.36)
    ctx.clip()
  }
  const intro = easeOut(introOf(frame))
  const shift = parallax(frame)
  const budget = 0.4 + state.control * 1.1
  const count = mobile ? 180 : 480
  const horizonX = (mobile ? w * 0.62 : w * 0.76) + shift.x
  const horizonY = (mobile ? h * 0.15 : h * 0.38) + shift.y
  const startX = mobile ? w * 0.28 : w * 0.6
  const startY = mobile ? h * 0.26 : h * 0.58
  const gate = 0.5
  const textLimit = mobile ? h * 0.34 : w * 0.56

  for (let ring = 0; ring < 8; ring++) {
    const z = ring / 8
    const rw = lerp(mobile ? 24 : 36, mobile ? w * 0.22 : w * 0.16, z)
    const rh = lerp(mobile ? 16 : 24, mobile ? h * 0.08 : h * 0.2, z)
    ctx.globalAlpha = (0.18 + z * 0.28) * intro
    ctx.strokeStyle = "rgba(255,188,128,0.9)"
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.ellipse(horizonX, horizonY, rw, rh, 0, 0, Math.PI * 2)
    ctx.stroke()
  }

  ctx.save()
  ctx.translate(horizonX, horizonY)
  ctx.strokeStyle = PINK
  ctx.lineWidth = mobile ? 3 : 4
  ctx.shadowColor = "rgba(255,0,73,0.95)"
  ctx.shadowBlur = 22
  ctx.globalAlpha = 0.95 * intro
  ctx.beginPath()
  ctx.ellipse(0, 0, mobile ? 38 : 78, mobile ? 52 : 112, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.fillStyle = "rgba(255,0,73,0.12)"
  ctx.fill()
  ctx.restore()
  ctx.shadowBlur = 0

  ctx.globalAlpha = 0.95 * intro
  ctx.fillStyle = PEACH
  ctx.font = mobile ? "600 11px 'Neue Montreal', sans-serif" : "600 13px 'Neue Montreal', sans-serif"
  ctx.fillText("Filtro IA", horizonX - 24, horizonY - (mobile ? 62 : 128))

  for (let i = 0; i < count; i++) {
    const speed = (reduced ? 0 : 0.0002 + budget * 0.00024) * (0.55 + rand(i) * 0.8)
    const travel = reduced ? rand(i + 4) : (t * speed + rand(i + 2)) % 1
    const qualified = rand(i + 9) > 0.52
    const z = travel
    const spread = lerp(mobile ? 16 : 22, mobile ? 54 : 130, z)
    let x = lerp(startX, horizonX, z) + (rand(i + 5) - 0.5) * spread
    let y = lerp(startY, horizonY, z) + (rand(i + 8) - 0.5) * spread * 0.4
    if (z > gate) {
      const k = (z - gate) / (1 - gate)
      if (qualified) {
        x = lerp(x, mobile ? w * 0.9 : w * 0.92, k)
        y = lerp(y, mobile ? h * 0.12 : h * 0.3, k)
      } else {
        y += k * (mobile ? h * 0.06 : h * 0.22)
      }
    }
    const bornX = mobile ? w * 0.2 + rand(i) * w * 0.75 : w * 0.5 + rand(i) * w * 0.48
    const bornY = mobile ? rand(i + 3) * h * 0.32 : rand(i + 3) * h
    x = lerp(bornX, x, intro)
    y = lerp(bornY, y, intro)
    const clear = mobile
      ? Math.min(1, Math.max(0, (textLimit - y) / (h * 0.04)))
      : Math.min(1, Math.max(0, (x - textLimit) / (w * 0.06)))
    ctx.globalAlpha = (z > gate && !qualified ? 0.5 * (1 - (z - gate) * 0.55) : 0.98) * intro * clear
    ctx.fillStyle = z > gate ? (qualified ? ORANGE : GRAY) : PEACH
    const size = lerp(2.2, qualified && z > gate ? 5.2 : 3.4, z)
    ctx.beginPath()
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.globalAlpha = 0.95 * intro
  ctx.fillStyle = ORANGE
  ctx.font = mobile ? "700 12px 'Neue Montreal', sans-serif" : "700 15px 'Neue Montreal', sans-serif"
  ctx.fillText("Ventas", mobile ? w * 0.78 : w * 0.84, mobile ? h * 0.1 : h * 0.3)
  ctx.globalAlpha = 1
  ctx.restore()
}

function drawS3(frame: Frame) {
  const { ctx, w, h, t, mobile, reduced, state } = frame
  ctx.save()
  if (!mobile) {
    ctx.beginPath()
    ctx.rect(w * 0.56, 0, w * 0.44, h)
    ctx.clip()
  } else {
    ctx.beginPath()
    ctx.rect(0, 0, w, h * 0.36)
    ctx.clip()
  }
  const intro = easeOut(introOf(frame))
  const shift = parallax(frame)
  const shared = state.mode > 0.5
  const volume = 0.5 + state.control * 0.45 + state.calc * 0.3
  const count = mobile ? 150 : 380
  const baseY = (mobile ? h * 0.3 : h * 0.58) + shift.y
  const origin = {
    x: (mobile ? w * 0.16 : w * 0.64) + shift.x,
    y: baseY - (mobile ? 28 : 46),
  }
  const pillars = mobile
    ? [
        { x: w * 0.4, label: "Agencia" },
        { x: w * 0.6, label: "Estado" },
        { x: w * 0.8, label: "Proveedor" },
      ]
    : [
        { x: w * 0.76, label: "Agencia" },
        { x: w * 0.85, label: "Estado" },
        { x: w * 0.94, label: "Proveedor" },
      ]

  const tilt = shared ? 0.02 : 0.2
  const pivotX = mobile ? w * 0.5 : w * 0.78
  ctx.save()
  ctx.translate(pivotX + shift.x, baseY - (mobile ? 58 : 108))
  ctx.rotate(tilt)
  ctx.strokeStyle = PEACH
  ctx.lineWidth = mobile ? 6 : 9
  ctx.shadowColor = "rgba(255,127,0,0.7)"
  ctx.shadowBlur = 16
  ctx.globalAlpha = intro
  ctx.beginPath()
  ctx.moveTo(mobile ? -w * 0.38 : -w * 0.16, 0)
  ctx.lineTo(mobile ? w * 0.38 : w * 0.2, 0)
  ctx.stroke()
  ctx.restore()
  ctx.shadowBlur = 0

  pillars.forEach((pillar, index) => {
    const height = (mobile ? 64 : 128) * intro * (0.85 + volume * 0.2)
    ctx.globalAlpha = 0.95
    ctx.fillStyle = index === 1 ? "rgba(255,127,0,0.88)" : "rgba(255,188,128,0.8)"
    ctx.fillRect(pillar.x - (mobile ? 12 : 18), baseY - height, mobile ? 24 : 36, height)
    ctx.strokeStyle = ORANGE
    ctx.lineWidth = 2
    ctx.strokeRect(pillar.x - (mobile ? 12 : 18), baseY - height, mobile ? 24 : 36, height)
    ctx.fillStyle = "#f0f0f0"
    ctx.font = mobile ? "600 12px 'Neue Montreal', sans-serif" : "600 12px 'Neue Montreal', sans-serif"
    ctx.fillText(pillar.label, pillar.x - 24, baseY + 18)
  })

  const riskH = (shared ? (mobile ? 36 : 58) : mobile ? 78 : 124) * intro
  ctx.fillStyle = shared ? "rgba(255,0,73,0.82)" : "rgba(255,0,73,0.88)"
  ctx.fillRect(origin.x - 22, baseY - riskH, 44, riskH)
  ctx.strokeStyle = shared ? PINK : RED
  ctx.strokeRect(origin.x - 22, baseY - riskH, 44, riskH)
  ctx.fillStyle = "#fff"
  ctx.font = "600 12px 'Neue Montreal', sans-serif"
  ctx.fillText("Riesgo", origin.x - 20, baseY + 18)
  ctx.fillStyle = PEACH
  ctx.fillText("Vos", origin.x - 10, baseY + 34)
  if (shared) {
    const mdkX = mobile ? w * 0.28 : w * 0.68
    ctx.fillStyle = "rgba(255,0,73,0.88)"
    ctx.fillRect(mdkX - 18, baseY - (mobile ? 40 : 62) * intro, 36, (mobile ? 40 : 62) * intro)
    ctx.fillStyle = PINK
    ctx.fillText("MDK", mdkX - 12, baseY + 18)
  }

  for (let i = 0; i < count; i++) {
    const pillar = pillars[i % pillars.length]
    const travel = reduced ? rand(i) : (t * 0.00018 * volume + rand(i + 3)) % 1
    let x = lerp(origin.x, pillar.x, travel)
    let y = lerp(origin.y, baseY - 70, travel) - Math.sin(travel * Math.PI) * (mobile ? 28 : 52)
    x = lerp(rand(i) * w, x, intro)
    y = lerp(rand(i + 4) * h, y, intro)
    ctx.globalAlpha = 0.96
    ctx.fillStyle = i % 5 === 0 ? PINK : ORANGE
    ctx.beginPath()
    ctx.arc(x, y, mobile ? 2.8 : 3.6, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  ctx.restore()
}

function contentPad(w: number) {
  if (w < 640) return 16
  const gutter = 24
  return Math.max(gutter, (w - 1152) / 2 + gutter)
}

function drawS4(frame: Frame) {
  const { ctx, w, h, t, mobile, reduced, state } = frame
  ctx.save()
  if (mobile) {
    ctx.beginPath()
    ctx.rect(0, 0, w, h * 0.4)
    ctx.clip()
  }
  const intro = easeOut(introOf(frame))
  const stage = state.control
  const horizonY = h * (mobile ? 0.1 : 0.22) - stage * (mobile ? 8 : 22)
  const roadTop = w * (mobile ? (w < 360 ? 0.74 : 0.62) : w >= 1280 ? 0.68 : 0.7)
  const drawUntil = reduced ? 1 : Math.min(1, intro * (0.4 + stage * 0.6))
  const nearY = mobile ? h * 0.34 : h * 0.92
  const nearSpread = mobile ? w * (w < 360 ? 0.16 : 0.22) : w * 0.072
  const pad = contentPad(w)
  const figureLeft = mobile ? w : w - pad - 156
  const contentW = Math.min(w, 1152) - (w < 640 ? 32 : 48)
  const copyRight = mobile ? 8 : pad + (contentW - 24) * (1.05 / 1.85)
  let stacked = 0

  ctx.beginPath()
  ctx.moveTo(roadTop - nearSpread, nearY)
  ctx.lineTo(roadTop - 16, horizonY)
  ctx.lineTo(roadTop + 16, horizonY)
  ctx.lineTo(roadTop + nearSpread, nearY)
  ctx.closePath()
  ctx.fillStyle = "rgba(255,127,0,0.22)"
  ctx.fill()
  ctx.strokeStyle = "rgba(255,188,128,0.95)"
  ctx.lineWidth = 2.4
  ctx.beginPath()
  ctx.moveTo(roadTop - nearSpread, nearY)
  ctx.lineTo(roadTop - 16, horizonY)
  ctx.moveTo(roadTop + nearSpread, nearY)
  ctx.lineTo(roadTop + 16, horizonY)
  ctx.stroke()

  const marks = [
    { label: "Estrategia", at: 0.22 },
    { label: "Estructura", at: 0.42 },
    { label: "Infraestructura", at: 0.62 },
    { label: "Hoja de ruta 12 meses", at: 0.84 },
  ]

  ctx.strokeStyle = "#FF7F00"
  ctx.lineWidth = mobile ? 7 : 12
  ctx.lineCap = "round"
  ctx.shadowColor = "rgba(255,127,0,0.85)"
  ctx.shadowBlur = 18
  ctx.beginPath()
  ctx.moveTo(roadTop, nearY)
  ctx.lineTo(roadTop, lerp(nearY, horizonY, drawUntil))
  ctx.stroke()
  ctx.shadowBlur = 0

  marks.forEach((mark, index) => {
    const lit = drawUntil > mark.at || stage > index / 4
    const y = lerp(nearY - 12, horizonY + 18, mark.at)
    ctx.globalAlpha = lit ? 1 : 0.4
    ctx.fillStyle = lit ? (state.answers[index] === 3 ? RED : ORANGE) : GRAY
    ctx.beginPath()
    ctx.moveTo(roadTop, y - 9)
    ctx.lineTo(roadTop + 9, y)
    ctx.lineTo(roadTop, y + 9)
    ctx.lineTo(roadTop - 9, y)
    ctx.closePath()
    ctx.fill()
    const label = mark.label
    ctx.font = mobile ? "700 12px 'Neue Montreal', sans-serif" : "700 14px 'Neue Montreal', sans-serif"
    const tw = ctx.measureText(label).width
    const along = clamp((nearY - y) / Math.max(1, nearY - horizonY))
    const half = lerp(nearSpread, 16, along)
    const gap = mobile ? 14 : 18
    const rightStart = roadTop + half + gap
    const leftStart = roadTop - half - gap - tw
    const hitsFigure = !mobile && y > 236 && y < 366 && rightStart + tw > figureLeft - 12
    const fitsRight = rightStart + tw <= w - pad && !hitsFigure
    const fitsLeft = leftStart >= (mobile ? pad : copyRight + 12)
    let lx = rightStart
    let ly = y
    if (mobile) {
      lx = fitsLeft ? leftStart : pad
      ly = fitsLeft ? y : 96 + stacked * 16
      if (!fitsLeft) stacked += 1
    } else if (!fitsRight && fitsLeft) lx = leftStart
    else if (!fitsRight) {
      lx = Math.max(pad, w - pad - tw)
      ly = Math.max(horizonY - 18 - stacked * 18, 88)
      stacked += 1
    }
    ctx.fillStyle = "rgba(20,20,20,0.82)"
    ctx.fillRect(lx - 4, ly - 12, tw + 10, 18)
    ctx.fillStyle = lit ? "#FFBC80" : "#C8C8C8"
    ctx.fillText(label, lx, ly + 2)
  })

  const dust = mobile ? 46 : 120
  for (let i = 0; i < dust; i++) {
    const z = rand(i + 2)
    const x = roadTop + (rand(i) - 0.5) * lerp(nearSpread * 1.6, 28, z)
    const y = lerp(nearY, horizonY, z) + (reduced ? 0 : Math.sin(t * 0.001 + i) * 2)
    ctx.globalAlpha = 0.35 + intro * 0.4
    ctx.fillStyle = PEACH
    ctx.fillRect(x, y, 2.2, 2.2)
  }
  ctx.globalAlpha = 1
  ctx.restore()
}
