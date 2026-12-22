/** Each pair follows its own search intent. Keep descriptions grounded in visible copy. */
type Entry = [title: string, description: string];
type Localized = Record<"es" | "en", Entry>;
export const search: Record<string, Localized> = {
  home: {
    es: ["Asistente de IA para WhatsApp Business", "Responde preguntas fuera de horario, recibe solicitudes de cita y pasa conversaciones a tu equipo. Prueba el asistente de Avenza para WhatsApp Business."],
    en: ["AI Assistant for WhatsApp Business", "Answer customers after hours, take appointment requests and hand chats to your team. See Avenza’s WhatsApp Business assistant in a short demo."],
  },
  solutions: {
    es: ["Soluciones de IA para WhatsApp, ventas y atención", "Conecta WhatsApp, correo y tu sitio web. Explora seis servicios de Avenza para captar clientes, consultar inventario y organizar tu CRM."],
    en: ["AI Solutions for WhatsApp, Sales and Customer Support", "Connect WhatsApp, email and your website. Explore six Avenza services for customer support, lead qualification, inventory and CRM integration."],
  },
  process: {
    es: ["Cómo configurar un asistente de IA en WhatsApp", "Conoce los pasos para conectar WhatsApp Business, preparar respuestas con tu catálogo, probar consultas y decidir cuándo interviene una persona."],
    en: ["How WhatsApp AI Assistant Setup Works", "See how Avenza checks your WhatsApp Business account, adds your catalog and hours, tests replies and agrees on when your team takes over."],
  },
  pricing: {
    es: ["Precios del asistente de IA para WhatsApp Business", "Compara la configuración desde US$149 con el plan de sitio web y asistente. Revisa los ajustes opcionales, la garantía y los cargos de Meta."],
    en: ["WhatsApp AI Assistant Pricing and Website Plans", "Compare WhatsApp setup from US$149 with a website and assistant package. See optional monthly updates, Meta usage fees and what the guarantee covers."],
  },
  results: {
    es: ["Cómo medir el tiempo de respuesta en WhatsApp", "Calcula cuánto espera un cliente hasta la primera respuesta útil. Compara mensajes dentro y fuera del horario de atención con un ejemplo."],
    en: ["How to Measure WhatsApp Response Time", "Measure the wait for a useful first reply. See a worked example and compare WhatsApp inquiries during business hours with those that arrive after closing."],
  },
  leads: {
    es: ["Cómo medir los contactos calificados en WhatsApp", "Aprende a contar clientes potenciales según presupuesto, necesidad y plazo. Compara las consultas que recibe tu equipo con los contactos que puede atender."],
    en: ["How to Measure Qualified Leads from WhatsApp", "Define what makes a WhatsApp lead ready for a call. Use a weekly example to compare qualified leads with the total number of inquiries."],
  },
  visits: {
    es: ["Cómo medir las visitas inmobiliarias agendadas", "Compara consultas, visitas reservadas y cancelaciones por semana. Un ejemplo muestra cómo medir el paso de un mensaje de WhatsApp a una visita."],
    en: ["How to Track Property Viewings from WhatsApp", "Compare inquiries, scheduled property tours and cancellations. See how a real estate team can track the share of WhatsApp leads that book a viewing."],
  },
  contact: {
    es: ["Contacto y demostraciones de IA por WhatsApp", "Habla con Adrian Perez, fundador de Avenza. Cuéntale qué recibe tu negocio por WhatsApp o correo y agenda una llamada de 30 minutos."],
    en: ["Contact Avenza and Book a WhatsApp AI Demo", "Talk to Avenza founder Adrian Perez by WhatsApp or email. Book a 30-minute call to discuss your customer questions, appointment requests and setup."],
  },
  blog: {
    es: ["Guías de WhatsApp Business, chatbots y agentes de IA", "Aprende cuándo necesitas la API de WhatsApp Business, en qué se diferencia un agente de IA de un chatbot y qué revisar para proteger tu número."],
    en: ["WhatsApp Business API and AI Chatbot Guides", "Find out when you need the WhatsApp Business API, how AI agents differ from chatbots and what to check before automating your business number."],
  },
  faq: {
    es: ["Preguntas frecuentes sobre IA en WhatsApp Business", "Resuelve dudas sobre tu número de WhatsApp, la API oficial, la confirmación de citas, el uso de datos, los pagos y la garantía de Avenza."],
    en: ["WhatsApp Business AI Assistant FAQ", "Can you keep your WhatsApp number? Learn about account eligibility, staff handoffs, appointment requests, customer data and optional monthly fees."],
  },
  clinic: {
    es: ["Demo de citas por WhatsApp para una clínica", "Mira cómo un asistente recibe una solicitud de cita el domingo y la deja pendiente para recepción. Simulación de 27 segundos con un ejemplo ficticio."],
    en: ["WhatsApp Appointment Request Demo for Clinics", "Watch a 27-second example of an after-hours appointment request that reception reviews on Monday. Spanish on-screen messages with an English summary."],
  },
  chat: {
    es: ["Demo de ventas por WhatsApp para inmobiliarias", "En 14 segundos, mira cómo una consulta por un departamento se convierte en una visita y cómo el asistente comparte la conversación con la asesora."],
    en: ["Real Estate WhatsApp Demo for Booking a Tour", "See a buyer ask about an apartment after hours, schedule a viewing and connect with an advisor in this 14-second WhatsApp sales demo."],
  },
  agents: {
    es: ["Demo de agentes de IA para ventas y soporte", "Mira cómo ventas, operaciones y soporte coordinan una visita, revisan disponibilidad y gestionan recordatorios en una simulación de 14 segundos."],
    en: ["AI Agent Demo for Sales, Scheduling and Support", "Watch sales, operations and support coordinate a booking in 14 seconds. See who checks availability and who handles reminders or cancellations."],
  },
  sector0: {
    es: ["WhatsApp para clínicas y consultorios con IA", "Mira un ejemplo de atención por WhatsApp en una clínica. El asistente comparte horarios y recoge la fecha solicitada para que recepción la confirme."],
    en: ["WhatsApp AI for Clinics and Front Desks", "See how a clinic handles an after-hours WhatsApp inquiry. The assistant shares hours and records the requested time for reception to confirm."],
  },
  sector1: {
    es: ["Agente de IA para inmobiliarias en WhatsApp", "Responde preguntas sobre propiedades, averigua qué busca el comprador y coordina visitas por WhatsApp. Mira un ejemplo de conversación."],
    en: ["WhatsApp AI for Real Estate Leads and Viewings", "See how a real estate assistant checks listing availability, asks what a buyer needs and schedules a property viewing over WhatsApp."],
  },
  sector2: {
    es: ["WhatsApp para tiendas con consultas de inventario", "Consulta tallas, colores y existencias desde WhatsApp. Mira cómo el asistente pasa una solicitud de reserva al equipo de la tienda."],
    en: ["WhatsApp for Retail Stock Checks and Item Holds", "Answer questions about size, color and stock on WhatsApp. See a shopper ask to set an item aside for pickup and the store team take over."],
  },
  sector3: {
    es: ["WhatsApp para concesionarios y pruebas de manejo", "Mira cómo un cliente pregunta por un vehículo en WhatsApp y elige una hora para probarlo. El asesor recibe el modelo y los datos de la visita."],
    en: ["WhatsApp for Car Dealerships and Test Drives", "See how a dealership turns a vehicle inquiry into a scheduled test drive. The sales advisor gets the model and appointment details from WhatsApp."],
  },
  email0: {
    es: ["Correo de solicitud de cita para clínicas", "Consulta un ejemplo de correo para avisar al paciente que recepción recibió su solicitud de cita y revisará la hora antes de confirmarla."],
    en: ["Clinic Appointment Request Email Example", "See how a clinic acknowledges a patient’s preferred date and time by email while leaving final confirmation with the front desk."],
  },
  email1: {
    es: ["Correo para coordinar una visita inmobiliaria", "Mira cómo enviar al comprador los detalles de la visita por correo después de hablar por WhatsApp. Incluye la hora y una forma de pedir un cambio."],
    en: ["Real Estate Viewing Request Email Example", "See a follow-up email for a property viewing arranged over WhatsApp. Give the buyer the visit details and a way to request a change."],
  },
  email2: {
    es: ["Correo para reservas y retiros en tienda", "Mira un correo de seguimiento que identifica el producto, la talla y la sucursal. El cliente sabe cuándo esperar el aviso para retirar su compra."],
    en: ["Retail Item Hold and Store Pickup Email Example", "See how a store acknowledges a hold request by email, identifies the item and pickup location, and tells the shopper when to expect an update."],
  },
  email3: {
    es: ["Correo para confirmar una prueba de manejo", "Envía por correo los datos de una prueba de manejo acordada en WhatsApp. Mira un ejemplo con vehículo, hora, punto de encuentro y opción de cambio."],
    en: ["Test Drive Confirmation Email for Dealerships", "See an example email that confirms the vehicle, time and meeting point after a WhatsApp inquiry and gives the driver a way to reschedule."],
  },
  service0: {
    es: ["Atención al cliente por WhatsApp y correo con IA", "Mantén el historial cuando un cliente cambia de correo a WhatsApp. Revisa cómo el asistente contesta preguntas y deriva solicitudes a tu equipo."],
    en: ["AI Customer Support for WhatsApp and Email", "Keep customer context when a conversation moves from email to WhatsApp. See how the assistant shares past messages with your team when a person steps in."],
  },
  service1: {
    es: ["Diseño web con chat de IA y WhatsApp", "Crea o rediseña tu sitio con chat conectado a WhatsApp y correo. Revisa una maqueta antes de publicar y consulta el precio del plan con asistente."],
    en: ["Website Design with AI Chat and WhatsApp", "Build or redesign your business website with chat connected to WhatsApp and email. Review a custom mockup and see the website and assistant plan."],
  },
  service2: {
    es: ["Captación y calificación de clientes con IA", "Recibe consultas desde anuncios, tu web y WhatsApp. El asistente identifica necesidades, presupuesto y plazos para ayudar a priorizar llamadas."],
    en: ["AI Lead Generation and Qualification on WhatsApp", "Collect inquiries from ads, your website and WhatsApp. See how questions about needs, timing and budget help sales teams decide whom to call first."],
  },
  service3: {
    es: ["Consulta de inventario por WhatsApp con IA", "Conecta tu catálogo con el inventario para responder preguntas sobre existencias. Avisa al equipo cuando un producto necesita reposición."],
    en: ["Inventory Integration for WhatsApp Stock Checks", "Connect your product catalog to stock records so customers can ask what’s available on WhatsApp and your team can receive restock alerts."],
  },
  service4: {
    es: ["Integración de WhatsApp y correo con tu CRM", "Reúne consultas de WhatsApp y correo en el historial de cada cliente. Mira cómo un asesor recupera una cotización y continúa la conversación."],
    en: ["WhatsApp and Email CRM Integration", "Bring WhatsApp and email conversations into your CRM. See how a sales advisor retrieves a previous quote and follows up with the right customer."],
  },
  service5: {
    es: ["Automatización con IA a medida para empresas", "Diseña un flujo para varias sedes, equipos o sistemas internos. Mira cómo el asistente identifica la ubicación y deriva cada consulta."],
    en: ["Custom AI Automation for Multi-Location Businesses", "Connect internal systems and route customer inquiries across teams and branches. See how an assistant identifies a location and passes along the details."],
  },
};
