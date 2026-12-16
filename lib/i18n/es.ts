type ProductCopy = {
  title: string;
  short?: string;
  tag?: string;
  oneLiner?: string;
  valueProp: string;
  forWhom?: string[];
  integrations?: string[];
  does: string[];
  cta?: string;
};

export const es = {
  lang: "es" as string,
  meta: {
    home: {
      title: "Avenza | Diseño de páginas web y agentes de IA para WhatsApp",
      description:
        "Diseñamos la página web de tu negocio con un agente de IA integrado que atiende, califica y agenda a tus clientes por WhatsApp y correo. Para clínicas, inmobiliarias, tiendas y autos.",
    },
    soluciones: {
      title: "Soluciones - Avenza",
      description:
        "Seis líneas: páginas web con el agente de chat integrado, agentes de atención omnicanal por WhatsApp y correo, generación de leads, gestión de inventario, bases de datos y CRM, y planes a medida por empresa.",
    },
    comoFunciona: {
      title: "Cómo funciona - Avenza",
      description:
        "Así trabajamos: una llamada de 30 minutos, tu página web con chat incluido y tu agente de IA en WhatsApp y correo. Desde $149, con garantía de 30 días.",
    },
    resultados: {
      title: "Resultados - Avenza",
      description:
        "Panel del primer mes y escenarios de ejemplo para clínicas, inmobiliarias y autos. Cifras ilustrativas.",
    },
    contacto: {
      title: "Contacto - Avenza",
      description: "Agenda una llamada de 30 min con Avenza: revisamos cómo atiendes hoy a tus clientes por WhatsApp y correo.",
    },
  },
  channels: ["WhatsApp", "Correo"] as string[],
  common: {
    cta: "Agendar llamada de 30 min",
    illustrativeAnim: "Animación de ejemplo ilustrativo.",
    illustrativeChat: "Conversación de ejemplo ilustrativo.",
    handoff: "Conversación pasada a una persona",
    handoffNote: "Cuando el agente no tiene la respuesta, pasa la conversación a una persona de tu equipo. Tú decides a quién y cuándo.",
    chatTime: "11:02 pm",
  },
  nav: {
    homeAria: "Avenza - Inicio",
    mainAria: "Principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    links: [
      { href: "/soluciones", label: "Soluciones" },
      { href: "/como-funciona", label: "Cómo funciona" },
      { href: "/resultados", label: "Resultados" },
      { href: "/blog", label: "Blog" },
      { href: "/contacto", label: "Contacto" },
    ],
    langGroup: "Idioma",
    langEs: "Español",
    langEn: "English",
  },
  footer: {
    aboutText:
      "Agentes y automatización para compañías: atención por WhatsApp y correo desde un solo lugar, leads, inventario y CRM.",
    forWhomTitle: "Para quién",
    forWhom: ["Clínicas", "Inmobiliarias", "Tiendas y comercios", "Autos"],
    talkTitle: "Hablemos",
    hq: "Sede: Nueva York",
    rights: "Todos los derechos reservados.",
    legal: "Avenza es una marca de Digital Drive Solutions LLC.",
  },
  hero: {
    badge: "Tu agente de Meta, listo en 48 horas · desde $149",
    title: "Tu página web y tus agentes de IA para WhatsApp y correo, en un solo lugar",
    sub: "Diseñamos la página web de tu compañía con el chat incluido, y sumamos un agente de IA que responde por WhatsApp y correo, de día y de noche. Desde $149, con garantía de 30 días.",
    cta: "Agenda tu llamada de 30 minutos",
    channelsLabel: "Canales",
    oneHistory: "Un solo historial por cliente",
    seeHow: "Ver cómo funciona",
    waCta: "Escríbenos por WhatsApp",
    waHref: "https://wa.me/19545362491?text=" + encodeURIComponent("Hola, vi avenza.io y quiero saber más sobre el agente de Meta"),
    callCta: "Agendar llamada de 30 min",
    videoLabel:
      "Demostración animada: un agente de Avenza atiende a un cliente por WhatsApp a las 11 pm, agenda una visita, envía la confirmación por correo y pasa la conversación a una persona",
  },
  marquee: {
    aria: "Sectores en los que trabajamos",
    items: ["Clínicas", "Inmobiliarias", "Tiendas y comercios", "Autos", "Servicios", "Bienes raíces", "Consultorios", "Concesionarios"],
  },
  teamBand: {
    title: "Habla con tus agentes como con tu equipo",
    text: "Cada agente tiene un trabajo, un nombre y un tono. Responde a tus clientes por WhatsApp y correo, te cuenta qué hizo y te llama cuando necesita a una persona.",
    imgAlt: "Ilustración de un teléfono con una conversación con un cliente atendida por un agente",
  },
  many: {
    title: "Un agente para cada parte de tu negocio",
    text: "Un agente para cada trabajo, todos en paralelo. Mientras Ventas atiende un lead, Operaciones actualiza el inventario y Soporte revisa un pedido.",
    team: [
      { l: "V", n: "Ventas", t: "Responde, califica y agenda visitas", s: "Desde $149" },
      { l: "S", n: "Soporte", t: "Resuelve dudas y da seguimiento a pedidos", s: "Desde $149" },
      { l: "O", n: "Operaciones", t: "Mantiene inventario, agenda y datos al día", s: "Desde $149" },
      { l: "T", n: "Talento", t: "Recibe candidatos y coordina entrevistas", s: "Desde $149" },
      { l: "E", n: "Enterprise", t: "Plan a medida para procesos propios de tu empresa", s: "Desde $149" },
    ],
  },
  features: {
    where: {
      title: "Trabaja donde trabajan tus clientes",
      text: "Tus clientes te escriben por WhatsApp o por correo. El agente contesta en el mismo canal, en minutos, y guarda todo en un solo historial: si un cliente pasa del correo a WhatsApp, la conversación sigue donde quedó.",
      videoLabel: "Animación: los agentes de Ventas, Operaciones y Soporte coordinan una visita en un hilo de trabajo",
    },
    teach: {
      title: "Enséñale al agente cómo se hace",
      text: "Nos cuentas cómo atiendes hoy, qué preguntas haces y cuándo pasas la conversación a una persona. Lo convertimos en un flujo que el agente sigue con el tono de tu marca.",
      steps: ["Nos cuentas cómo atiendes hoy", "Definimos qué preguntar y cómo calificar", "Probamos con conversaciones reales", "Ajustamos hasta que suene como tú"],
    },
    learn: {
      title: "El agente aprende tu negocio",
      text: "Recuerda tus precios, horarios y la forma en que hablas con tus clientes, y usa esa memoria en cada conversación.",
      mem: [
        ["Horarios", "Lunes a sábado, 9:00 a 18:00"],
        ["Tono", "Cercano, trato de “tú”, sin tecnicismos"],
        ["Cotizaciones", "Seguimiento a las 48 horas"],
        ["Preguntas frecuentes", "Ubicación, formas de pago, entregas"],
      ],
      memNote: "Memoria actualizada · ejemplo ilustrativo",
    },
    connected: {
      title: "Agentes conectados entre sí",
      text: "Ventas pasa el trabajo a Operaciones, Operaciones avisa a Soporte. Se coordinan solos y te llaman solo cuando hace falta una persona.",
      letters: ["V", "O", "S", "T"],
      ask: "Ventas le pregunta a Operaciones…",
      quote: "“¿La unidad sigue libre mañana a las 10:00?”",
      done: "Agenda confirmada",
    },
  },
  tabs: {
    title: "Tu página web y tus agentes, en un solo lugar",
    subtitle: "Diseñamos tu página web y le sumamos agentes que atienden a tus clientes por WhatsApp y correo.",
    listAria: "Líneas de servicio",
    verticalsAria: "Verticales",
    seeAll: "Ver todas las soluciones",
    imgAlt: "Ilustración de",
  },
  founderBand: {
    label: "Fundador",
    name: "Adrian Perez, fundador de Avenza",
    photoAlt: "Adrian Perez, fundador de Avenza",
    story: "Soy Adrian Perez, fundador de Avenza. En más de 6 años trabajando en IA y SaaS vi lo mismo una y otra vez: buenas compañías perdiendo clientes solo porque un mensaje se quedó sin respuesta. Por eso trabajo directamente con cada compañía para configurar su agente de IA de Meta, y si escribes al +1 954 536 2491 por WhatsApp, te respondo yo.",
    whatsapp: "Escríbenos por WhatsApp. Te responde Adrian Perez, fundador de Avenza.",
    whatsappHref: "https://wa.me/19545362491",
    phone: "+1 954 536 2491",
    emailLead: "También puedes escribirnos a",
  },
  resultsBand: {
    title: "Mide lo que pasa en tu WhatsApp y tu correo",
    text: "Durante el primer mes ves tiempos de respuesta, leads calificados y visitas agendadas de todos tus canales en un panel simple. Esto es un ejemplo ilustrativo de cómo se ve.",
    videoLabel: "Animación de un panel del primer mes con tiempo de respuesta y leads por semana (datos ilustrativos)",
    note: "Datos ilustrativos, no son resultados de un cliente real.",
    seePanel: "Ver el panel del primer mes",
  },
  stepsBand: {
    title: "Empieza con una llamada de 30 minutos",
    text: "Cuatro pasos claros. Medimos antes de comprometerte.",
  },
  offer: {
    title: "Un plan a la medida de tu negocio",
    text: "Primero entendemos tu caso en una llamada de 30 minutos. Tu agente de Meta, desde $149.",
    cards: [
      { t: "Llamada con Adrian", h: "30 minutos", p: "Revisamos cómo llegan hoy tus clientes por WhatsApp y correo, y dónde se pierden ventas." },
      { t: "Recomendado", h: "", p: "El agente trabaja en tu WhatsApp y tu correo con conversaciones reales. Desde $149, con garantía de 30 días." },
      { t: "Empresas", h: "Plan a medida", p: "Automatizaciones para tu compañía, desde $149." },
    ],
    talk: "Hablemos de tu caso",
  },
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿En qué se diferencia de un chatbot común?", a: "Un chatbot clásico sigue un menú fijo. Nuestros agentes entienden mensajes escritos como hablas con tus clientes, responden con la información de tu negocio, califican, agendan y hacen seguimiento por WhatsApp y correo con un solo historial, y pasan la conversación a una persona cuando hace falta." },
    { q: "¿El agente reemplaza a mi equipo?", a: "No. El agente se encarga de responder rápido, calificar y dar seguimiento a cualquier hora; tu equipo se concentra en atender, cerrar y cuidar a los clientes. Es un apoyo, no un reemplazo." },
    { q: "¿Qué pasa con mis datos y la privacidad?", a: "Trabajamos solo con la información necesaria para atender a tus clientes y la tratamos de forma confidencial. Antes de empezar definimos contigo qué datos usa el agente y quién tiene acceso." },
    { q: "¿Cuánto tardan en ponerlo en marcha?", a: "El agente de Meta queda listo en 48 horas desde que recibimos tu información. Los tiempos exactos dependen de tu caso." },
    { q: "¿Necesito la API de WhatsApp Business desde ya?", a: "No. Para empezar basta con tu WhatsApp y tu correo actuales. Si hace falta, te acompañamos a conectar la API oficial de WhatsApp Business." },
    { q: "¿En qué canales funcionan los agentes?", a: "En WhatsApp y correo electrónico, desde un solo lugar. El agente mantiene el mismo contexto e historial en ambos canales, así que tu cliente nunca tiene que repetir nada, y pasa la conversación a una persona cuando hace falta. También se conecta con tu calendario, tu CRM, formularios web y tus herramientas de inventario." },
    { q: "¿Y si el agente no sabe responder algo?", a: "Pasa la conversación a una persona de tu equipo con todo el contexto e historial, venga por WhatsApp o por correo, para que nadie tenga que repetir nada. Esas conversaciones también sirven para mejorar al agente." },
    { q: "¿Cuánto cuesta?", a: "El agente de Meta cuesta $149 de configuración para los primeros 10 clientes (luego $199), con Ajustes mensuales opcionales por $39/mes. Web + Agente cuesta $399 + $49/mes, con Ajustes mensuales incluidos. El uso del agente lo pagas directo a Meta." },
  ],
  steps: [
    { title: "Llamada de 30 min", meta: "30 min · con Adrian", text: "Revisamos cómo llegan hoy tus clientes por WhatsApp y correo, y dónde se pierden ventas: tiempos de respuesta, huecos fuera de horario y leads que se enfrían. Sales con 2–3 oportunidades claras y una meta medible." },
    { title: "Construimos y probamos", meta: "Con conversaciones reales", text: "Construimos el agente (qué preguntar, cómo calificar, cuándo pasar la conversación a una persona) y lo probamos con conversaciones reales. Desde $149." },
    { title: "En producción", meta: "Con tu tono y tus datos", text: "Cuando responde bien, lo activas. En producción, el agente atiende por WhatsApp y correo con un solo historial por cliente, conectado a tu calendario y a tu CRM, con el tono de tu marca y con traspaso a tu equipo cuando hace falta." },
    { title: "Mejora continua", meta: "Mes a mes", text: "Medimos respuesta, conversión y satisfacción con datos reales. Si hay mejora, sumamos flujos (leads, inventario, CRM) o pasamos a un plan a medida. Si en 30 días el agente no está respondiendo bien, te devolvemos el valor de la configuración del agente." },
  ],
  finalCta: {
    title: "Escríbele a Adrian por WhatsApp",
    sub: "Una llamada de 30 minutos con Adrian para ver tu página web y tu agente de IA. Desde $149, con garantía de 30 días.",
    cta: "Agenda tu llamada de 30 minutos",
    write: "Escríbenos",
    homeTitle: "Escríbele a Adrian por WhatsApp",
    homeSub: "Tu agente de Meta, listo en 48 horas desde $149, con garantía de 30 días. Te responde Adrian Perez, fundador de Avenza.",
  },
  howItWorks: {
    title: "Cómo funciona",
    text: "Cuatro pasos claros. Empezamos con una llamada de 30 min. Desde $149, con garantía de 30 días.",
    seeExample: "Ver un panel de ejemplo",
  },
  solutions: {
    title: "Soluciones Avenza",
    text: "Seis líneas de servicio: páginas web con el agente de chat integrado, agentes de atención omnicanal (WhatsApp y correo), generación de leads, gestión de inventario, bases de datos y CRM, y planes a medida por empresa. Para clínicas, inmobiliarias, tiendas y autos.",
    does: "Qué hace día a día",
    forWhom: "Para quién",
    integrations: "Integraciones",
    imgAlt: "Ilustración de",
  },
  products: [
    {
      title: "Páginas web",
      valueProp: "Diseñamos páginas web para compañías pequeñas: una nueva o un rediseño de la que ya tienen. Antes de empezar les mostramos una maqueta de cómo podría verse su sitio, y si quieren, la página puede incluir el agente de chat de Avenza.",
      does: ["Diseño claro que funciona bien en el celular", "Página nueva o rediseño de su sitio actual", "Agente de chat incluido, conectado a WhatsApp y correo"],
      cta: "Agenda una llamada de 30 minutos",
    },
    {
      title: "Agentes de atención omnicanal", short: "Atención omnicanal", tag: "Más pedido",
      oneLiner: "Atienden a tus clientes por WhatsApp y correo desde un solo lugar, en minutos y a cualquier hora.",
      valueProp: "Responden consultas en minutos por WhatsApp o correo con el mismo contexto e historial en ambos canales, califican por necesidad y presupuesto, agendan visitas o reuniones, hacen seguimiento a cotizaciones y pedidos, y pasan la conversación a una persona cuando hace falta.",
      forWhom: ["Clínicas y consultorios", "Inmobiliarias y brokers", "Tiendas y comercios", "Autos y concesionarios"],
      integrations: ["WhatsApp Business", "Correo electrónico", "Calendario", "CRM", "Webhooks"],
      does: ["Responde en minutos por WhatsApp y correo, a cualquier hora, con el tono de tu marca", "Mantiene un solo historial por cliente en ambos canales", "Califica leads por necesidad, urgencia y presupuesto", "Agenda visitas y reuniones directo en tu calendario", "Hace seguimiento a cotizaciones y pedidos por el canal que prefiera el cliente", "Pasa la conversación a una persona cuando hace falta"],
    },
    {
      title: "Generación de leads", short: "Generación de leads", tag: "Crecimiento",
      oneLiner: "Captan y califican leads listos para que tu equipo cierre.",
      valueProp: "Capturamos, enriquecemos y calificamos leads desde varios canales para que tu equipo solo hable con prospectos listos.",
      forWhom: ["Equipos de ventas con metas de crecimiento", "Inmobiliarias y concesionarios", "Comercios con embudos digitales", "Servicios que dependen de un flujo constante de clientes"],
      integrations: ["WhatsApp", "Correo", "Formularios web", "Anuncios", "CRM"],
      does: ["Captura leads desde web, anuncios, WhatsApp y correo", "Califica por presupuesto, urgencia e interés", "Entrega los leads calientes a tu CRM o a tu equipo", "Nutre leads fríos con secuencias automáticas por WhatsApp y correo", "Reporta volumen y calidad cada semana"],
    },
    {
      title: "Gestión de inventario", short: "Inventario", tag: "Operaciones",
      oneLiner: "Tu inventario se actualiza solo y te avisa cuándo reponer.",
      valueProp: "Sincronizamos stock, movimientos y umbrales de reposición para que no vendas lo que no tienes ni te quedes sin producto.",
      forWhom: ["Tiendas y comercios", "Autos con unidades en stock", "Inmobiliarias con portafolio activo", "Negocios con varios productos o ubicaciones"],
      integrations: ["ERP / POS", "Hojas de cálculo", "Alertas por WhatsApp y correo", "Webhooks"],
      does: ["Actualiza el inventario casi en tiempo real", "Avisa cuando el stock baja del umbral", "Sincroniza el catálogo con tus canales de venta", "Registra entradas y salidas automáticamente", "Reporta rotación y productos críticos"],
    },
    {
      title: "Bases de datos y CRM", short: "Bases de datos / CRM", tag: "Datos",
      oneLiner: "Datos limpios, organizados y al día, sin trabajo manual.",
      valueProp: "Limpiamos, deduplicamos y mantenemos tu CRM al día para que cada lead y cada cliente tenga un historial confiable, y operamos tus datos de forma continua.",
      forWhom: ["Equipos que viven en el CRM", "Negocios con datos dispersos en Excel", "Empresas que migran de herramientas", "Ventas que necesitan un pipeline confiable"],
      integrations: ["HubSpot", "Salesforce", "Hojas de cálculo", "WhatsApp y correo"],
      does: ["Limpia y deduplica contactos", "Actualiza campos desde las conversaciones", "Organiza el pipeline y sus etapas", "Sincroniza las conversaciones de WhatsApp y correo con tu CRM", "Exporta reportes listos para decidir"],
    },
    {
      title: "Planes a medida", short: "Planes a medida", tag: "Enterprise",
      oneLiner: "Automatizaciones diseñadas para los procesos de tu empresa.",
      valueProp: "Cuando lo genérico no alcanza, diseñamos flujos, integraciones y agentes a la medida de tus procesos y sistemas. Cada plan se define por empresa. Desde $149.",
      forWhom: ["Empresas con procesos únicos", "Operaciones con varias sedes o marcas", "Equipos que ya probaron herramientas genéricas", "Negocios que necesitan un plan Enterprise"],
      integrations: ["APIs propias", "ERP", "CRM", "WhatsApp y correo", "Webhooks"],
      does: ["Entendemos tu proceso actual", "Diseñamos la automatización a tu medida", "Construimos e integramos con tus sistemas", "Soporte y evolución continua"],
    },
  ] as ProductCopy[],
  verticals: [
    { label: "Clínicas", chat: ["Hola, quisiera una cita para una limpieza dental.", "¡Claro! Tengo mañana a las 09:30 o a las 15:00. ¿Cuál prefieres?", "A las 15:00, por favor.", "Agendado. Te enviaré un recordatorio el día anterior."] },
    { label: "Inmobiliarias", chat: ["¿El departamento de Cumbayá sigue disponible?", "Sí. ¿Lo buscas para vivir o para invertir?", "Para vivir. ¿Puedo visitarlo mañana?", "Te agendo a las 10:00 y aviso a Andrea, de nuestro equipo."] },
    { label: "Tiendas", chat: ["¿Tienen la chaqueta negra en talla M?", "Sí, quedan 2 unidades en talla M. ¿Quieres que te la aparte?", "Sí, pásala por favor.", "Listo, apartada. Te aviso cuando tu pedido salga."] },
    { label: "Autos", chat: ["Me interesa el SUV publicado. ¿Puedo probarlo?", "Claro. ¿Te queda bien el sábado por la mañana?", "Sí, a las 11:00.", "Reservado. Le paso tus datos al asesor para que te reciba."] },
  ],
  results: {
    title: "Resultados que puedes medir",
    text: "Así se ve el primer mes. Todos los números de esta página son ejemplos ilustrativos, no resultados de clientes reales.",
    highlights: [
      { value: "+42%", label: "leads calificados vs. atención manual" },
      { value: "<45 s", label: "tiempo de respuesta" },
      { value: "-67%", label: "leads perdidos fuera de horario" },
      { value: "30 días", label: "de garantía, si el agente no responde bien" },
    ],
    illustrative: "Ejemplo ilustrativo.",
    panelTitle: "Panel de un primer mes típico",
    panelSub: "Datos ilustrativos · 30 días · Gráficos de ejemplo",
    cardLeads: "Leads calificados / semana",
    cardLeadsSub: "Comparativo 8 semanas · antes vs. con agente",
    cardResp: "Tiempo de respuesta",
    cardRespSub: "Minutos promedio · día 0 al 30",
    cardMix: "Mix de leads (día 30)",
    cardMixSub: "Calidad del pipeline tras el primer mes",
    weekPrefix: "S",
    dayPrefix: "D",
    leadsAria: "Leads por semana",
    respAria: "Tiempo de respuesta",
    mixAria: "Mix de leads",
    before: "Antes",
    withAvenza: "Con Avenza",
    leadsRange: "14 → 33 leads/sem",
    avgMinutes: "minutos promedio",
    respRange: "180 min → 42 seg",
    qualifiedShort: "calificados",
    slices: ["Calificados", "Seguimiento", "Fríos"],
    scenariosTitle: "Tres escenarios de ejemplo",
    scenariosSub: "Situaciones típicas por sector, sin nombres de clientes. Cifras ilustrativas.",
    cases: [
      { name: "Inmobiliaria", type: "Ejemplo ilustrativo · Bienes raíces", metrics: { responseTime: ["2–6 horas", "< 2 min"], visits: ["12–15 / semana", "28–34 / semana"] } },
      { name: "Clínica", type: "Ejemplo ilustrativo · Salud y odontología", metrics: { responseTime: ["3–8 horas", "< 2 min"], appointments: ["18–22 / semana", "32–38 / semana"], afterHours: ["Se perdían", "Atendidas"] } },
      { name: "Concesionario", type: "Ejemplo ilustrativo · Autos", metrics: { responseTime: ["30 min–4 h", "< 1 min"], noShow: ["35%", "14%"] } },
    ],
    metricLabels: {
      responseTime: "Tiempo de respuesta",
      visits: "Visitas agendadas",
      appointments: "Citas agendadas",
      afterHours: "Consultas fuera de horario",
      noShow: "Inasistencias",
    } as Record<string, string>,
    footnote: "*Cifras ilustrativas. Los resultados reales varían según el negocio, el volumen y la configuración.",
  },
  contact: {
    title: "Hablemos de tu negocio",
    text: "Clínicas, inmobiliarias, tiendas y autos. Empieza con una llamada de 30 min: revisamos cómo llegan hoy tus clientes por WhatsApp y correo, y dónde se pierden ventas.",
    writeUs: "Escríbenos",
    firstStep: "Primer paso",
    firstStepTitle: "Llamada de 30 min",
    founderTitle: "Adrian Perez, fundador de Avenza",
    founderRole: "Fundador, Avenza",
    founderAlt: "Adrian Perez, fundador de Avenza",
    founderText: "Lleva más de 6 años trabajando en IA y SaaS, y vio una y otra vez a buenas compañías perder clientes solo porque un mensaje se quedó sin respuesta. Por eso trabaja directamente con cada compañía para configurar su agente de IA de Meta.",
  },
  pricing: {
    eyebrow: "Precios",
    title: "Tu agente de Meta, listo en 48 horas",
    subtitle:
      "Listo en 48 horas desde que recibimos tu información. Precios claros en USD, sin contratos largos. El uso del agente lo pagas directo a Meta.",
    launch: "Precio de lanzamiento: $149 para los primeros 10 clientes. Luego, $199.",
    cards: [
      {
        title: "Agente de Meta listo en 48 h",
        price: "$149 pago único (luego $199)",
        bullets: [
          "Configuramos el agente de IA de Meta en el WhatsApp Business de tu compañía.",
          "Cargamos tu catálogo, precios y preguntas frecuentes.",
          "Definimos cuándo el agente te pasa el chat a una persona de tu equipo.",
        ],
      },
      {
        title: "Ajustes mensuales (opcional)",
        price: "$39/mes",
        bullets: [
          "Revisamos tus conversaciones cada mes y corregimos respuestas.",
          "Sin plazo mínimo.",
        ],
      },
      {
        title: "Web + Agente",
        price: "$399 + $49/mes",
        bullets: [
          "Una página web para tu compañía.",
          "Tu agente de Meta configurado y listo en tu WhatsApp.",
          "Incluye Ajustes mensuales.",
        ],
      },
    ],
    guarantee:
      "Si en 30 días el agente no está respondiendo bien, te devolvemos el valor de la configuración del agente. En Web + Agente, la garantía cubre la configuración del agente, no la página web.",
    cta: "Escríbenos por WhatsApp",
    phone: "+1 954 536 2491",
    href: "https://wa.me/19545362491?text=Hola%2C%20quiero%20mi%20agente%20de%20Meta%20listo%20en%2048%20horas",
  },
};
export type Dict = typeof es;
