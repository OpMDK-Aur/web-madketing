"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Check, X, Bot, Users, Zap, Target, ArrowRight } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { DiagnosticoFormDialog } from "@/components/vsl/diagnostico-form-dialog"

// Animated counter component
function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [value])
  
  return <span>{count}{suffix}</span>
}

const VIDEO_ID = "xRszDg-D5FU"

export default function VSLPage() {
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleSliderChange = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX
    const position = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100))
    setSliderPosition(position)
  }

  const handleMouseDown = () => setIsDragging(true)
  const handleMouseUp = () => setIsDragging(false)

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleSliderChange as any)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleSliderChange as any)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging])

  return (
    <div className="min-h-screen bg-[#09090B] text-white font-sans">
      {/* Grid background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,107,0,0.08),transparent_50%)]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#09090B]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Image src="/logo-mdk.png" alt="MDK" width={80} height={26} className="h-6 w-auto" />
            <div className="hidden md:flex items-center gap-1 text-xs text-zinc-500">
              <span className="px-2 py-0.5 bg-zinc-800 rounded font-mono">TECH SALES CO.</span>
            </div>
          </div>
          <DiagnosticoFormDialog>
            <Button size="sm" className="h-8 px-4 bg-white text-black hover:bg-zinc-200 rounded-md text-sm font-medium">
              Agendar
            </Button>
          </DiagnosticoFormDialog>
        </div>
      </header>

      {/* HERO with Live Dashboard Preview */}
      <section className="pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-800/50 border border-zinc-700 rounded-full text-xs text-zinc-400 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Google Partner Premier - Top 3% Mundial
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6">
                La mayoría pierde ventas.
                <br />
                <span className="text-zinc-500">Sin saberlo.</span>
              </h1>
              
              <p className="text-lg text-zinc-400 mb-8 max-w-lg leading-relaxed">
                Generan oportunidades. Las contactan.  Pero algo falla en el medio. Nosotros construimos el sistema que lo soluciona.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <DiagnosticoFormDialog>
                  <Button size="lg" className="h-12 px-6 bg-primary hover:bg-primary/90 text-white rounded-md font-medium">
                    Diagnóstico gratuito
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </DiagnosticoFormDialog>
              </div>
            </div>

            {/* Right: YouTube Video - click to play */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-orange-500/10 rounded-2xl blur-3xl opacity-30" />
              <div className="relative rounded-xl overflow-hidden border border-zinc-800/80 shadow-2xl shadow-primary/10 aspect-video bg-black">
                {videoPlaying ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                    title="MDK - Tech Sales Company"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    onClick={() => setVideoPlaying(true)}
                    className="absolute inset-0 w-full h-full group"
                    aria-label="Reproducir video"
                  >
                    {/* YouTube thumbnail */}
                    <img
                      src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                      alt="Video MDK"
                      className="w-full h-full object-cover"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/90 group-hover:bg-primary group-hover:scale-110 transition-all shadow-lg shadow-primary/40 flex items-center justify-center">
                        <svg className="w-7 h-7 sm:w-9 sm:h-9 text-white fill-white ml-1" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Companies - Logos */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-12">
              Empresas que confían en nosotros
            </p>

            {/* Scrolling marquee wrapper */}
            <div className="relative overflow-hidden">
              {/* Fade edges */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#09090B] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#09090B] to-transparent" />

              {(() => {
                const clients = [
                  { name: "Indusplast Piscinas", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iDvWl2dZxXqElvAYbmgB1CwkllRLPV.png", hasBg: false, scale: 1.1 },
                  { name: "VW Global", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QScHlxGoU1prSQoLRMhBHhpEkbG8Li.png", hasBg: false, scale: 1.1 },
                  { name: "Universidad Kennedy", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Xs5QnQs46i2r2QYwdlVtqWFXQl5R4V.png", hasBg: false, scale: 1.5 },
                  { name: "Marchesini Desarrollos", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ClobVzEV6FJ6nyFf035WM4X4ILnyLk.png", hasBg: false, scale: 1.6 },
                  { name: "Hause Möbel", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0LLUyiJHKsYtl2W3VGKGCBiwOIPvcA.png", hasBg: true, scale: 1.0 },
                  { name: "Pire Rayen", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mhHFURQakPV1udVW5bVOr4U5FrC0kk.png", hasBg: false, scale: 1.1 },
                  { name: "Nobis", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iujw8gWf2IHfuHMHGygQvEoGhyJ9A5.png", hasBg: false, scale: 1.2 },
                  { name: "Biblos Asesores Comerciales", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oDWwLWD087S6lanLhNS5Vk3Eu9isWs.png", hasBg: false, scale: 1.2 },
                  { name: "Diez y Asociados", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AnQROa2XLt8Gt4HCVCOP5ZXSYBHv24.png", hasBg: false, scale: 1.3 },
                  { name: "MundosE", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0Q7LJQJ0TbPgMvpZUIXG5MZDzIQcBE.png", hasBg: false, scale: 1.1 },
                  { name: "Mocona", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cPSKk8Kjj0xV2uHeHzpRTAvomYlJhi.png", hasBg: false, scale: 1.2 },
                ]
                return (
                  <div className="flex gap-6 animate-marquee">
                    {[...clients, ...clients].map((client, index) => (
                      <div
                        key={index}
                        className={`flex-shrink-0 flex items-center justify-center rounded-xl border border-zinc-800 hover:border-primary/40 transition-all duration-300 w-36 h-20 px-4 ${client.hasBg ? 'bg-[#c0392b]' : 'bg-white'}`}
                      >
                        <img
                          src={client.src}
                          alt={client.name}
                          className="max-h-12 max-w-full w-auto object-contain"
                          style={{
                            ...(!client.hasBg ? { mixBlendMode: "multiply" as const } : {}),
                            transform: `scale(${client.scale})`,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section - NEW Before/After Slider with Visuals */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto">
          {/* Title and Subtitle */}
          <div className="mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              La diferencia entre tener o no
              <br />
              <span className="text-primary">un sistema de ventas</span>
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto mt-6">
              La mayoría de las empresas no tienen problema de oportunidades. Tienen problemas en su proceso comercial.
            </p>
          </div>

          {/* Before/After Slider - Visual Heavy */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            onMouseMove={handleSliderChange as any}
            onTouchMove={handleSliderChange as any}
            className={`relative rounded-2xl overflow-hidden border border-zinc-800 select-none group ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {/* BASE LAYER - Frustrated salesperson (always visible on right) */}
            <div className="absolute inset-0">
              <img
                src="/images/before-frustrated.jpg"
                alt="Vendedor frustrado sin sistema comercial"
                className="w-full h-full object-cover"
              />
              {/* Red tint overlay */}
              <div className="absolute inset-0 bg-red-950/40" />
              {/* Label - positioned on right side */}
              <div className="absolute top-6 right-6 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                <X className="w-4 h-4 text-red-400" />
                <span className="text-xs font-mono text-red-400 uppercase tracking-wider font-bold">Sin sistema comercial</span>
              </div>
              {/* Bottom caption - positioned on right */}
              <div className="absolute bottom-6 right-6 max-w-xs">
                <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-3 space-y-1.5">
                  {["Oportunidades sin seguimiento", "Sin visibilidad del pipeline", "Equipo desordenado"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-red-400/90">
                      <X className="w-3 h-3 flex-shrink-0" />
                      <span className="text-xs font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* REVEAL LAYER - Team with dashboards (revealed by slider from left) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="/images/after-dashboard.jpg"
                alt="Equipo comercial revisando indicadores con MDK"
                className="w-full h-full object-cover"
                style={{ minWidth: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
              />
              {/* Orange tint overlay */}
              <div className="absolute inset-0 bg-primary/20" />
              {/* Label */}
              <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                <Check className="w-4 h-4 text-primary" />
                <span className="text-xs font-mono text-primary uppercase tracking-wider font-bold">Con MDK</span>
              </div>
              {/* Bottom caption */}
              <div className="absolute bottom-6 left-6 max-w-xs">
                <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-3 space-y-1.5">
                  {["Pipeline visible en tiempo real", "Indicadores claros y accionables", "Equipo alineado y productivo"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-primary/90">
                      <Check className="w-3 h-3 flex-shrink-0" />
                      <span className="text-xs font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Slider handle - Vertical Bar */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-white to-transparent transition-opacity"
              style={{ left: `${sliderPosition}%`, opacity: isDragging ? 1 : 0.4 }}
            >
              {/* Handle circle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="flex gap-1.5">
                  <div className="w-0.5 h-4 bg-zinc-900 rounded-full" />
                  <div className="w-0.5 h-4 bg-zinc-900 rounded-full" />
                </div>
              </div>
            </div>

            {/* Aspect ratio container */}
            <div className="aspect-video" />
          </div>

          {/* CTA Below Slider */}
          <div className="mt-12 text-center">
            <DiagnosticoFormDialog>
              <Button size="lg" className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-md font-medium mb-3">
                Quiero ordenar mi sistema comercial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </DiagnosticoFormDialog>
            <p className="text-xs text-zinc-600">Aplicá para ver si podemos ayudarte</p>
          </div>
        </div>
      </section>

      {/* Solution - 3 Pillars */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded text-xs text-primary font-mono mb-4">
              SOLUTION_STACK
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Construimos sistemas comerciales completos.
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Implementamos infraestructura de ventas que opera 24/7 con inteligencia artificial y humanos que acompañan todo el proceso.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                icon: Target,
                title: "Generación de Demanda",
                desc: "Oportunidades calificadas que encajan con tu ICP. Ads, content, SEO integrado.",
                tag: "DEMAND_GEN",
              },
              {
                icon: Zap,
                title: "Sistema Comercial",
                desc: "CRM configurado, procesos definidos, seguimiento automatizado.",
                tag: "SALES_OPS",
              },
              {
                icon: Bot,
                title: "AI + Humanos",
                desc: "AI que contacta y califica. Humanos que cierran deals complejos.",
                tag: "AI_LAYER",
              },
            ].map((pillar, idx) => (
              <div key={idx} className="group p-6 bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 rounded-lg transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                    <pillar.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-[10px] text-zinc-600 font-mono">{pillar.tag}</span>
                </div>
                <h3 className="font-semibold text-white mb-2">{pillar.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI vs Human Split */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              AI + Humanos = La fórmula
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* AI */}
            <div className="p-6 bg-gradient-to-br from-primary/10 to-zinc-900 border border-primary/20 rounded-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">AI</h3>
                  <p className="text-xs text-zinc-500">Opera 24/7, sin descanso</p>
                </div>
              </div>
              <ul className="space-y-2">
                {["Responde en segundos", "Califica automáticamente", "Agenda reuniones", "Seguimiento infinito"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Humans */}
            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-zinc-900 border border-blue-500/20 rounded-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Humanos</h3>
                  <p className="text-xs text-zinc-500">Cierran lo que importa</p>
                </div>
              </div>
              <ul className="space-y-2">
                {["Deals complejos", "Objeciones difíciles", "Negociación", "Relaciones de valor"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-xs text-emerald-400 font-mono mb-4">
              METRICS_VERIFIED
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Resultados medibles.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { value: 85, suffix: "%", label: "Aumento en tasa de contacto" },
              { value: 3, suffix: "x", label: "Más reuniones calificadas" },
              { value: 140, suffix: "%", label: "ROI promedio año 1" },
            ].map((stat, idx) => (
              <div key={idx} className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-lg text-center">
                <div className="text-5xl font-bold text-white font-mono mb-2">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualification */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              No es para todos.
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Trabajamos mejor con empresas que ya tienen estructura comercial, presupuesto y ambición de escalar de verdad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Es para vos */}
            <div className="p-6 border border-emerald-500/20 bg-emerald-500/5 rounded-lg">
              <h3 className="font-semibold text-emerald-400 mb-6 flex items-center gap-2 text-lg">
                <Check className="w-5 h-5" />
                Es para vos si...
              </h3>
              <ul className="space-y-4">
                {[
                  "Tenés una empresa mediana o grande con objetivos comerciales claros",
                  "Ya invertís en marketing o ventas y querés mejorar el retorno",
                  "Tenés equipo comercial, SDRs o vendedores que necesitan más y mejores oportunidades",
                  "Tu proceso de venta requiere seguimiento, velocidad y control del funnel",
                  "Querés integrar marketing, ventas y tecnología para crecer de forma predecible",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* No es para vos */}
            <div className="p-6 border border-red-500/20 bg-red-500/5 rounded-lg">
              <h3 className="font-semibold text-red-400 mb-6 flex items-center gap-2 text-lg">
                <X className="w-5 h-5" />
                No es para vos si...
              </h3>
              <ul className="space-y-4">
                {[
                  "Recién estás empezando o todavía no validaste tu oferta",
                  "Buscás más oportunidades sin ordenar antes el proceso comercial",
                  "No tenés equipo para tomar y trabajar la demanda",
                  "Tu única variable de decisión es el precio",
                  "Esperás resultados serios sin inversión, sin sistema y sin seguimiento",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                    <X className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            ¿Cuánto vale recuperar $500K en ventas?
          </h2>
          <p className="text-zinc-400 mb-8">
            Tu diagnóstico cuesta 60 minutos. Probablemente descubras $100K+ en oportunidades.
          </p>

          <DiagnosticoFormDialog>
            <Button size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-white rounded-md font-medium text-lg">
              Agendar diagnóstico gratuito
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </DiagnosticoFormDialog>

          <p className="text-xs text-zinc-600 mt-6">
            Cupos limitados: 5 diagnósticos por semana.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-zinc-800/50">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <div className="flex items-center gap-2">
            <Image src="/logo-mdk.png" alt="MDK" width={60} height={20} className="h-4 w-auto opacity-50" />
            <span>· Madketing S.R.L.</span>
          </div>
          <div className="flex items-center gap-4">
            <span>info@madketing.io</span>
            <span>·</span>
            <a href="tel:+5493512398012" className="hover:text-white transition-colors">+54 9 351 239-8012</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
