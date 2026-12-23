import { Bot, User, ArrowRight, MessageSquare, Database, Lightbulb, Zap, Target, Handshake, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const aiTasks = [
  { icon: MessageSquare, text: "Analizar conversaciones" },
  { icon: Database, text: "Organizar información" },
  { icon: Lightbulb, text: "Sugerir respuestas" },
  { icon: Zap, text: "Automatizar tareas operativas" }
]

const humanTasks = [
  { icon: Target, text: "Estrategia comercial" },
  { icon: Handshake, text: "Relación con el cliente" },
  { icon: CheckCircle2, text: "Cierre de ventas" }
]

export function HumanAISection() {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-1/2 h-96 bg-primary/5 rounded-full blur-[128px] -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-1/2 h-96 bg-accent/5 rounded-full blur-[128px] -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm text-primary font-medium uppercase tracking-wider">Nuevo modelo</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
            AI + HUMANOS{" "}
            <span className="text-gradient-mdk">OPERANDO VENTAS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Estamos construyendo un nuevo modelo de operación comercial. Equipos donde la inteligencia artificial y especialistas trabajan juntos para operar procesos comerciales.
          </p>
        </div>

        {/* AI Sales Pod visual */}
        <div className="bg-background border border-border rounded-2xl p-8 mb-12">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl text-foreground uppercase mb-2">AI SALES PODS</h3>
            <p className="text-muted-foreground">Equipos comerciales más eficientes y escalables</p>
          </div>

          {/* Two columns */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* AI Column */}
            <div className="p-6 rounded-xl border border-primary/20 bg-primary/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground">La AI se encarga de:</h4>
                  <p className="text-sm text-muted-foreground">Tareas operativas automatizadas</p>
                </div>
              </div>

              <div className="space-y-3">
                {aiTasks.map((task, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-background/50"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <task.icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground">{task.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Human Column */}
            <div className="p-6 rounded-xl border border-accent/20 bg-accent/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <User className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground">Los especialistas se enfocan en:</h4>
                  <p className="text-sm text-muted-foreground">Alto valor estratégico</p>
                </div>
              </div>

              <div className="space-y-3">
                {humanTasks.map((task, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-background/50"
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <task.icon className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-foreground">{task.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl border border-border bg-background">
            <div className="flex items-center gap-3">
              <Bot className="h-6 w-6 text-primary" />
              <span className="text-muted-foreground">+</span>
              <User className="h-6 w-6 text-accent" />
              <span className="text-muted-foreground">=</span>
            </div>
            <span className="font-display text-xl text-foreground uppercase">Equipos comerciales más eficientes y escalables</span>
          </div>

          <div className="mt-8">
            <Button 
              size="lg"
              className="bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide"
              asChild
            >
              <a href="/servicios/ai-sales">
                Conocer AI Sales Pods
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
