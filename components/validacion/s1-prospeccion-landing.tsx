import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FaqList,
  LandingCta,
  LandingFooter,
  LandingHeader,
  StickyMobileCta,
} from "@/components/validacion/landing-chrome"
import { CompactQuote, EyebrowBadge } from "@/components/validacion/visual"
import { SectionDecor, Spotlight } from "@/components/validacion/atmosphere"
import { AnimatedNumber, HeroParallax, Reveal } from "@/components/validacion/motion"
import { S1Calculator } from "@/components/validacion/s1-calculator"
import { S1ProcessVisual } from "@/components/validacion/s1-process-visual"
import { HeroControl } from "@/components/validacion/scene/hero-control"
import { SceneShell } from "@/components/validacion/scene/scene-shell"

const SERVICIO = "prospeccion-b2b" as const

export function S1ProspeccionLanding() {
  return (
    <SceneShell scene="s1">
    <div className="mdk-landing mdk-landing-s1 min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />

      <section className="mdk-section mdk-tone-dark pt-20 sm:pt-24 pb-8 sm:pb-12">
        <SectionDecor accent="nodes" />
        <div className="mdk-hero-glow" aria-hidden="true" />
        <div className="mdk-section-body max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <EyebrowBadge>PROSPECCIÓN B2B · MARCA PERSONAL + SALES NAVIGATOR</EyebrowBadge>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] text-balance">
              Tu mercado no te conoce
              <span className="block text-gradient-mdk mt-1">aunque seas el mejor.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              Sin autoridad en LinkedIn no hay reunión. Construimos la marca personal del fundador y un proceso con Sales Navigator + IA que llega a decisores.
            </p>
            <HeroParallax>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="mdk-cta-shine mdk-cta-press bg-gradient-mdk text-[#141414] hover:opacity-100 rounded-full">
                <a href="#proceso">Ver el proceso</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="mdk-cta-press rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
            <HeroControl scene="s1" />
            </HeroParallax>
          </div>
          <Reveal delay={0.08} className="mdk-sticky-chapter">
            <S1ProcessVisual />
            <CompactQuote
              tag="CITA · VENTAS DESDE ADENTRO"
              quote="Para el equipo de ventas el lead barato es nada, o a veces el lead caro lo es todo."
              attribution="Martín Giorgis · MDK"
            />
          </Reveal>
        </div>
      </section>

      <section id="proceso" className="mdk-section mdk-tone-bone py-10 sm:py-14">
        <SectionDecor accent="geo" />
        <div className="mdk-section-body max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-2">Marca personal primero. Después, la reunión.</h2>
            <p className="text-center text-sm text-muted-foreground mb-8 max-w-2xl mx-auto">
              El decisor responde distinto cuando ya vio quién le escribe.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              { n: "01", t: "Perfil y posicionamiento", d: "El fundador deja de ser un desconocido. El perfil habla el idioma del ICP." },
              { n: "02", t: "Contenido con IA", d: "Criterio publicado con tu voz. Cada pieza sale con tu aprobación." },
              { n: "03", t: "Sales Navigator + IA", d: "Cuentas, personalización y reuniones asistidas con quien decide." },
            ].map((item, index) => (
              <Reveal key={item.n} delay={index * 0.08}>
                <Spotlight className="mdk-card-lift h-full rounded-2xl border border-border bg-card p-5">
                  <p className="font-display text-3xl text-primary">{item.n}</p>
                  <p className="mt-2 font-medium text-foreground">{item.t}</p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12} className="mt-8">
            <S1Calculator />
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark py-10 sm:py-14">
        <SectionDecor accent="none" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-5">Una reunión asistida no sale de un mensaje en frío. Sale de un sistema.</h2>
          </Reveal>
          <Tabs defaultValue="marca" className="mdk-tab-smooth">
            <TabsList className="w-full h-auto flex flex-wrap justify-center gap-1 bg-[#1a1a1a] border border-primary/30 p-1">
              <TabsTrigger value="marca">Marca personal</TabsTrigger>
              <TabsTrigger value="navigator">Sales Navigator</TabsTrigger>
              <TabsTrigger value="ia">IA y reunión</TabsTrigger>
            </TabsList>
            <TabsContent value="marca" className="mt-4 p-5 rounded-2xl border border-primary/35 bg-[#1a1a1a] text-base text-[#d4d4d4] leading-relaxed shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              Perfil, posicionamiento y contenido con IA. El vocero publica criterio antes de que llegue el mensaje. Cada pieza sale con su aprobación.
            </TabsContent>
            <TabsContent value="navigator" className="mt-4 p-5 rounded-2xl border border-primary/35 bg-[#1a1a1a] text-base text-[#d4d4d4] leading-relaxed shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              Definimos por escrito qué empresa y qué cargo cuentan como reunión válida. Sales Navigator arma la lista de cuentas y decisores sobre ese criterio.
            </TabsContent>
            <TabsContent value="ia" className="mt-4 p-5 rounded-2xl border border-primary/35 bg-[#1a1a1a] text-base text-[#d4d4d4] leading-relaxed shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              La IA personaliza el contacto por cuenta y cargo. Confirmamos asistencia y tu equipo recibe el brief del prospecto antes de la reunión.
            </TabsContent>
          </Tabs>
          <p className="mt-5 text-base text-center text-foreground leading-relaxed">Confirmamos asistencia y tu equipo recibe el brief del prospecto antes de la reunión.</p>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark py-10 sm:py-12 border-y border-primary/20">
        <SectionDecor accent="none" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3">
            <Spotlight className="rounded-2xl border border-primary/40 bg-[#1a1a1a] p-4 text-center shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              <p className="font-display text-3xl text-primary">
                US$ <AnimatedNumber value={599} />
              </p>
              <p className="text-xs text-[#d4d4d4] mt-1">por mes</p>
            </Spotlight>
            <Spotlight className="rounded-2xl border border-primary/40 bg-[#1a1a1a] p-4 text-center shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              <p className="font-display text-3xl text-primary">
                US$ <AnimatedNumber value={50} />
              </p>
              <p className="text-xs text-[#d4d4d4] mt-1">por reunión asistida</p>
            </Spotlight>
          </div>
          <div className="mt-5 space-y-3 text-base text-muted-foreground leading-relaxed text-center">
            <p className="text-foreground">US$ 599 por mes + US$ 50 por reunión asistida.</p>
            <p>Una reunión agendada a la que el prospecto no asiste no se factura.</p>
            <p>Las reuniones fuera del criterio de ICP acordado quedan sin cargo.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section mdk-tone-light py-10 sm:py-14">
        <SectionDecor accent="arcs" />
        <div className="mdk-section-body max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-center mb-5">Preguntas frecuentes</h2>
          <FaqList
            faqs={[
              { q: "¿Qué pasa si el prospecto no asiste?", a: "Esa reunión no genera el variable de US$ 50." },
              { q: "¿Cómo se define el ICP?", a: "En el diagnóstico, por escrito: industria, tamaño, cargo que decide y criterios de descarte." },
              { q: "¿Quién aprueba el contenido de marca personal?", a: "El vocero de tu empresa, antes de publicar." },
              { q: "¿Sales Navigator está incluido?", a: "La licencia de Sales Navigator se abona directo a LinkedIn. MDK opera el proceso." },
            ]}
          />
        </div>
      </section>

      <section id="cierre" className="mdk-section mdk-tone-close py-12 sm:py-16 text-center px-4">
        <SectionDecor accent="glow" />
        <div className="mdk-section-body">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-5 max-w-2xl mx-auto">Cada semana sin autoridad en LinkedIn es una reunión que el decisor le da a otro.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
        </div>
      </section>
      <LandingFooter />
      <StickyMobileCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
    </div>
    </SceneShell>
  )
}
