export function content(t) {
  const sectors=[
    {
      name:t('Clínicas','Clinics'), icon:'Stethoscope', movie:'clinic',
      title:t('Recibe solicitudes de cita aunque recepción ya haya cerrado.','Take appointment requests after reception closes.'),
      body:t('El asistente comparte tus horarios y recoge el día y la hora que prefiere cada paciente. Tu equipo revisa la agenda y confirma la cita.','Your assistant shares opening hours and collects preferred times. Your staff checks the calendar and confirms the appointment.'),
      chat:t(['¡Hola! 👋 ¿Atienden los sábados?', '¡Hola! 😊 Sí, de 8:00 a 13:00. ¿Quieres agendar una cita?', 'Sí, ¿puede ser a las 10?', '¡Claro! Recepción revisará tu solicitud y te confirmará la hora.'],['Hi! 👋 Open on Saturdays?', 'Hi! 😊 Yes, from 8 AM to 1 PM. Would you like an appointment?', 'Yes, could I come at 10?', 'Sure! Reception will confirm your time shortly.']),
      subject:t('Recibimos tu solicitud de cita','We received your appointment request'),
      email:t('Pediste una cita para el sábado a las 10:00. Recepción revisará la disponibilidad y te confirmará la hora por WhatsApp.','You requested Saturday at 10 AM. Reception will check availability and confirm the time via WhatsApp.'),
      team:t('Clínica Sonrisa','Smile Dental'),
      cta:t('Pedir demo para mi clínica','Request a clinic demo'),
      msg:t('Hola, Adrian. ¿Podemos coordinar una demo de 10 minutos para mi clínica?','Hi Adrian, can we set up a 10-minute demo for my clinic?'),
      watch:t('Ver ejemplo de clínica','Watch a clinic example'),
      night:{time:t('21:47','9:47 PM'),asked:t('¿Atienden los sábados?','Open on Saturdays?'),
        request:t('Cita pedida para el sábado a las 10:00','Appointment requested for Saturday at 10 AM'),next:t('Recepción confirma la hora','Reception confirms the time')}
    },{
      name:t('Inmobiliarias','Real estate'),icon:'Building2',movie:'chat',
      title:t('Convierte el interés por una propiedad en una visita.','Turn a property inquiry into a viewing.'),
      body:t('Pregunta qué busca el comprador, consulta la disponibilidad del inmueble y coordina una visita con el asesor.','Find out what a buyer needs, check whether the property is available and arrange a viewing with an agent.'),
      chat:t(['¿Sigue disponible el departamento del centro?', 'Sí, tiene dos habitaciones. ¿Quieres visitarlo?', 'Sí, mañana por la tarde.', 'Tengo un espacio a las 16:00. ¿Te viene bien?'],['Is the downtown apartment still available?', 'Yes, it has two bedrooms. Would you like a tour?', 'Tomorrow afternoon would be great.', 'I have a 4 PM opening. Would that work?']),
      subject:t('Visita al departamento del centro','Downtown apartment tour'),
      email:t('Te propusimos mañana a las 16:00 para conocer el departamento. Responde a este correo para reservar o elegir otro horario.','We suggested tomorrow at 4 PM for a viewing. Reply to reserve the time or choose another slot.'),
      team:t('Equipo inmobiliario','Property team'),
      cta:t('Hablar de mi inmobiliaria','Discuss my agency'),
      msg:t('Hola, Adrian. Me interesa coordinar visitas inmobiliarias por WhatsApp.','Hi Adrian, I’d like to arrange property viewings via WhatsApp.'),
      watch:t('Ver una visita agendada','Watch a viewing get booked'),
      night:{time:t('22:15','10:15 PM'),asked:t('¿Sigue disponible el departamento del centro?','Is the downtown apartment still available?'),
        request:t('Visita propuesta para mañana a las 16:00','Viewing proposed for tomorrow at 4 PM'),next:t('El asesor continúa la conversación','The agent picks up the conversation')}
    },{
      name:t('Tiendas','Stores'),icon:'Store',movie:'agents',
      title:t('Responde antes de que se enfríe la venta.','Answer while the customer is still shopping.'),
      body:t('Conecta tu inventario para consultar tallas, colores y existencias. Si un cliente quiere reservar, tu equipo recibe la conversación completa.','Connect inventory to check sizes, colors and stock. When a customer wants an item held, your team receives the full conversation.'),
      chat:t(['¿Tienen la chaqueta azul en M?', 'Sí, quedan dos en la tienda del centro. ¿Quieres reservar una?', 'Sí, la recojo esta tarde.', 'Aviso al equipo de la tienda para que te confirme la reserva.'],['Is the blue jacket available in medium?', 'Yes, two are left downtown. Shall I ask the store to hold one?', 'Yes, I can come by this afternoon.', 'I’ll have the store confirm your hold.']),
      subject:t('Tu solicitud de reserva','Your request to hold an item'),
      email:t('El equipo de la tienda del centro recibió tu solicitud para la chaqueta azul en talla M. Te avisaremos en cuanto esté lista.','The downtown store received your request for a medium blue jacket. We’ll let you know when it’s ready.'),
      team:t('Atención al cliente','Customer care'),
      cta:t('Hablar de mi tienda','Discuss my store'),
      msg:t('Hola, Adrian. Quiero conectar el inventario de mi tienda con WhatsApp.','Hi Adrian, I’d like to connect my store inventory to WhatsApp.'),
      watch:t('Ver cómo se coordinan los agentes','Watch the agents work together'),
      night:{time:t('23:04','11:04 PM'),asked:t('¿Tienen la chaqueta azul en M?','Is the blue jacket available in medium?'),
        request:t('Reserva pedida en la tienda del centro','Hold requested at the downtown store'),next:t('La tienda confirma la reserva','The store confirms the hold')}
    },{
      name:t('Autos','Auto dealers'),icon:'Car',movie:'agents',
      title:t('Pasa del primer mensaje a la prueba de manejo.','Go from a first question to a test drive.'),
      body:t('Identifica el modelo que le interesa a cada persona y comparte los detalles de la visita con el asesor de ventas.','Capture the model a customer wants to drive and share the details of their visit with your sales advisor.'),
      chat:t(['¿Puedo probar el SUV que publicaron?', 'Sí, ¿te queda bien el sábado por la mañana?', 'A las 11 me viene bien.', '¡Listo! Agendé tu prueba a las 11. El asesor te recibirá en la entrada.'],['Can I test drive the SUV you posted?', 'Sure! How about Saturday morning?', '11 works for me.', 'Booked for 11 AM! Your sales advisor will meet you at the entrance.']),
      subject:t('Prueba de manejo confirmada','Your test drive is confirmed'),
      email:t('Te esperamos el sábado a las 11:00 en la entrada del concesionario para probar el SUV. Si quieres cambiar la hora, responde a este mensaje.','Meet your advisor at the dealership entrance on Saturday at 11 AM to test drive the SUV. Reply to reschedule.'),
      team:t('Equipo de ventas','Sales team'),
      cta:t('Hablar de mi concesionario','Discuss my dealership'),
      msg:t('Hola, Adrian. Me interesa coordinar pruebas de manejo por WhatsApp.','Hi Adrian, I’d like to book test drives via WhatsApp.'),
      watch:t('Ver cómo se coordinan los agentes','Watch the agents work together'),
      night:{time:t('6:32','6:32 AM'),asked:t('¿Puedo probar el SUV que publicaron?','Can I test drive the SUV you posted?'),
        request:t('Prueba de manejo, sábado a las 11:00','Test drive, Saturday at 11 AM'),next:t('El asesor recibe al cliente','The sales advisor meets the customer')}
    }
  ]
  const services=[
    {icon:'MessagesSquare',name:t('WhatsApp y correo','WhatsApp and email'),body:t('Si un cliente pide una cotización por correo y continúa por WhatsApp, el asistente conserva los detalles. Cuando te toca intervenir, recibes el historial completo.','When a customer requests a quote by email and follows up on WhatsApp, the assistant keeps the details. Your team gets the entire history when it steps in.')},
    {icon:'PanelsTopLeft',name:t('Páginas web','Website design'),body:t('Creamos o rediseñamos tu sitio con un chat conectado a WhatsApp y correo. Primero revisas una maqueta adaptada a tu negocio. El plan web con asistente cuesta US$399 más US$49 al mes.','We build or redesign your site with chat connected to WhatsApp and email. Review a custom mockup first. The website and assistant plan is US$399 plus US$49 a month.')},
    {icon:'Target',name:t('Captación de clientes','Lead generation'),body:t('El asistente recoge consultas de tu web, anuncios y WhatsApp. Pregunta por presupuesto, necesidades y plazos para que tu equipo sepa a quién llamar primero.','The assistant collects inquiries from your site, ads and WhatsApp. It asks about budget, needs and timing so your team knows whom to call first.')},
    {icon:'Boxes',name:t('Inventario','Inventory'),body:t('Conectamos tu catálogo con tus registros de existencias. Tu equipo recibe alertas de reposición y tus clientes pueden consultar qué productos hay disponibles.','We connect your catalog with your stock records. Your team gets restock alerts and customers can check what’s available.')},
    {icon:'Database',name:t('Datos y CRM','Data and CRM'),body:t('Organizamos tus contactos y sincronizamos las conversaciones con herramientas como HubSpot y Salesforce. Cada asesor puede consultar el contexto antes de responder.','We organize your contacts and sync conversations with tools such as HubSpot and Salesforce. Each advisor can review the context before replying.')},
    {icon:'Workflow',name:t('Planes a medida','Custom plans'),body:t('Si gestionas varias sedes o trabajas con sistemas propios, revisamos contigo cómo se distribuyen las consultas. Definimos el alcance y el precio antes de conectar tus herramientas.','For multiple locations or custom systems, we review how you route inquiries. We agree on the scope and price before connecting your tools.')}
  ]
  const movies=[
    ['clinic',t('Clínica','Clinic'),'clinicas',t('El domingo por la noche, una persona pregunta por el horario del sábado y pide una cita a las 10:00. El asistente registra la solicitud. El lunes, recepción la revisa para confirmar la hora. Adrian invita a probar el asistente sin usar datos de pacientes.','On Sunday evening, a patient asks about Saturday hours and requests a 10 AM appointment. The assistant records the request for reception to review on Monday. Adrian invites viewers to try a question without sharing patient information.')],
    ['chat',t('Ventas','Sales'),t('chat','chat-en'),t('Un cliente pregunta por un departamento fuera del horario de atención. El asistente pregunta qué necesita, agenda una visita y le pasa la conversación a una asesora.','After hours, a customer asks about an apartment. The assistant checks their needs, schedules a tour and hands the chat to an advisor.')],
    ['agents',t('Equipo','Team'),t('agents','agents-en'),t('Ventas recibe una solicitud de visita. Operaciones comprueba la disponibilidad y reserva la hora. Soporte se encarga del recordatorio y avisa al equipo si el cliente cancela.','Sales receives a tour request. Operations checks availability and books the time. Support handles the reminder and alerts the team if the customer cancels.')]
  ]
  const steps=[
    [t('Llamada de 30 minutos','A 30-minute call'),t('Adrian revisa contigo qué preguntan tus clientes, cuándo escriben y qué consultas necesitan atención personal. Juntos eligen una meta para el primer mes.','Tell Adrian what customers ask, when they write and what needs personal attention. Together you’ll choose a goal for the first month.')],
    [t('Configuración y pruebas','Setup and testing'),t('Verificamos que tu cuenta sea compatible. Cargamos tu catálogo, horarios y precios. Tú revisas las respuestas y decides cuándo debe intervenir una persona.','We check your account for compatibility and add your catalog, hours and pricing. Review the answers and decide when a person should step in.')],
    [t('Activación del asistente','Launch'),t('Tras tu aprobación, activamos el asistente en WhatsApp Business. Tu equipo recibe las solicitudes con el contexto de cada conversación.','After your approval, we activate the assistant in WhatsApp Business. Your staff receives requests with the context of each conversation.')],
    [t('Revisión de resultados','Review your results'),t('Comparamos los tiempos de respuesta y las citas con tu punto de partida. Si quieres que sigamos ajustando las respuestas cada mes, puedes añadir ese servicio.','Compare response times and appointments to your starting point. Optional monthly updates keep answers current as your business changes.')]
  ]
  // One entry per step above. "notes" explains each message in the store example.
  const process={
    when:[t('Para empezar','To start'),t('48 horas','48 hours'),t('Cuando apruebas','Once you approve'),t('Primer mes','First month')],
    yours:[
      t('Cuéntanos qué preguntas se repiten y en qué horarios se quedan sin respuesta.','Tell us which questions come up most and when they go unanswered.'),
      t('Comparte tu información y el acceso acordado. Prueba las respuestas y dinos qué corregir. El plazo empieza cuando tenemos todo.','Share your information and the agreed access. Try the answers and tell us what to fix. The clock starts once we have everything.'),
      t('Da el visto bueno y confirma quién de tu equipo recibe los chats.','Give the go-ahead and confirm who on your team receives chats.'),
      t('Revisa con nosotros la meta que elegiste. Los ajustes mensuales son opcionales y cuestan US$39 al mes.','Review the goal you chose with us. Monthly updates are optional and cost US$39 a month.')
    ],
    prepare:[
      [t('Horarios y servicios','Hours and services'),t('Los días que atiendes, tus sedes y lo que ofreces en cada una.','The days you open, your locations and what each one offers.')],
      [t('Catálogo y precios','Catalog and pricing'),t('Lo que el asistente puede cotizar y lo que prefieres que explique una persona.','What the assistant can quote and what you’d rather have a person explain.')],
      [t('Preguntas frecuentes','Common questions'),t('Las dudas que tu equipo contesta cada semana, con la respuesta que usan hoy.','The questions your team answers every week, with the reply you use today.')],
      [t('Casos para tu equipo','Cases for your team'),t('Los temas que deben ir directo a una persona, como un reclamo o un pedido especial.','Topics that should go straight to a person, such as a complaint or a special order.')],
      [t('Quién recibe los chats','Who receives the chats'),t('La persona que continúa la conversación cuando el asistente la pasa.','The person who continues the conversation when the assistant hands it over.')],
      [t('Tu cuenta de WhatsApp Business','Your WhatsApp Business account'),t('Comprobamos si tiene acceso al agente de Meta. Si necesitas la API oficial, te ayudamos a conectarla.','We check whether it supports the Meta agent. If you need the official API, we help you connect it.')]
    ],
    notes:[
      [t('Llega la pregunta','The question arrives'),t('Tu cliente escribe a WhatsApp como siempre, también fuera de horario.','Your customer writes on WhatsApp as usual, including after hours.')],
      [t('Responde con tu información','It answers with your information'),t('El asistente consulta los datos que cargaste. Aquí revisa las existencias y ofrece el siguiente paso.','The assistant checks the information you provided. Here it looks up stock and offers the next step.')],
      [t('Recoge lo que falta','It collects what’s missing'),t('Con la respuesta del cliente ya sabe qué producto quiere y cuándo pasará por la tienda.','The reply tells it which item the customer wants and when they’ll come by.')],
      [t('Avisa a tu equipo','It alerts your team'),t('La tienda recibe el chat con todo el historial y confirma la reserva. El cliente no repite nada.','The store gets the chat with its full history and confirms the hold. The customer doesn’t repeat anything.')]
    ]
  }
  const questions=[
    [t('¿Puedo usar mi número de WhatsApp actual?','Can I use my current WhatsApp number?'),t('Primero comprobamos si tu cuenta de WhatsApp Business tiene acceso al agente de Meta. Si necesitas la API oficial, te acompañamos durante la conexión.','First we check whether your WhatsApp Business account supports the Meta agent. If you need the official API, we help with the connection.')],
    [t('¿Qué pasa si el asistente no sabe responder?','What if the assistant doesn’t know the answer?'),t('Pasa el chat a la persona que tú elijas con el historial de la conversación. Antes de empezar, acordamos qué consultas deben ir directamente a tu equipo.','It passes the chat and its history to a person you choose. Before launch, we agree on which questions should go straight to your team.')],
    [t('¿El asistente confirma las citas de mi clínica?','Will it confirm bookings at my clinic?'),t('Para clínicas, recibe el día y la hora que prefiere el paciente. Recepción comprueba la agenda y confirma la cita. En otros sectores se puede configurar la reserva directa.','For clinics, the assistant collects the preferred time and date. Reception checks availability and confirms. Direct booking can be configured for other industries.')],
    [t('¿Hay una mensualidad obligatoria?','Is there a required monthly fee?'),t('Para el asistente solo, pagas una vez por la configuración. Los ajustes de US$39 al mes son opcionales. El plan con página web incluye una cuota de US$49 al mes. El consumo del agente se paga aparte a Meta.','For the assistant alone, you pay a one-time setup fee. Updates at US$39 a month are optional. The website plan includes a US$49 monthly fee. You pay usage charges separately to Meta.')],
    [t('¿Cómo se manejan los datos de mis clientes?','How is customer information handled?'),t('Antes de conectar tus herramientas acordamos qué información necesita el asistente y quién puede consultarla. Para una demostración, usa ejemplos ficticios y evita compartir datos personales o de pacientes.','Before connecting your tools, we agree on what data the assistant needs and who can access it. Use fictional examples for a demo and avoid sharing personal or patient information.')],
    [t('¿Qué cubre la garantía de 30 días?','What does the 30-day guarantee cover?'),t('Si el asistente no responde bien durante los primeros 30 días, te devolvemos el importe de su configuración. La garantía no incluye el diseño de la web ni los pagos a Meta.','If the assistant doesn’t respond properly in the first 30 days, we refund its setup fee. Website design and payments to Meta are excluded.')]
  ]
  const metrics=[
    [t('Respuesta','Response'),t('Tiempo medio de respuesta','Average response time'),'180 min','42 s',100,0.389],
    [t('Contactos','Leads'),t('Contactos calificados por semana','Qualified leads per week'),'14','33',42.42,100],
    [t('Visitas','Visits'),t('Visitas inmobiliarias por semana','Property viewings per week'),'12–15','28–34',44.12,100]
  ]
  return {sectors,services,movies,steps,process,questions,metrics}
}
