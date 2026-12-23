import type { ValidacionLandingContent } from "@/components/validacion/types"

export const prospeccionB2b: ValidacionLandingContent = {
  servicio: "prospeccion-b2b",
  badge: "Para empresas B2B",
  title: "Prospección B2B | Validación | MDK",
  description:
    "Reuniones con decisores B2B de tu ICP. Tu equipo comercial vende. El costo por venta baja.",
  h1: "Tu equipo comercial se sienta con decisores B2B que pueden comprar.",
  h2: "Salimos a buscar a las cuentas que elegís, para que ventas deje de filtrar leads y baje el costo de cada venta.",
  cta: "Agendá tu diagnóstico",
  chips: ["Sin compromiso", "30 min", "Con tus números"],
  dialogEyebrow: "Diagnóstico comercial",
  compareTitle: "¿Te pasa esto hoy?",
  today: [
    "Ventas pierde el lunes filtrando leads que no compran.",
    "Las reuniones llegan sin contexto del decisor.",
    "El costo por venta sube y el reporte habla de leads.",
  ],
  withMdk: [
    "Tu equipo recibe reuniones con decisores de tu ICP.",
    "Cada reunión llega con brief y contexto.",
    "Pagás US$ 50 solo si el decisor asiste.",
  ],
  stepsTitle: "Así llega una reunión a tu calendario",
  steps: [
    {
      number: "01",
      title: "Elegimos a quién buscar",
      detail: "Acordamos tu ICP y qué cuenta como reunión calificada.",
    },
    {
      number: "02",
      title: "Abrimos la conversación",
      detail: "Prospectamos por LinkedIn y mail, con la marca personal de tu vocero.",
    },
    {
      number: "03",
      title: "Ventas se sienta a vender",
      detail: "Confirmamos la asistencia y tu equipo recibe el brief.",
    },
  ],
  offer: {
    eyebrow: "Riesgo compartido",
    primary: "US$ 599/mes",
    primaryNote: "Operación outbound + marca personal",
    secondary: "US$ 50",
    secondaryNote: "Solo por cada reunión B2B a la que el decisor asiste",
    notes: ["La pauta se abona directo a las plataformas."],
  },
  proofLine: "Google Partner Premier · Empresas B2B que ya trabajan con MDK",
  showClientLogos: true,
  faqs: [
    {
      q: "¿Qué se cobra?",
      a: "US$ 599/mes + US$ 50 solo si el decisor asiste. La pauta se abona directo a las plataformas.",
    },
    {
      q: "¿Y si el prospecto no asiste?",
      a: "Esa reunión queda fuera del variable de US$ 50.",
    },
    {
      q: "¿Cómo se define el ICP?",
      a: "Lo acordamos por escrito antes de empezar. Las reuniones fuera de criterio quedan sin cargo.",
    },
    {
      q: "¿Quién aprueba la marca personal?",
      a: "El vocero de tu empresa aprueba cada mensaje.",
    },
  ],
  closeTitle: "El lunes puede arrancar con reuniones, no con leads para filtrar.",
}

export const adsIa: ValidacionLandingContent = {
  servicio: "ads-ia",
  badge: "Para equipos con pauta activa",
  title: "Ads + IA | Validación | MDK",
  description:
    "Tu equipo comercial trabaja leads calificados. Dirección ve el costo de cada venta.",
  h1: "Ventas trabaja leads calificados. Dirección ve el costo de cada venta.",
  h2: "Aurelia clasifica cada contacto con tus criterios y deriva solo los que tu equipo puede trabajar.",
  cta: "Agendá tu diagnóstico",
  chips: ["Sin compromiso", "30 min", "Con tus números"],
  dialogEyebrow: "Diagnóstico comercial",
  compareTitle: "¿Te pasa esto hoy?",
  today: [
    "Marketing muestra leads y ventas los descarta.",
    "Cada equipo mira un número distinto.",
    "Nadie puede decir cuánto cuesta una venta.",
  ],
  withMdk: [
    "Ventas recibe solo leads calificados.",
    "Ves por qué cada lead calificó.",
    "El reporte cierra en costo por venta.",
  ],
  stepsTitle: "Así llega un lead calificado a ventas",
  steps: [
    {
      number: "01",
      title: "Acordamos qué es calificado",
      detail: "Configuramos tus criterios dentro de Aurelia.",
    },
    {
      number: "02",
      title: "La pauta genera demanda",
      detail: "Aurelia clasifica cada contacto con esos criterios.",
    },
    {
      number: "03",
      title: "Ventas trabaja lo que cierra",
      detail: "Aurelia deriva solo los calificados, con registro.",
    },
  ],
  offer: {
    eyebrow: "Riesgo compartido",
    primary: "US$ 599/mes",
    primaryNote: "Equipo de pauta + IA",
    secondary: "US$ 1",
    secondaryNote: "Solo por cada lead calificado que Aurelia deriva a tu equipo",
    notes: [
      "La suscripción de Aurelia es aparte.",
      "La pauta se abona directo a las plataformas.",
    ],
  },
  proofLine: "Google Partner Premier · Equipos comerciales que ya trabajan con MDK",
  showClientLogos: true,
  faqs: [
    {
      q: "¿Qué se cobra?",
      a: "US$ 599/mes + US$ 1 por lead calificado derivado. La pauta se abona directo a las plataformas.",
    },
    {
      q: "¿Aurelia está incluida?",
      a: "La suscripción de Aurelia se contrata aparte. Clasifica, deriva y deja el registro.",
    },
    {
      q: "¿Qué es un lead calificado?",
      a: "El que Aurelia marca como calificado con los criterios que armamos con vos.",
    },
    {
      q: "¿Cómo miden el costo por venta?",
      a: "El reporte mensual muestra leads derivados, ventas y costo por venta.",
    },
  ],
  closeTitle: "Tu equipo comercial merece contactos que pueda trabajar esta semana.",
}

export const ecommerceResultados: ValidacionLandingContent = {
  servicio: "ecommerce-resultados",
  badge: "Para ecommerce",
  title: "Ecommerce pago por resultados | Validación | MDK",
  description:
    "Campañas y tracking real de tu tienda. El variable corre solo sobre ventas atribuibles a MDK.",
  h1: "Tu ecommerce ve qué ventas genera la pauta y cuánto cuesta cada una.",
  h2: "Cruzamos campañas con las ventas de tu tienda. El 5% corre solo sobre lo atribuible a MDK.",
  cta: "Agendá tu diagnóstico",
  chips: ["Sin compromiso", "30 min", "Con tus números"],
  dialogEyebrow: "Diagnóstico comercial",
  compareTitle: "¿Te pasa esto hoy?",
  today: [
    "Pagás gestión aunque el mes venga flojo.",
    "El reporte termina en ROAS de plataforma.",
    "El resultado queda entero de tu lado.",
  ],
  withMdk: [
    "El 5% corre solo sobre ventas atribuibles a MDK.",
    "Ves ventas de tu tienda y costo por venta.",
    "El cobro sigue las ventas atribuibles a MDK.",
  ],
  stepsTitle: "Así ves el costo real de cada venta",
  steps: [
    {
      number: "01",
      title: "Miramos tu tienda de verdad",
      detail: "Revisamos campañas, tracking y ventas facturadas.",
    },
    {
      number: "02",
      title: "Acordamos qué venta cuenta",
      detail: "Dejamos por escrito qué es atribuible a MDK.",
    },
    {
      number: "03",
      title: "Gestionamos para vender",
      detail: "Cada mes ves ventas atribuibles, inversión y costo por venta.",
    },
  ],
  offer: {
    eyebrow: "Riesgo compartido",
    primary: "US$ 599/mes",
    primaryNote: "Campañas + tracking real",
    secondary: "5%",
    secondaryNote: "Solo sobre ventas atribuibles a MDK",
    notes: ["La pauta se abona directo a las plataformas."],
  },
  proofLine: "Google Partner Premier · Marcas que ya trabajan con MDK",
  showClientLogos: true,
  faqs: [
    {
      q: "¿Sobre qué ventas es el 5%?",
      a: "Solo sobre ventas atribuibles a MDK. El reporte muestra la base del cálculo.",
    },
    {
      q: "¿Y las ventas orgánicas?",
      a: "Quedan fuera del 5% cuando no son atribuibles a MDK.",
    },
    {
      q: "¿Qué pasa con mi tracking?",
      a: "Lo revisamos en el diagnóstico, antes de mover campañas.",
    },
    {
      q: "¿Qué se cobra?",
      a: "US$ 599/mes + 5% sobre ventas atribuibles a MDK. La pauta va directo a las plataformas.",
    },
  ],
  closeTitle: "Este mes podés decidir con ventas de tu tienda, no con ROAS.",
}

export const rutaCrecimientoComercial: ValidacionLandingContent = {
  servicio: "ruta-crecimiento-comercial",
  badge: "Para direcciones comerciales B2B",
  title: "Ruta de Crecimiento Comercial | Validación | MDK",
  description:
    "4 semanas para que tu dirección decida qué tecnología sumar a ventas y en qué orden.",
  h1: "Tu dirección decide qué tecnología sumar a ventas, y en qué orden.",
  h2: "En 4 semanas leemos tus números y te dejamos una hoja de ruta a 12 meses.",
  cta: "Agendá tu diagnóstico comercial",
  chips: ["4 semanas", "4 reuniones", "Hoja de ruta a 12 meses"],
  dialogEyebrow: "Diagnóstico comercial",
  compareTitle: "¿Te pasa esto hoy?",
  today: [
    "Tus clientes activos compran una sola línea.",
    "Cuesta saber a quién se visita y con qué oferta.",
    "La tecnología se elige antes de ordenar el proceso.",
  ],
  withMdk: [
    "Ves la brecha de mix con tus propios datos.",
    "Dirección y gerencia miran el mismo plan.",
    "Sabés qué sumar primero y qué puede esperar.",
  ],
  stepsTitle: "Así se arma tu hoja de ruta",
  steps: [
    {
      number: "01",
      title: "Leemos tus 24 meses",
      detail: "Partimos de tu base de ventas real.",
    },
    {
      number: "02",
      title: "Ordenamos el proceso",
      detail: "Estrategia, estructura y proceso operativo, con tu dirección.",
    },
    {
      number: "03",
      title: "Te llevás el plan",
      detail: "Hoja de ruta a 12 meses: qué tecnología sumar y en qué orden.",
    },
  ],
  offer: {
    eyebrow: "El entregable",
    primary: "4 semanas",
    primaryNote: "4 reuniones con tu dirección",
    secondary: "12 meses",
    secondaryNote: "Hoja de ruta para decidir qué tecnología sumar y en qué orden",
    notes: ["La inversión se presenta en la reunión."],
  },
  proofLine: "Metodología conducida por la gerencia comercial de MDK · Google Partner Premier",
  showClientLogos: false,
  faqs: [
    {
      q: "¿Qué recibo al final?",
      a: "Una hoja de ruta a 12 meses y planes de trabajo para ejecutar.",
    },
    {
      q: "¿Cuánto dura?",
      a: "4 semanas, con 4 reuniones junto a tu dirección.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "La inversión se presenta en la reunión, con el alcance para tu empresa.",
    },
    {
      q: "¿Tengo que implementar con MDK?",
      a: "El plan se ejecuta con tu equipo o con acompañamiento de MDK.",
    },
  ],
  closeTitle: "Tu dirección puede decidir con un plan, no con una corazonada.",
}
