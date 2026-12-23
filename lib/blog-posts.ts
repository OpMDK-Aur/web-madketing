export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  date: string
  author: string
  /** Imagen de cabecera del artículo */
  image: string
  /** Texto introductorio destacado que aparece bajo el título */
  lead: string
  /** Subtítulo / gancho del artículo */
  subtitle: string
  /** Cuerpo del artículo en párrafos */
  body: string[]
  /** Bloque de cierre / llamado a la acción */
  cta: {
    title: string
    text: string
    buttonLabel: string
  }
}

export const blogPosts: BlogPost[] = [
  {
    slug: "por-que-crm-no-funciona",
    title: "Por qué tu CRM no funciona y cómo solucionarlo",
    excerpt:
      "Muchas empresas implementan un CRM esperando ordenar la gestión comercial, pero terminan usando la herramienta como una agenda incompleta. El problema aparece cuando el CRM no refleja cómo vende realmente el equipo.",
    category: "Tecnología",
    readTime: "9 min",
    date: "9 Jun 2026",
    author: "MDK",
    image: "",
    lead: "Muchas empresas implementan un CRM esperando ordenar la gestión comercial, pero terminan usando la herramienta como una agenda incompleta. El problema aparece cuando el CRM no refleja cómo vende realmente el equipo, no ayuda al vendedor en su trabajo diario y no le da al gerente información útil para tomar decisiones.",
    subtitle: "La herramienta existe, pero no logra ordenar la gestión.",
    body: [
      "En muchas empresas, el CRM llegó con una promesa clara: ordenar la gestión comercial, mejorar el seguimiento de oportunidades y darle al gerente más visibilidad sobre lo que hace el equipo de ventas.",
      "Durante las primeras semanas suele haber entusiasmo. Se cargan contactos, se crean etapas, se importan bases de datos, se hacen algunas capacitaciones y se empieza a pedirle al equipo que registre sus actividades.",
      "Pero con el paso del tiempo aparece una escena conocida: el CRM está, pero no se usa bien.",
      "Algunos vendedores lo cargan tarde. Otros lo completan a medias. Algunos registran solo las oportunidades más grandes. Otros lo usan como una libreta de contactos. El gerente sigue preguntando por WhatsApp cómo viene cada operación. Las reuniones comerciales siguen dependiendo de planillas, comentarios sueltos y memoria del equipo.",
      "Esto pasa más seguido de lo que parece. Y no siempre ocurre porque el equipo \"no quiere usar tecnología\". Muchas veces el problema está en cómo se implementó el CRM.",
      "Un CRM funciona cuando refleja la forma real en que la empresa vende. Para eso, antes de configurarlo hay que tener claro cómo entra una oportunidad, quién la recibe, cómo se califica, cuándo pasa de una etapa a otra, qué información debe quedar registrada, qué seguimiento corresponde hacer y qué indicadores necesita mirar la dirección comercial.",
      "Cuando esas definiciones no están claras, el CRM queda montado sobre una operación desordenada.",
      "La empresa tiene una herramienta moderna, pero la gestión diaria sigue funcionando con criterios informales. Cada vendedor interpreta las etapas a su manera. Las oportunidades quedan abiertas sin próximo paso. Los motivos de pérdida son genéricos. Las fechas de seguimiento no se respetan. Los datos no son confiables. El gerente mira el tablero y siente que la información no representa lo que realmente está pasando.",
      "En ese punto, el CRM pierde credibilidad.",
      "El vendedor lo siente como una carga administrativa. El gerente lo siente como una fuente incompleta de información. La dirección lo mira como una inversión que no termina de mostrar valor.",
      "Para que el CRM funcione, tiene que servirle a tres niveles de la gestión comercial.",
      "Primero, al vendedor. Tiene que ayudarlo a ordenar su día, recordar seguimientos, priorizar oportunidades, tener información del cliente y saber cuál es el próximo paso. Si el vendedor no percibe utilidad concreta, la carga de datos se vuelve una obligación incómoda.",
      "Segundo, al gerente comercial. Tiene que mostrarle qué está pasando en el proceso: oportunidades nuevas, etapas con mayor pérdida, tiempos de respuesta, actividad por vendedor, presupuestos enviados, oportunidades sin seguimiento y negocios próximos al cierre.",
      "Tercero, a la dirección. Tiene que aportar información para tomar decisiones sobre crecimiento, inversión comercial, generación de demanda, productividad del equipo, rentabilidad por cliente y previsión de ventas.",
      "Un CRM que solo guarda contactos queda corto. Un CRM que ayuda a gestionar oportunidades, medir avances y tomar decisiones se convierte en una pieza clave de la gestión comercial.",
      "La diferencia está en el diseño.",
      "Antes de cargar datos, hay que definir el proceso. Qué etapas tendrá el embudo. Qué significa cada etapa. Qué condición debe cumplirse para avanzar. Qué información mínima necesita cada oportunidad. Qué tareas deben automatizarse. Qué alertas necesita el gerente. Qué reportes se revisarán cada semana. Qué decisiones se van a tomar con esa información.",
      "También hay que revisar los roles. No siempre todos los vendedores deberían hacer todo. En algunas empresas conviene separar captación, calificación, seguimiento, cierre o gestión de cuentas clave. Esa decisión cambia la forma en que se configura el CRM.",
      "Lo mismo ocurre con los canales. Una consulta que entra por WhatsApp no siempre debería tratarse igual que un referido, una visita comercial, un formulario web o una oportunidad generada por prospección outbound. El CRM tiene que permitir ver el origen, la calidad y el avance de cada tipo de oportunidad.",
      "Implementar un CRM no termina cuando la herramienta queda configurada. Empieza cuando el equipo la incorpora a su rutina diaria.",
      "Para eso hace falta capacitación práctica, reglas simples, acompañamiento y revisión constante. También hace falta que el gerente use el CRM como base real de sus reuniones comerciales. Si en la reunión se habla por fuera de la herramienta, el equipo entiende rápido que cargar información no es tan importante.",
      "La adopción mejora cuando el CRM se vuelve útil para vender mejor.",
      "Recordatorios automáticos. Alertas de oportunidades quietas. Plantillas de mensajes. Registro simple de actividades. Tableros claros. Información del cliente disponible. Priorización de oportunidades. Seguimientos visibles. Reportes que evitan pedir información por separado.",
      "La tecnología empieza a aportar valor cuando reduce fricción, no cuando agrega burocracia.",
      "En MDK vemos el CRM como una parte de una gestión comercial más amplia. No alcanza con elegir una buena herramienta. Hay que conectarla con la estrategia comercial, el proceso de ventas, la generación de demanda, los indicadores, las automatizaciones, la inteligencia artificial y la forma concreta en que trabaja el equipo.",
      "Una empresa en crecimiento necesita que su CRM le permita responder preguntas simples y decisivas: cuántas oportunidades entraron esta semana, de qué canales vinieron, quién las está gestionando, cuáles necesitan seguimiento, cuáles están cerca del cierre, dónde se frenan las ventas, qué vendedor necesita apoyo, qué clientes tienen mayor potencial y qué acciones comerciales están generando mejores resultados.",
      "Cuando el CRM permite responder esas preguntas, el gerente deja de perseguir información y empieza a dirigir con más claridad.",
      "La solución no siempre es cambiar de herramienta. Muchas veces hace falta rediseñar el proceso, limpiar etapas, simplificar campos, definir reglas de uso, automatizar tareas, mejorar reportes y acompañar al equipo hasta que el CRM se convierta en parte natural de la gestión.",
      "Un CRM bien implementado no reemplaza al criterio comercial. Lo ordena, lo potencia y lo vuelve visible.",
    ],
    cta: {
      title: "¿Tu CRM está ayudando a vender mejor o solo guardando datos?",
      text: "En MDK ayudamos a empresas en crecimiento a revisar, rediseñar e implementar tecnología comercial para que el CRM deje de ser una base de datos incompleta y se convierta en una herramienta real de gestión. Agendemos una entrevista y revisemos juntos.",
      buttonLabel: "Agendar entrevista",
    },
  },
  {
    slug: "proceso-comercial-heredado",
    title: "Tu empresa creció, pero tu proceso comercial no",
    excerpt:
      "Muchas empresas tienen más clientes, vendedores, canales y oportunidades que antes, pero siguen vendiendo con la lógica de cuando eran chicas. Ahí aparece la restricción comercial.",
    category: "Ventas",
    readTime: "9 min",
    date: "29 May 2026",
    author: "MDK",
    image: "/images/blog/proceso-comercial-heredado.png",
    lead: "Muchas empresas tienen más clientes, más vendedores, más canales y más oportunidades que antes. Pero siguen vendiendo con la misma lógica de cuando eran más chicas. Ahí aparece la restricción comercial: el negocio quiere escalar, pero el sistema de ventas no está preparado.",
    subtitle: "Muchas empresas no tienen un problema de mercado. Tienen un problema de sistema.",
    body: [
      "Crecieron. Sumaron vendedores. Abrieron nuevos canales. Empezaron a recibir consultas por WhatsApp, redes sociales, formularios, llamadas, referidos, campañas digitales y visitas comerciales. Tienen más movimiento, más datos, más conversaciones y más oportunidades que antes.",
      "Pero siguen gestionando ventas como cuando la empresa era más chica.",
      "Ahí aparece una de las restricciones más silenciosas del crecimiento: el proceso comercial heredado.",
      "Un proceso comercial heredado es una forma de vender que funcionó en una etapa anterior de la empresa, pero que hoy ya no alcanza. En su momento servía porque el volumen era manejable, el gerente podía estar encima de todo, los vendedores conocían de memoria a los clientes y las oportunidades se podían seguir “a ojo”.",
      "Pero cuando la empresa crece, esa lógica se empieza a romper.",
      "Los vendedores hacen todo: prospectan, atienden, cotizan, responden WhatsApp, cargan información, hacen seguimiento, resuelven urgencias y tratan de cerrar. Cada uno vende a su manera. Algunos registran información, otros no. Algunos hacen seguimiento, otros lo dejan librado a la memoria. Algunos priorizan bien, otros atienden primero lo que tienen más cerca.",
      "El problema no siempre se ve de inmediato. Porque la empresa puede seguir vendiendo. Puede incluso crecer. Pero el gerente comercial empieza a sentir que algo se le escapa.",
      "Los resultados son volátiles. Algunos meses se vende bien, pero nadie sabe explicar exactamente por qué. Otros meses se cae la venta y tampoco queda claro dónde estuvo el problema. Se pierden oportunidades en distintas etapas del embudo, pero no hay información suficiente para saber si el problema está en la captación, en la calificación, en el seguimiento, en la propuesta, en la negociación o en el cierre.",
      "Entonces aparece una frase muy común: “El equipo podría vender más”.",
      "Y probablemente sea cierto. Pero la pregunta importante no es solo si el equipo podría vender más. La pregunta es: con el sistema actual, ¿puede vender más de forma sostenida?",
      "Porque una empresa que quiere escalar no puede depender únicamente del esfuerzo individual de sus vendedores. Necesita un proceso que ordene, mida y potencie ese esfuerzo.",
      "El gerente comercial no puede dirigir solo mirando el resultado final. Necesita ver el proceso. Necesita saber cuántas oportunidades entran, de dónde vienen, qué calidad tienen, quién las atiende, cuánto tardan en responder, cuántas avanzan, dónde se frenan, por qué se pierden y qué acciones concretas hay que tomar para mejorar.",
      "Sin esa visibilidad, la gestión comercial se vuelve una mezcla de intuición, presión y reuniones de seguimiento.",
      "Se mira la facturación. Se pide más actividad. Se reclama más seguimiento. Se insiste con cargar el CRM. Se empuja al equipo. Pero el fondo del problema sigue intacto: la empresa no tiene un sistema comercial preparado para su nueva escala.",
      "Y acá aparece otro error frecuente: creer que la tecnología, por sí sola, va a resolverlo.",
      "Implementar un CRM, una automatización o una herramienta de inteligencia artificial sobre un proceso desordenado no convierte automáticamente a la empresa en una organización comercial moderna. Muchas veces solo digitaliza el desorden.",
      "La tecnología sirve cuando está integrada a un diseño comercial claro. Primero hay que definir cómo debe funcionar el proceso. Después, qué datos se necesitan. Luego, qué tareas se pueden automatizar. Qué indicadores debe mirar la dirección. Qué roles necesita el equipo. Qué criterios definen si una oportunidad avanza o no. Qué clientes requieren atención diferenciada. Qué canales generan mejores oportunidades. Qué mensajes funcionan. Qué acciones comerciales impactan en la conversión.",
      "Ese es el cambio de fondo: pasar de una gestión comercial basada en costumbre a una gestión comercial basada en sistema.",
      "En MDK trabajamos sobre esa transición.",
      "No se trata de sumar herramientas sueltas. Se trata de ordenar la gestión comercial de punta a punta: generación de demanda, captación inbound y outbound, proceso de ventas, CRM, automatizaciones, inteligencia artificial, indicadores, tableros, adopción del equipo y acompañamiento en la ejecución.",
      "Ese abordaje tiene una lógica simple: si la empresa quiere escalar, el gerente comercial necesita recuperar las riendas de la gestión.",
      "Eso significa dejar de depender de percepciones aisladas y empezar a tomar decisiones con información real. Significa saber dónde se pierden oportunidades. Significa mejorar la productividad del equipo sin necesariamente sumar más estructura. Significa responder más rápido, priorizar mejor, dar mejor seguimiento y convertir más con el mismo esfuerzo comercial.",
      "Una empresa que creció con procesos heredados no necesita solamente vender más. Necesita construir una forma de vender que pueda sostener su próxima etapa de crecimiento.",
      "Porque lo que te trajo hasta acá probablemente no sea suficiente para llevarte al siguiente nivel.",
      "La pregunta es directa: ¿tu empresa está preparada para escalar ventas o todavía está vendiendo con un proceso heredado?",
    ],
    cta: {
      title: "¿Tu proceso comercial está listo para escalar?",
      text: "En MDK ayudamos a empresas en crecimiento a transformar su gestión comercial en un sistema escalable, medible y apoyado en tecnología. Agendemos una entrevista y detectemos juntos cuál es la restricción comercial que hoy está limitando tu crecimiento.",
      buttonLabel: "Agendar entrevista",
    },
  },
  {
    slug: "metricas-ventas-importantes",
    title: "Métricas de ventas: las 7 que de verdad ayudan a gestionar",
    excerpt:
      "Un gerente comercial puede tener muchos datos y, aun así, poca claridad para decidir. La clave está en elegir indicadores que muestren qué pasa en el proceso comercial, dónde se pierden oportunidades y qué acciones necesita tomar el equipo para mejorar resultados.",
    category: "Gestión",
    readTime: "8 min",
    date: "9 Jun 2026",
    author: "MDK",
    image: "",
    lead: "Un gerente comercial puede tener muchos datos y, aun así, poca claridad para decidir. La clave está en elegir indicadores que muestren qué pasa en el proceso comercial, dónde se pierden oportunidades y qué acciones necesita tomar el equipo para mejorar resultados.",
    subtitle: "",
    body: [
      "En muchas empresas, la gestión comercial se revisa mirando cuánto se vendió, cuánto falta para llegar al objetivo y qué vendedor está más cerca o más lejos de cumplir. Esa información sirve, pero llega tarde. Cuando el mes ya cerró, las oportunidades ya se ganaron, se perdieron o quedaron dormidas. El gerente puede analizar el resultado, pero tiene poco margen para corregir lo que ocurrió durante el camino.",
      "La gestión de ventas necesita mirar lo que pasa antes de la facturación: el movimiento del equipo, la calidad de las oportunidades, la velocidad de respuesta, el seguimiento, la conversión entre etapas y los puntos donde el embudo empieza a trabarse. Una buena métrica no está para llenar reportes. Está para ayudar a decidir. Tiene que mostrar una situación concreta, permitir una lectura rápida y orientar una acción.",
      "En empresas en crecimiento, esto se vuelve especialmente importante. Hay más vendedores, más canales, más consultas digitales, más campañas, más reuniones y más oportunidades abiertas. Cuando todo eso no se mide con cierto orden, la dirección comercial queda dependiendo de percepciones, comentarios del equipo y reportes armados a mano. Por eso conviene empezar con pocas métricas, pero bien elegidas.",
      "La primera métrica es la cantidad de oportunidades nuevas por canal. Permite saber cuántas oportunidades entran y desde dónde: WhatsApp, formularios web, campañas digitales, llamadas, referidos, redes sociales, visitas comerciales, prospección outbound o clientes actuales. No todos los canales tienen el mismo valor. Algunos generan volumen, pero baja calidad. Otros generan menos oportunidades, pero con mejor tasa de avance. Mirar esta información ayuda a decidir dónde invertir más, qué canal ajustar y qué tipo de oportunidad priorizar.",
      "La segunda métrica es el tiempo de primera respuesta. Un cliente que consulta por WhatsApp, por la web o por redes sociales suele estar comparando alternativas. Si la empresa tarda demasiado en responder, la oportunidad empieza a enfriarse. Medir cuánto tarda el equipo en contactar a una oportunidad permite detectar saturación, falta de responsables, problemas de asignación o baja prioridad sobre determinados leads.",
      "La tercera métrica es la tasa de contacto efectivo. Responder no siempre significa contactar. Muchas oportunidades reciben un mensaje, pero nunca se logra una conversación real. Esta métrica mide qué porcentaje de oportunidades logró una interacción comercial concreta: una llamada atendida, una conversación por WhatsApp, una reunión agendada o una respuesta calificada. Ayuda a distinguir entre actividad y avance real.",
      "La cuarta métrica es la conversión por etapa del embudo. Cuántas oportunidades pasan de consulta a calificada, de calificada a entrevista, de entrevista a propuesta, de propuesta a negociación y de negociación a cierre. Esta lectura permite detectar dónde se pierden más oportunidades. Si muchas consultas nunca se califican, el problema puede estar en la atención inicial. Si muchas propuestas no avanzan, puede haber dificultades en el diagnóstico, la argumentación, el precio o el seguimiento.",
      "La quinta métrica es la cantidad de oportunidades sin próximo paso. Es una de las más simples y útiles. Una oportunidad sin próxima acción queda librada a la memoria del vendedor o a la voluntad del cliente. Medir esto mejora el seguimiento de manera inmediata y cambia la calidad de las reuniones comerciales: en lugar de preguntar \"cómo viene este cliente\", el gerente puede revisar qué oportunidades están quietas y qué acción concreta corresponde hacer.",
      "La sexta métrica son los motivos de pérdida. Muchas empresas registran ventas perdidas con motivos demasiado generales: precio, competencia, sin respuesta o no compró. Esa información aporta poco. Los motivos de pérdida tienen que ayudar a entender qué se puede mejorar. Precio puede significar falta de percepción de valor, mala calificación, cliente fuera de target, propuesta débil o comparación incorrecta. Cuando se mide mejor, cada venta perdida deja información útil.",
      "La séptima métrica es la actividad comercial con impacto. Medir llamados, mensajes, visitas o reuniones sirve, pero hay que conectarlo con avance comercial. Contactos que generaron respuesta, reuniones que avanzaron a propuesta, seguimientos que reactivaron oportunidades o visitas que terminaron en pedido. Así el gerente puede distinguir entre movimiento y productividad comercial.",
      "Estas métricas tienen valor cuando se convierten en una rutina de gestión. Una reunión semanal puede revisar qué canales generaron mejores oportunidades, qué leads están sin contacto efectivo, en qué etapa se trabó el embudo, qué oportunidades no tienen próximo paso, qué motivos de pérdida se repiten y qué actividad generó avance real. Con esa información, la conversación cambia: se definen acciones, se reasignan oportunidades, se ajustan mensajes, se refuerza seguimiento, se automatizan recordatorios o se capacita al equipo donde hace falta.",
      "Un tablero comercial útil tiene que ser simple, visible y accionable. Simple, porque si tiene demasiados indicadores nadie lo usa. Visible, porque la información debe estar disponible sin depender de reportes manuales. Accionable, porque cada métrica debería orientar una decisión. En una empresa en crecimiento, el tablero no debería limitarse a mostrar cuánto se vendió. También debería mostrar qué está pasando en el proceso que genera esas ventas.",
      "En MDK trabajamos sobre esa conexión entre proceso comercial, tecnología e indicadores. Ayudamos a empresas en crecimiento a ordenar su gestión de ventas para que la dirección comercial pueda ver oportunidades, detectar cuellos de botella, medir seguimiento, comparar canales y tomar decisiones con información confiable.",
      "Medir no debería ser una carga administrativa para el equipo. Debería ser una forma de trabajar con más claridad. Cuando las métricas están bien elegidas, el gerente deja de preguntar todo desde cero y empieza a enfocarse en lo importante: qué está pasando, dónde hay que intervenir y qué acción puede mejorar los resultados.",
    ],
    cta: {
      title: "Si tu empresa mide ventas, pero todavía le cuesta entender dónde se pierden oportunidades...",
      text: "En MDK ayudamos a diseñar tableros comerciales, procesos de seguimiento y métricas accionables para que la dirección comercial pueda recuperar visibilidad y tomar mejores decisiones. Agendemos una entrevista y revisemos qué indicadores necesita tu gestión comercial para vender con más control.",
      buttonLabel: "Agendar entrevista",
    },
  },
  {
    slug: "como-calificar-leads-comerciales",
    title: "Cómo calificar leads comerciales para que tu equipo deje de perseguir oportunidades equivocadas",
    excerpt:
      "Muchas empresas generan consultas, pero no todas las consultas tienen el mismo valor comercial. Calificar leads permite ordenar la atención, priorizar mejor el tiempo del equipo y evitar que los vendedores trabajen oportunidades sin necesidad clara, urgencia o capacidad real de compra.",
    category: "Ventas",
    readTime: "10 min",
    date: "9 Jun 2026",
    author: "MDK",
    image: "",
    lead: "Muchas empresas generan consultas, pero no todas las consultas tienen el mismo valor comercial. Calificar leads permite ordenar la atención, priorizar mejor el tiempo del equipo y evitar que los vendedores trabajen oportunidades sin necesidad clara, urgencia o capacidad real de compra.",
    subtitle: "",
    body: [
      "Cuando una empresa empieza a generar más oportunidades comerciales, aparece una tensión concreta: entran más consultas, pero el equipo no siempre tiene más tiempo, más vendedores o mejores criterios para decidir cuáles atender primero.",
      "Al principio, el aumento de leads se vive como una buena noticia. Hay más mensajes, más formularios, más llamadas, más reuniones y más movimiento comercial. Pero después aparece la frustración: mucho trabajo, muchas conversaciones abiertas y pocas ventas concretas. Parte del esfuerzo se va en oportunidades que nunca estuvieron cerca de comprar.",
      "Ahí la calificación de leads se vuelve clave. Calificar un lead significa reunir la información mínima necesaria para decidir qué hacer con esa oportunidad. No se trata de descartar consultas rápido, sino de entender si ese prospecto encaja con el tipo de cliente que la empresa quiere atender, si tiene una necesidad real, si cuenta con capacidad de compra, si hay urgencia y si corresponde asignarle atención comercial inmediata.",
      "Cuando esa calificación no está definida, cada vendedor prioriza según su propio criterio. Algunos atienden primero al que responde rápido, otros al cliente conocido, otros al que pide precio, otros al que parece más grande. Esa forma de trabajar puede funcionar con poco volumen, pero se vuelve difícil de gestionar cuando crecen los canales y las oportunidades.",
      "Un buen criterio de calificación debería mirar cinco aspectos básicos: encaje con el cliente ideal, necesidad, urgencia, capacidad de compra y acceso a la decisión. En B2B, por ejemplo, no alcanza con que una empresa consulte. Hay que entender si tiene el tamaño, la estructura, el problema y el momento adecuado para avanzar. También hay que saber si quien consulta participa en la decisión o solo está relevando información.",
      "Con esos criterios, las oportunidades pueden ordenarse en grupos simples: leads de alta prioridad, leads para seguimiento, leads para nutrición y leads fuera de foco. Los primeros requieren respuesta rápida, responsable asignado y próximo paso claro. Los segundos necesitan más información antes de avanzar. Los terceros pueden trabajarse con contenidos, mensajes automatizados o contactos más espaciados. Los últimos deberían registrarse para entender qué tipo de consultas está atrayendo la empresa.",
      "Este orden mejora mucho la relación entre marketing y ventas. Marketing deja de medir solo cantidad de leads y empieza a mirar calidad. Ventas deja de recibir oportunidades incompletas o poco claras. La dirección comercial puede ver qué canales generan mejores prospectos, qué campañas traen oportunidades reales y dónde conviene ajustar el mensaje o el proceso de atención.",
      "La tecnología puede acelerar este trabajo. Un CRM bien configurado permite registrar criterios de calificación, asignar oportunidades, definir próximos pasos y medir conversión por tipo de lead. La inteligencia artificial puede ayudar a clasificar consultas, detectar intención de compra, resumir conversaciones y priorizar oportunidades. Pero antes de automatizar, la empresa necesita definir qué considera un buen lead y qué señales indican prioridad comercial.",
      "En MDK trabajamos la calificación como parte de una gestión comercial más amplia. El objetivo es que la empresa pueda ordenar la entrada de oportunidades, responder mejor, priorizar con criterio y evitar que los vendedores pierdan tiempo en conversaciones con bajo potencial.",
      "Calificar mejor permite atender con más inteligencia comercial. La empresa puede responder rápido sin tratar todas las consultas igual, automatizar sin perder personalización, derivar mejor las oportunidades y concentrar la gestión humana donde realmente puede generar valor.",
      "El impacto se ve en métricas concretas: mejor tasa de contacto, mayor conversión por etapa, menos oportunidades sin seguimiento, mejor uso del tiempo comercial y mayor claridad sobre qué canales generan leads de calidad.",
      "El crecimiento comercial no depende solamente de generar más consultas. Depende de trabajar mejor las oportunidades correctas.",
    ],
    cta: {
      title: "Si tu empresa recibe leads pero el equipo no tiene criterios claros para priorizarlos...",
      text: "En MDK ayudamos a ordenar la captación, calificación, asignación y seguimiento de oportunidades comerciales para que el equipo de ventas trabaje con más foco y mejores datos. Agendemos una entrevista y revisemos cómo está calificando leads tu empresa hoy.",
      buttonLabel: "Agendar entrevista",
    },
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
