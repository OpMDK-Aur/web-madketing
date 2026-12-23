"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, TrendingUp, Users, Zap, Calendar, Target, BarChart3, CheckCircle2, MessageSquare, Bell, ArrowUpRight } from "lucide-react"

// Animated counter hook
function useAnimatedCounter(end: number, duration: number = 2000, prefix: string = "", suffix: string = "") {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [isVisible, end, duration])

  return { count, ref, display: `${prefix}${count.toLocaleString()}${suffix}` }
}

// Live notifications data
const liveNotifications = [
  { type: "lead", message: "Nuevo lead calificado de Google Ads", time: "hace 2 min" },
  { type: "meeting", message: "Reunión agendada con Empresa ABC", time: "hace 5 min" },
  { type: "deal", message: "Propuesta enviada - $45,000", time: "hace 8 min" },
  { type: "ai", message: "AI calificó 12 leads automáticamente", time: "hace 12 min" },
  { type: "win", message: "Deal cerrado! +$85,000", time: "hace 15 min" },
]

export function HeroSection() {
  const [currentNotification, setCurrentNotification] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [showNotification, setShowNotification] = useState(true)
  const [progressBars, setProgressBars] = useState([0, 0, 0])
  const [pipelineWidths, setPipelineWidths] = useState([0, 0, 0, 0])

  // Animated counters
  const pipeline = useAnimatedCounter(2.4, 2000, "$", "M")
  const reuniones = useAnimatedCounter(47, 1800)
  const winRate = useAnimatedCounter(34, 1600, "", "%")
  const forecast = useAnimatedCounter(92, 2200, "", "%")
  const leadsHoy = useAnimatedCounter(24, 2000, "+")

  // Cycle through notifications
  useEffect(() => {
    const interval = setInterval(() => {
      setShowNotification(false)
      setTimeout(() => {
        setCurrentNotification((prev) => (prev + 1) % liveNotifications.length)
        setShowNotification(true)
        setIsTyping(true)
        setTimeout(() => setIsTyping(false), 1500)
      }, 300)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Animate progress bars on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgressBars([85, 70, 55])
      setPipelineWidths([40, 30, 20, 10])
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const notification = liveNotifications[currentNotification]

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Animated background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "1s" }} />
        {/* Floating particles */}
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDuration: "3s" }} />
        <div className="absolute top-2/3 left-1/3 w-1.5 h-1.5 bg-accent/40 rounded-full animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }} />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-primary/30 rounded-full animate-bounce" style={{ animationDuration: "5s", animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm text-primary font-medium uppercase tracking-wider">Tech Sales Company</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              LA NUEVA FORMA DE{" "}
              <span className="text-gradient-mdk">
                ESCALAR VENTAS
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed text-pretty">
              Diseñamos, implementamos y operamos sistemas de ventas completos: estrategia, tecnología, AI y equipo especializado.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-10">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 text-base px-8 py-6 h-auto group rounded-full font-medium uppercase tracking-wide"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                  Hablar con un especialista
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="text-base px-8 py-6 h-auto border-border text-foreground hover:bg-secondary rounded-full font-medium group"
                asChild
              >
                <a href="#como-funciona">
                  <Play className="mr-2 h-4 w-4" />
                  Conocer cómo funciona
                </a>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <span>+150% pipeline</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <span>+50 empresas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-4 w-4 text-primary" />
                </div>
                <span>Google Partner Premier - Top 3% Mundial</span>
              </div>
            </div>
          </div>

          {/* Right visual - Dynamic Sales Command Center Dashboard */}
          <div className="relative hidden lg:block">
            {/* Main Dashboard Card */}
            <div className="relative bg-card/90 backdrop-blur-md border border-border rounded-2xl p-5 shadow-2xl">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-mdk rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                    <BarChart3 className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Centro de Control Comercial</h3>
                    <p className="text-xs text-muted-foreground">Actualizado en tiempo real</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium text-green-500">Sistema activo 24/7</span>
                </div>
              </div>

              {/* KPI Row with animated counters */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div ref={pipeline.ref} className="bg-secondary/50 rounded-xl p-3 hover:bg-secondary/70 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-2 mb-1">
                    <Target className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs text-muted-foreground">Pipeline</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">{pipeline.display}</p>
                  <div className="flex items-center gap-1">
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                    <p className="text-xs text-green-500">+23% vs mes ant.</p>
                  </div>
                </div>
                <div ref={reuniones.ref} className="bg-secondary/50 rounded-xl p-3 hover:bg-secondary/70 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    <span className="text-xs text-muted-foreground">Reuniones</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">{reuniones.display}</p>
                  <div className="flex items-center gap-1">
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                    <p className="text-xs text-green-500">+18 esta semana</p>
                  </div>
                </div>
                <div ref={winRate.ref} className="bg-secondary/50 rounded-xl p-3 hover:bg-secondary/70 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs text-muted-foreground">Win Rate</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">{winRate.display}</p>
                  <div className="flex items-center gap-1">
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                    <p className="text-xs text-green-500">+8% vs Q1</p>
                  </div>
                </div>
              </div>

              {/* Pipeline by Stage - Animated bars */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-foreground">Pipeline por etapa</span>
                  <span className="text-xs text-muted-foreground">32 oportunidades activas</span>
                </div>
                <div className="flex gap-1 h-9 overflow-hidden rounded-lg">
                  <div 
                    className="bg-primary/60 flex items-center justify-center transition-all duration-1000 ease-out"
                    style={{ flex: pipelineWidths[0] / 10 }}
                  >
                    <span className="text-[10px] text-white font-medium">Prospecto</span>
                  </div>
                  <div 
                    className="bg-primary/80 flex items-center justify-center transition-all duration-1000 ease-out delay-100"
                    style={{ flex: pipelineWidths[1] / 10 }}
                  >
                    <span className="text-[10px] text-white font-medium">Demo</span>
                  </div>
                  <div 
                    className="bg-accent/80 flex items-center justify-center transition-all duration-1000 ease-out delay-200"
                    style={{ flex: pipelineWidths[2] / 10 }}
                  >
                    <span className="text-[10px] text-white font-medium">Propuesta</span>
                  </div>
                  <div 
                    className="bg-gradient-mdk flex items-center justify-center transition-all duration-1000 ease-out delay-300"
                    style={{ flex: pipelineWidths[3] / 10 }}
                  >
                    <span className="text-[10px] text-white font-medium">Cierre</span>
                  </div>
                </div>
              </div>

              {/* Team Performance with animated bars */}
              <div className="bg-secondary/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-foreground">Performance del equipo</span>
                  <span className="text-xs text-primary cursor-pointer hover:underline">Ver todos</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { name: "Martín G.", deals: 8, revenue: "$340K", color: "from-primary to-accent" },
                    { name: "Lucía R.", deals: 6, revenue: "$280K", color: "from-accent to-primary" },
                    { name: "Carlos M.", deals: 5, revenue: "$195K", color: "from-primary/80 to-accent/80" },
                  ].map((rep, i) => (
                    <div key={i} className="flex items-center gap-3 group cursor-pointer">
                      <div className="w-7 h-7 rounded-full bg-gradient-mdk flex items-center justify-center text-[10px] font-bold text-white group-hover:scale-110 transition-transform">
                        {rep.name.split(' ')[0][0]}{rep.name.split(' ')[1][0]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-foreground">{rep.name}</span>
                          <span className="text-xs text-muted-foreground">{rep.deals} deals - {rep.revenue}</span>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${rep.color} rounded-full transition-all duration-1000 ease-out`}
                            style={{ 
                              width: `${progressBars[i]}%`,
                              transitionDelay: `${i * 200}ms`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Card - Forecast with animation */}
            <div ref={forecast.ref} className="absolute -top-4 -right-4 bg-card border border-border rounded-xl p-3 shadow-lg hover:scale-105 transition-transform cursor-pointer">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-xs font-medium">Forecast Q1</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-foreground">{forecast.display}</span>
                <span className="text-xs text-muted-foreground">de cuota</span>
              </div>
              {/* Mini progress bar */}
              <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full transition-all duration-2000" style={{ width: "92%" }} />
              </div>
            </div>

            {/* Floating Card - Live Notifications */}
            <div className={`absolute -bottom-3 -left-4 bg-card border border-border rounded-xl p-3 shadow-lg min-w-[220px] transition-all duration-300 ${showNotification ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center">
                  {notification.type === 'lead' && <Target className="h-3.5 w-3.5 text-primary" />}
                  {notification.type === 'meeting' && <Calendar className="h-3.5 w-3.5 text-accent" />}
                  {notification.type === 'deal' && <MessageSquare className="h-3.5 w-3.5 text-primary" />}
                  {notification.type === 'ai' && <Zap className="h-3.5 w-3.5 text-primary" />}
                  {notification.type === 'win' && <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />}
                </div>
                <div className="flex items-center gap-1">
                  <Bell className="h-3 w-3 text-primary animate-bounce" />
                  <span className="text-xs font-medium text-foreground">Actividad en vivo</span>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground mb-1">
                {notification.message}
                {isTyping && <span className="animate-pulse">|</span>}
              </p>
              <p className="text-[10px] text-muted-foreground/60">{notification.time}</p>
            </div>

            {/* Extra floating element - AI Badge */}
            <div ref={leadsHoy.ref} className="absolute top-1/2 -right-8 bg-gradient-mdk text-white rounded-lg px-3 py-2 shadow-lg shadow-primary/30 animate-bounce" style={{ animationDuration: "3s" }}>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <div>
                  <p className="text-xs font-bold">{leadsHoy.display} leads</p>
                  <p className="text-[10px] opacity-80">calificados por AI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
