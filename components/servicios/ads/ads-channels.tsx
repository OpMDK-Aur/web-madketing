import { Search, Users, Briefcase, Globe, Video, Mail } from "lucide-react"

const channels = [
  {
    icon: Search,
    name: "Google Ads",
    description: "Search, Display, Performance Max y YouTube Ads. Capturamos demanda existente con intención de compra.",
    features: ["Search Ads", "Performance Max", "Display Network", "YouTube Ads"],
    highlight: "Google Premier Partner"
  },
  {
    icon: Users,
    name: "Meta Ads",
    description: "Facebook e Instagram Ads con segmentación avanzada y creativos que convierten.",
    features: ["Feed & Stories", "Reels Ads", "Lead Forms", "Catálogo dinámico"],
    highlight: null
  },
  {
    icon: Briefcase,
    name: "LinkedIn Ads",
    description: "La plataforma B2B por excelencia. Llegamos a decision-makers por cargo, empresa e industria.",
    features: ["Sponsored Content", "InMail Ads", "Lead Gen Forms", "Account Targeting"],
    highlight: "Ideal para B2B"
  },
  {
    icon: Globe,
    name: "Programática",
    description: "Display programático para alcance masivo con segmentación por comportamiento e intención.",
    features: ["Display RTB", "Native Ads", "Connected TV", "Audio Ads"],
    highlight: null
  },
  {
    icon: Video,
    name: "TikTok Ads",
    description: "Para marcas que quieren llegar a audiencias más jóvenes con contenido nativo.",
    features: ["In-Feed Ads", "Spark Ads", "Lead Generation", "Branded Effects"],
    highlight: null
  },
  {
    icon: Mail,
    name: "Email Marketing",
    description: "Campañas de nurturing y remarketing por email para convertir leads que no están listos.",
    features: ["Drip Campaigns", "Newsletter", "Remarketing", "Automatizaciones"],
    highlight: null
  }
]

export function AdsChannels() {
  return (
    <section id="canales" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Canales
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            PRESENCIA DONDE ESTÁN{" "}
            <span className="text-gradient-mdk">TUS CLIENTES</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No apostamos todo a un canal. Diseñamos el mix óptimo según tu industria, ticket promedio y ciclo de venta
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map((channel, index) => {
            const Icon = channel.icon
            return (
              <div 
                key={index}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  {channel.highlight && (
                    <span className="text-[10px] font-medium text-primary bg-primary/10 px-2 py-1 rounded-full uppercase tracking-wider">
                      {channel.highlight}
                    </span>
                  )}
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">{channel.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{channel.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {channel.features.map((feature, i) => (
                    <span 
                      key={i}
                      className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
