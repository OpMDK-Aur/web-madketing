import type { SceneState } from "./scene-store"

const ORANGE = "#FF7F00"
const PINK = "#FE0E8D"
const RED = "#FF0049"
const PEACH = "#FFBC80"
const GRAY = "#8a8a8a"

type Frame = {
  ctx: CanvasRenderingContext2D
  w: number
  h: number
  t: number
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

function chapter(scroll: number) {
  return Math.min(1, Math.max(0, scroll))
}

export function drawScene(frame: Frame) {
  const { ctx, w, h } = frame
  ctx.clearRect(0, 0, w, h)
  if (frame.state.id === "s1") drawS1(frame)
  else if (frame.state.id === "s2") drawS2(frame)
  else if (frame.state.id === "s3") drawS3(frame)
  else drawS4(frame)
}

function drawS1({ ctx, w, h, t, mobile, reduced, state }: Frame) {
  const count = mobile ? 22 : 46
  const scroll = chapter(state.scroll)
  const authority = state.control
  const founder = { x: w * 0.22, y: h * 0.42 }
  const meeting = { x: w * 0.78, y: h * 0.62 }
  const nodes = Array.from({ length: count }, (_, i) => {
    const icp = rand(i + 3) > 0.62
    const baseX = w * (0.18 + rand(i + 1) * 0.7)
    const baseY = h * (0.16 + rand(i + 8) * 0.7)
    const drift = reduced ? 0 : Math.sin(t * 0.0006 + i) * 8
    let x = baseX + drift
    let y = baseY + (reduced ? 0 : Math.cos(t * 0.0005 + i) * 6)
    if (scroll > 0.72) {
      const pull = (scroll - 0.72) / 0.28
      x = lerp(x, meeting.x + (rand(i) - 0.5) * 70, pull * (icp ? 0.85 : 0.2))
      y = lerp(y, meeting.y + (rand(i + 2) - 0.5) * 46, pull * (icp ? 0.85 : 0.2))
    }
    return { x, y, icp }
  })

  const reach = 90 + authority * 80 + scroll * 40
  ctx.lineWidth = 1
  nodes.forEach((node, i) => {
    const dx = node.x - founder.x
    const dy = node.y - founder.y
    const dist = Math.hypot(dx, dy)
    const nearPointer =
      state.pointerActive && Math.hypot(node.x - state.pointerX * w, node.y - state.pointerY * h) < 120
    if (dist < reach || nearPointer) {
      const lit = scroll > 0.48 ? node.icp : true
      ctx.strokeStyle = nearPointer ? PINK : lit ? ORANGE : "rgba(140,140,140,0.25)"
      ctx.globalAlpha = lit ? 0.22 + authority * 0.55 : 0.08
      ctx.beginPath()
      ctx.moveTo(founder.x, founder.y)
      ctx.lineTo(node.x, node.y)
      ctx.stroke()
    }
    if (i % 3 === 0 && dist < reach * 1.2) {
      const other = nodes[(i + 5) % nodes.length]
      ctx.strokeStyle = "rgba(255,188,128,0.18)"
      ctx.globalAlpha = 0.2 + scroll * 0.2
      ctx.beginPath()
      ctx.moveTo(node.x, node.y)
      ctx.lineTo(other.x, other.y)
      ctx.stroke()
    }
  })

  nodes.forEach((node) => {
    const filtered = scroll > 0.48
    const on = !filtered || node.icp
    ctx.globalAlpha = on ? 0.85 : 0.18
    ctx.fillStyle = on ? (node.icp && filtered ? PINK : PEACH) : GRAY
    ctx.beginPath()
    ctx.arc(node.x, node.y, on ? 2.2 + authority * 1.6 : 1.6, 0, Math.PI * 2)
    ctx.fill()
  })

  const glow = 10 + authority * 16
  ctx.globalAlpha = 0.9
  ctx.fillStyle = ORANGE
  ctx.beginPath()
  ctx.arc(founder.x, founder.y, 5 + authority * 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 0.18 + authority * 0.25
  ctx.beginPath()
  ctx.arc(founder.x, founder.y, glow, 0, Math.PI * 2)
  ctx.fill()

  if (scroll > 0.7) {
    ctx.globalAlpha = (scroll - 0.7) * 2.2
    ctx.strokeStyle = PINK
    ctx.lineWidth = 1.4
    ctx.strokeRect(meeting.x - 46, meeting.y - 28, 92, 56)
    ctx.beginPath()
    ctx.moveTo(meeting.x - 46, meeting.y - 14)
    ctx.lineTo(meeting.x + 46, meeting.y - 14)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

function drawS2({ ctx, w, h, t, mobile, reduced, state }: Frame) {
  const count = mobile ? 28 : 78
  const budget = 0.35 + state.control * 0.65
  const gateX = w * 0.52
  const salesX = w * 0.82
  ctx.strokeStyle = "rgba(255,127,0,0.28)"
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(gateX, h * 0.18)
  ctx.lineTo(gateX, h * 0.82)
  ctx.stroke()
  ctx.strokeStyle = "rgba(254,14,141,0.35)"
  ctx.strokeRect(salesX - 36, h * 0.42, 72, 48)

  for (let i = 0; i < count; i++) {
    const speed = (reduced ? 0 : 0.00008 + budget * 0.00012) * (0.6 + rand(i) * 0.8)
    const travel = reduced ? rand(i + 4) : (t * speed + rand(i + 2)) % 1
    const qualified = rand(i + 9) > 0.58
    const lane = qualified ? h * 0.46 : h * 0.68
    let x = travel * w
    let y = h * (0.28 + rand(i + 5) * 0.4)
    if (x > gateX) {
      const k = Math.min(1, (x - gateX) / (w * 0.22))
      y = lerp(y, lane, k)
      if (!qualified) {
        ctx.globalAlpha = 0.45 * (1 - k)
      } else {
        ctx.globalAlpha = 0.75
      }
    } else {
      ctx.globalAlpha = 0.55
    }
    if (state.pointerActive) {
      const dx = x - state.pointerX * w
      const dy = y - state.pointerY * h
      const d = Math.hypot(dx, dy)
      if (d < 90 && d > 0.1) {
        x += (dx / d) * (90 - d) * 0.35
        y += (dy / d) * (90 - d) * 0.35
      }
    }
    ctx.fillStyle = x > gateX ? (qualified ? ORANGE : GRAY) : PEACH
    ctx.beginPath()
    ctx.arc(x, y, qualified && x > gateX ? 2.6 : 1.8, 0, Math.PI * 2)
    ctx.fill()
  }

  if (state.demoStep > 0) {
    ctx.globalAlpha = 0.35 + state.demoStep * 0.12
    ctx.strokeStyle = state.demoStep >= 3 ? PINK : ORANGE
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(w * 0.12, h * 0.5)
    ctx.lineTo(gateX, h * 0.5)
    ctx.lineTo(salesX, h * 0.46)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

function drawS3({ ctx, w, h, t, mobile, reduced, state }: Frame) {
  const count = mobile ? 26 : 70
  const shared = state.mode > 0.5
  const volume = 0.4 + state.control * 0.4 + state.calc * 0.3
  const origin = { x: w * 0.16, y: h * 0.55 }
  const sinks = [
    { x: w * 0.78, y: h * 0.22, label: 0 },
    { x: w * 0.84, y: h * 0.4, label: 1 },
    { x: w * 0.8, y: h * 0.58, label: 2 },
    { x: w * 0.62, y: h * 0.78, label: 3 },
  ]

  sinks.forEach((sink, i) => {
    ctx.globalAlpha = 0.25
    ctx.strokeStyle = i === 3 && shared ? PINK : ORANGE
    ctx.beginPath()
    ctx.moveTo(origin.x, origin.y)
    ctx.lineTo(sink.x, sink.y)
    ctx.stroke()
  })

  for (let i = 0; i < count; i++) {
    const sink = sinks[i % (shared ? 4 : 3)]
    const travel = reduced ? rand(i) : (t * 0.00012 * volume + rand(i + 3)) % 1
    let x = lerp(origin.x, sink.x, travel)
    let y = lerp(origin.y, sink.y, travel) + Math.sin(travel * 6 + i) * 8
    if (state.pointerActive) {
      const dx = x - state.pointerX * w
      const dy = y - state.pointerY * h
      const d = Math.hypot(dx, dy)
      if (d < 80 && d > 0.1) {
        x += (dx / d) * 16
        y += (dy / d) * 16
      }
    }
    ctx.globalAlpha = 0.7
    ctx.fillStyle = sink.label === 3 ? PINK : ORANGE
    ctx.beginPath()
    ctx.arc(x, y, 2.1, 0, Math.PI * 2)
    ctx.fill()
  }

  const riskX = w * 0.28
  const riskY = h * 0.78
  const riskShare = shared ? 0.48 : 0.92
  ctx.globalAlpha = 0.8
  ctx.strokeStyle = shared ? PINK : RED
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(riskX - 50, riskY)
  ctx.lineTo(riskX + 50, riskY - (shared ? 0 : 10))
  ctx.stroke()
  ctx.fillStyle = shared ? PINK : RED
  ctx.beginPath()
  ctx.arc(riskX + (riskShare - 0.5) * 70, riskY - 8, 5, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1
}

function drawS4({ ctx, w, h, t, mobile, reduced, state }: Frame) {
  const points = mobile
    ? [
        { x: w * 0.028, y: h * 0.15 },
        { x: w * 0.028, y: h * 0.36 },
        { x: w * 0.032, y: h * 0.58 },
        { x: w * 0.03, y: h * 0.78 },
        { x: w * 0.034, y: h * 0.94 },
      ]
    : [
        { x: w * 0.035, y: h * 0.2 },
        { x: w * 0.035, y: h * 0.42 },
        { x: w * 0.49, y: h * 0.58 },
        { x: w * 0.965, y: h * 0.4 },
        { x: w * 0.965, y: h * 0.72 },
      ]
  const stage = Math.round(state.control * 3)
  const drawUntil = reduced ? 1 : Math.min(1, 0.55 + state.scroll * 0.45)
  const segments = points.length - 1
  const walked = drawUntil * segments
  const trace = () => {
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    for (let i = 0; i < segments; i++) {
      const local = Math.min(1, Math.max(0, walked - i))
      if (local <= 0) break
      const x = lerp(points[i].x, points[i + 1].x, local)
      const y = lerp(points[i].y, points[i + 1].y, local)
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  ctx.lineCap = "round"
  ctx.lineJoin = "round"
  ctx.globalAlpha = 1
  ctx.strokeStyle = "rgba(255, 188, 128, 0.95)"
  ctx.lineWidth = mobile ? 7 : 6.5
  ctx.shadowBlur = 0
  trace()
  ctx.strokeStyle = "#E06A00"
  ctx.lineWidth = mobile ? 3.4 : 3
  ctx.shadowColor = "rgba(255, 127, 0, 0.7)"
  ctx.shadowBlur = 12
  trace()
  ctx.shadowBlur = 0

  points.forEach((point, i) => {
    const lit = i <= stage || state.scroll > i / 5
    const mark = mobile ? 5 : 7
    ctx.globalAlpha = lit ? 1 : 0.45
    ctx.fillStyle = lit ? "#C2186A" : "#6b6b6b"
    ctx.beginPath()
    ctx.moveTo(point.x, point.y - mark)
    ctx.lineTo(point.x + mark, point.y)
    ctx.lineTo(point.x, point.y + mark)
    ctx.lineTo(point.x - mark, point.y)
    ctx.closePath()
    ctx.fill()
  })

  state.answers.forEach((answer, i) => {
    if (!answer) return
    const a = points[Math.min(points.length - 2, Math.floor(i / 2))]
    const b = points[Math.min(points.length - 1, Math.floor(i / 2) + 1)]
    const gap = answer === 1 ? 0 : 1
    ctx.globalAlpha = answer === 2 ? 0.85 : 0.4
    ctx.strokeStyle = answer === 2 ? ORANGE : answer === 1 ? PEACH : RED
    ctx.lineWidth = answer === 2 ? 3 : 1.5
    ctx.beginPath()
    ctx.moveTo(lerp(a.x, b.x, 0.15 + (i % 2) * 0.2), lerp(a.y, b.y, 0.15 + (i % 2) * 0.2) - gap * 10)
    ctx.lineTo(lerp(a.x, b.x, 0.55 + (i % 2) * 0.15), lerp(a.y, b.y, 0.55 + (i % 2) * 0.15) - gap * 10)
    ctx.stroke()
  })

  const dust = mobile ? 12 : 28
  for (let i = 0; i < dust; i++) {
    const x = rand(i + 1) * w
    const y = rand(i + 4) * h + (reduced ? 0 : Math.sin(t * 0.0004 + i) * 6)
    ctx.globalAlpha = 0.25
    ctx.fillStyle = PEACH
    ctx.fillRect(x, y, 2, 2)
  }
  ctx.globalAlpha = 1
}
