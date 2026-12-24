"use client"

import { useState } from "react"
import Image from "next/image"
import { 
  Play, 
  ArrowRight, 
  Check, 
  Zap, 
  Users, 
  BarChart3, 
  Bot, 
  Target,
  Phone,
  MessageSquare,
  TrendingUp,
  Clock,
  Shield,
  ChevronDown,
  Calendar,
  CheckCircle2,
  XCircle,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingVSL() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white">
      {/* Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Image 
            src="/logo-mdk.png" 
            alt="MDK" 
            width={100} 
            height={32} 
            className="h-8 w-auto"
          />
          <Button 
            onClick={scrollToCTA}
            className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 text-white rounded-full px-6"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Agendar diagnóstico
          </Button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Tech Sales Company</span>
            <span className="text-white/30">|</span>
            <span>No somos una agencia</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="text-white">Dejá de perder leads.</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-orange-400 to-amber-400 bg-clip-text text-transparent">
              Convertí más con AI + Humanos.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Implementamos sistemas de ventas con inteligencia artificial que contactan, califican y hacen seguimiento automático. Tu equipo solo cierra.
          </p>

          {/* VSL Video Container */}
          <div className="relative max-w-4xl mx-auto mb-10">
            <div className="aspect-video bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-primary/10">
              {!isVideoPlaying ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Video thumbnail overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
                  
                  {/* Play button */}
                  <button 
                    onClick={() => setIsVideoPlaying(true)}
                    className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-primary to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 transition-transform group"
                  >
                    <Play className="h-8 w-8 sm:h-10 sm:w-10 text-white ml-1 group-hover:scale-110 transition-transform" fill="white" />
                  </button>
                  
                  {/* Video duration badge */}
                  <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 backdrop-blur rounded-full text-sm text-gray-300">
                    12:34
                  </div>
                </div>
              ) : (
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="VSL Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </div>

          {/* CTA */}
          <Button 
            onClick={scrollToCTA}
            size="lg"
            className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 text-white text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
          >
            Quiero un diagnóstico gratuito
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>+50 empresas implementadas</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>+85% tasa de contacto</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>ROI en 90 días</span>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE BULLETS */}
      <section className="py-20 px-4 border-y border-white/5 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, text: "Contactá cada lead en segundos", highlight: "segundos" },
              { icon: Bot, text: "Automatizá seguimientos con AI", highlight: "AI" },
              { icon: TrendingUp, text: "Aumentá conversión sin más vendedores", highlight: "sin más vendedores" },
              { icon: BarChart3, text: "Visibilidad total de tu funnel", highlight: "total" },
            ].map((item, i) => (
              <div 
                key={i}
                className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:border-primary/30 hover:bg-white/[0.07] transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-gray-300 text-sm font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">Cómo funciona</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Un sistema, no un servicio
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              No vendemos horas ni campañas. Implementamos un sistema completo que opera 24/7.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: Target,
                title: "Generación de demanda",
                description: "Captamos leads calificados con campañas de paid media optimizadas por AI."
              },
              {
                step: "02",
                icon: Bot,
                title: "Contacto AI instantáneo",
                description: "Agentes de AI contactan y califican cada lead en menos de 60 segundos."
              },
              {
                step: "03",
                icon: MessageSquare,
                title: "Seguimiento automático",
                description: "Secuencias multicanal (WhatsApp, email, llamadas) hasta lograr la reunión."
              },
              {
                step: "04",
                icon: Users,
                title: "Cierre humano",
                description: "Tu equipo recibe leads calientes, listos para cerrar. Sin pérdida de tiempo."
              },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="p-6 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl hover:border-primary/30 transition-all h-full">
                  {/* Step number */}
                  <div className="text-5xl font-bold text-white/5 absolute top-4 right-4 group-hover:text-primary/10 transition-colors">
                    {item.step}
                  </div>
                  
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-orange-500/10 flex items-center justify-center mb-5">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
                
                {/* Connector line */}
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-white/20 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-24 px-4 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">Resultados reales</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Empresas que ya transformaron sus ventas
            </h2>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { metric: "+85%", label: "Tasa de contacto" },
              { metric: "3x", label: "Más reuniones agendadas" },
              { metric: "-60%", label: "Costo por lead calificado" },
              { metric: "90 días", label: "Tiempo promedio a ROI" },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-white/5 border border-white/10 rounded-xl">
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent mb-2">
                  {item.metric}
                </div>
                <p className="text-gray-400 text-sm">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Client logos placeholder */}
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            {["Empresa 1", "Empresa 2", "Empresa 3", "Empresa 4", "Empresa 5"].map((name, i) => (
              <div key={i} className="px-6 py-3 bg-white/5 rounded-lg text-gray-500 text-sm">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALIFICATION SECTION */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">Importante</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Esto no es para todos
            </h2>
            <p className="text-gray-400">
              Somos selectivos con quién trabajamos porque nuestro sistema requiere compromiso.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* For whom */}
            <div className="p-8 bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">Es para vos si...</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Ya invertís en marketing (ads, contenido, etc.)",
                  "Tenés un equipo comercial de al menos 2 personas",
                  "Facturás más de USD 50k mensuales",
                  "Querés escalar sin multiplicar tu equipo",
                  "Entendés que la tecnología es clave para crecer",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <Check className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not for whom */}
            <div className="p-8 bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                  <XCircle className="h-5 w-5 text-red-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">No es para vos si...</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Recién estás empezando tu negocio",
                  "No tenés proceso comercial definido",
                  "Buscás resultados mágicos sin esfuerzo",
                  "No estás dispuesto a implementar tecnología",
                  "Tu ticket promedio es menor a USD 500",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <XCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* OFFER SECTION */}
      <section className="py-24 px-4 bg-gradient-to-b from-primary/5 via-transparent to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">La oferta</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Diagnóstico gratuito de tu proceso comercial
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              En 45 minutos analizamos tu operación actual y te mostramos exactamente dónde estás perdiendo oportunidades.
            </p>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-8 md:p-10">
            <h3 className="text-xl font-semibold text-white mb-6">Qué incluye el diagnóstico:</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                "Análisis de tu proceso de ventas actual",
                "Identificación de cuellos de botella",
                "Cálculo de oportunidades perdidas",
                "Recomendaciones de automatización",
                "Roadmap de implementación personalizado",
                "Estimación de ROI potencial",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 bg-primary/10 border border-primary/20 rounded-xl">
              <Shield className="h-8 w-8 text-primary flex-shrink-0" />
              <p className="text-sm text-gray-300">
                <span className="text-white font-medium">Sin compromiso.</span> Si después del diagnóstico decidís que no es para vos, no pasa nada. Te llevás el análisis gratis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase text-sm">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "¿En qué se diferencia MDK de una agencia de marketing?",
                a: "Las agencias venden campañas y leads. Nosotros implementamos un sistema completo que incluye generación de demanda, contacto automático con AI, seguimiento multicanal y optimización continua. No vendemos horas, vendemos resultados."
              },
              {
                q: "¿Cuánto tiempo toma ver resultados?",
                a: "La implementación completa toma entre 4-6 semanas. Los primeros resultados (aumento en tasa de contacto y reuniones) se ven desde la semana 2. El ROI completo típicamente se logra en 90 días."
              },
              {
                q: "¿Necesito tener un equipo de ventas?",
                a: "Sí, necesitás al menos 1-2 personas dedicadas a cerrar ventas. Nuestro sistema se encarga de todo lo anterior (contacto, calificación, seguimiento), pero el cierre lo hacen humanos."
              },
              {
                q: "¿Cuánto cuesta el sistema?",
                a: "Depende del volumen de leads y la complejidad de tu proceso. Trabajamos con empresas que invierten desde USD 3,000/mes. En el diagnóstico te damos un presupuesto exacto según tu situación."
              },
              {
                q: "¿Qué pasa si ya tengo un CRM?",
                a: "Perfecto. Nos integramos con cualquier CRM (HubSpot, Salesforce, Pipedrive, etc.). No necesitás cambiar tus herramientas, las potenciamos con AI."
              },
            ].map((faq, i) => (
              <div 
                key={i}
                className="border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-medium text-white pr-4">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="final-cta" className="py-24 px-4 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px]" />
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary mb-8">
            <Clock className="h-4 w-4" />
            <span>Cupos limitados este mes</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            ¿Listo para dejar de perder oportunidades?
          </h2>
          
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Agendá tu diagnóstico gratuito y descubrí cuánto revenue estás dejando sobre la mesa.
          </p>

          <Button 
            size="lg"
            className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 text-white text-lg px-10 py-7 rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all"
            asChild
          >
            <a href="https://calendly.com/mdketing/diagnostico" target="_blank" rel="noopener noreferrer">
              <Calendar className="h-5 w-5 mr-2" />
              Agendar diagnóstico gratuito
              <ArrowRight className="h-5 w-5 ml-2" />
            </a>
          </Button>

          <p className="mt-6 text-sm text-gray-500">
            Sin compromiso. 45 minutos. 100% enfocado en tu negocio.
          </p>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-8 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Image 
              src="/logo-mdk.png" 
              alt="MDK" 
              width={60} 
              height={20} 
              className="h-5 w-auto opacity-50"
            />
            <span>© 2026 MDK · Madketing S.R.L.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:info@madketing.io" className="hover:text-white transition-colors">
              info@madketing.io
            </a>
            <a href="https://wa.me/5493516888063" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              +54 9 3516 88-8063
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
