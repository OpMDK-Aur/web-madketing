import { Building2, GraduationCap, Briefcase, Home, Heart, Users, CheckCircle2 } from "lucide-react"

const sectors = [
  { icon: Building2, name: "Empresas B2B" },
  { icon: GraduationCap, name: "Universidades" },
  { icon: Briefcase, name: "Servicios profesionales" },
  { icon: Home, name: "Real estate" },
  { icon: Heart, name: "Salud" },
  { icon: Users, name: "Equipos comerciales consultivos" }
]

const characteristics = [
  "Equipos comerciales de 10 a 200 vendedores",
  "Estructura vertical clara (director o gerente comercial)",
  "Perfiles activos en redes con alcance regional o nacional",
  "Ven la gestión comercial como oportunidad de crecimiento"
]

export function TargetCompaniesSection() {
  return (
    <section className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
            TRABAJAMOS CON EMPRESAS QUE{" "}
            <span className="text-gradient-mdk">QUIEREN ESCALAR VENTAS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nuestras soluciones están diseñadas para empresas con equipos comerciales activos que buscan profesionalizar su gestión.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Sectors */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <h3 className="font-display text-xl text-foreground uppercase mb-6">Sectores</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {sectors.map((sector, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <sector.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{sector.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Characteristics */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <h3 className="font-display text-xl text-foreground uppercase mb-6">Perfil ideal</h3>
            <div className="space-y-4">
              {characteristics.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-background border border-border"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Not for */}
            <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">No es para:</span> Startups sin producto validado, empresas sin equipo comercial, o negocios que buscan resultados mágicos sin proceso.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
