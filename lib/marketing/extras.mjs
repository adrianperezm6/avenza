export function extras(t){
 const examples=[
  [t('Recepción','Reception'),t('Un paciente escribe el domingo. El asistente comparte los horarios y deja la solicitud de cita para que recepción la confirme.','A patient writes on Sunday. The assistant shares opening hours and leaves the appointment request for the front desk to confirm.'),['WhatsApp Business',t('Correo','Email'),'Google Calendar']],
  [t('Consultorio','Professional practice'),t('Una persona encuentra tus servicios en el móvil. Desde la misma página puede consultar disponibilidad o pedir que le escribas por WhatsApp.','Someone finds your services on their phone. On the same page they can check availability or ask for a WhatsApp reply.'),[t('Diseño móvil','Mobile design'),t('Chat web','Web chat'),'WhatsApp']],
  [t('Inmobiliaria','Real estate'),t('Un comprador pregunta por una propiedad. El asesor recibe su presupuesto, la zona que busca y las horas en que puede visitarla.','A buyer asks about a property. The advisor receives their budget, preferred neighborhood and available times for a tour.'),[t('Formularios','Forms'),'WhatsApp','CRM']],
  [t('Comercio','Retail'),t('Un cliente pregunta por una talla. El asistente revisa el inventario y consulta con la tienda cuando queda una sola unidad.','A customer asks about a size. The assistant checks stock and contacts the store when there’s only one left.'),['ERP / POS',t('Hojas de cálculo','Spreadsheets'),t('Alertas','Alerts')]],
  [t('Concesionario','Dealership'),t('El cliente pide una cotización por correo y luego escribe por WhatsApp. El vendedor recupera el modelo, el precio y el historial de la consulta.','A customer requests a quote by email and follows up on WhatsApp. The salesperson can find the model, price and previous messages.'),['HubSpot','Salesforce',t('Hojas de cálculo','Spreadsheets')]],
  [t('Varias sedes','Multiple locations'),t('Una consulta llega al número general. El asistente pregunta por la ciudad y deriva la conversación al equipo de la sede más cercana.','A customer writes to your main number. The assistant asks about their city and routes the conversation to the closest branch.'),['API','ERP','CRM']]
 ]
 const analysis=[
  [t('¿Cuánto espera <em>cada cliente?</em>','How long do <em>customers wait?</em>'),t('Mide el tiempo entre el primer mensaje y una respuesta útil. Separa las consultas que llegan fuera de horario para ver dónde se acumulan las demoras.','Measure the time between a first message and a useful reply. Separate after-hours requests to see where delays build up.')],
  [t('¿Quién está listo para <em>dar el siguiente paso?</em>','Which leads are ready for <em>the next step?</em>'),t('Define qué datos necesita tu equipo antes de llamar. Cuenta cada semana cuántas personas cumplen esos criterios y revisa sus conversaciones.','Decide what information your team needs before calling. Count how many people meet those criteria each week and review their conversations.')],
  [t('¿Cuántas consultas <em>terminan en visita?</em>','How many inquiries turn into <em>viewings?</em>'),t('Compara las visitas reservadas por semana y registra aparte las cancelaciones. Así puedes decidir si conviene añadir recordatorios.','Compare weekly bookings and track cancellations separately to see whether reminders would help.')]
 ]
 const articles=[
  [t('agente-ia-vs-chatbot','ai-agent-vs-chatbot'),t('¿Agente de IA o chatbot?','AI agent or chatbot?'),t('Compara un menú fijo con una conversación que se adapta a lo que pregunta tu cliente.','Compare a fixed menu with a conversation that adapts to a customer’s request.'),'MessagesSquare'],
  [t('api-whatsapp-business','whatsapp-business-api'),t('Cómo conectar tu número a WhatsApp Business','Connecting your WhatsApp Business number'),t('Una guía para entender la API y preparar la conexión con tu cuenta actual.','Understand the API and prepare to connect your current account.'),'Smartphone'],
  [t('bloqueo-numero-whatsapp-ia','can-whatsapp-block-my-number-for-using-ai'),t('¿Pueden bloquear mi número por usar IA?','Can using AI get my number blocked?'),t('Qué conviene revisar antes de automatizar las respuestas de tu negocio.','What to check before automating customer replies.'),'ShieldCheck']
 ]
 const demos=[
  t('Una cita <em>fuera de horario.</em>','An appointment <em>after hours.</em>'),
  t('De una consulta <em>a una visita.</em>','From an inquiry <em>to a viewing.</em>'),
  t('Tres agentes, <em>una visita.</em>','Three agents, <em>one viewing.</em>')
 ]
 return {examples,analysis,articles,demos}
}
