import {catalog} from './solutions.mjs'
import {ids, resultIds, url} from './routes.mjs'
import {extras} from './extras.mjs'
import icons from './icons.json'
import {content} from './copy.mjs'
import {CONTACT_EMAIL, SALES_PHONE, SALES_WHATSAPP, CALENDLY, DEFAULT_CALENDLY, whatsappLink} from '@/lib/sales'

// Templates are rendered on the server from local copy and fixed, reviewed icons.
// Escape configurable public settings before inserting them into HTML.
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const icon=(name, extra='')=>{
  if (!icons[name]) throw Error('Missing icon '+name)
  return `<svg aria-hidden="true" class="i ${extra}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
}
const wa='<img class="wa" src="/marketing/whatsapp.svg" alt="" width="22" height="22">'
const calendar=escape(CALENDLY.replace(/\/$/,'')===DEFAULT_CALENDLY ? DEFAULT_CALENDLY+'/30min' : CALENDLY)
const external='target="_blank" rel="noopener noreferrer"'
const mark='<img src="/marketing/mark.svg" alt="" width="36" height="36">Avenza'
const play=icon('Play','solid')
const mail=escape(CONTACT_EMAIL)
export const documents=new Map()
for (const lang of ['es','en']) {
  const en=lang==='en'
  const t=(es,eng)=>en?eng:es
  const {sectors,services,movies,steps,process,questions,metrics}=content(t)
  const links=[
    ['process',t('Cómo funciona','How it works')],['results',t('Resultados','Results')],['pricing',t('Precios','Pricing')],
    ['blog','Blog'],['contact',t('Contacto','Contact')]
  ]
  const chatURL=msg=>whatsappLink(msg||t('Hola, Adrian. Vi avenza.io y quiero saber cómo funcionaría el asistente de WhatsApp en mi negocio.','Hi Adrian, I saw avenza.io and would like to know how the WhatsApp assistant could work for my business.'))
  const chat=(label=t('Hablar por WhatsApp','Chat on WhatsApp'),msg,cls='primary')=>`<a class="btn ${cls}" href="${chatURL(msg)}" ${external}>${wa}${label}</a>`
  const book=(short=false,style='primary')=>`<a class="btn ${style}" href="${calendar}" ${external}>${icon('CalendarDays')}${short?t('Agendar llamada','Book a call'):t('Agendar llamada de 30 min','Book a 30-minute call')}</a>`
  const messages=(msgs,time)=>msgs.map((m,i)=>`<div class="bubble ${i%2?'in':'out'}">${m}<span class="stamp">${time[i]}${i%2?'':icon('CheckCheck')}</span></div>`).join('')
  const examplePhone=`<div class="illustration" role="img" aria-label="${t('Ejemplo de WhatsApp. A las 21:47, con la clínica cerrada, el asistente recibe una solicitud para el sábado a las diez de la mañana.','Sample WhatsApp conversation. At 9:47 PM, with the clinic closed, the assistant takes a request for Saturday at 10 AM.')}">
  <div class="device" aria-hidden="true"><div class="edge"></div><div class="screen">
    <div class="status"><b>${t('21:48','9:48')}</b><span class="island"></span><svg width="70" height="16" viewBox="0 0 70 16" fill="currentColor"><rect x="0" y="9" width="3.6" height="5" rx=".7"/><rect x="5" y="7" width="3.6" height="7" rx=".7"/><rect x="10" y="4" width="3.6" height="10" rx=".7"/><rect x="15" y="1.8" width="3.6" height="12.2" rx=".7"/><path d="M22 5a13.8 13.8 0 0 1 19 0l-2 2a11 11 0 0 0-15 0zm3.3 3.3a9 9 0 0 1 12.4 0l-2 2a6 6 0 0 0-8.4 0zm3.2 3.3a4.4 4.4 0 0 1 6 0l-3 3z"/><rect x="45" y="2" width="22" height="12" rx="3" stroke="currentColor" stroke-opacity=".5" fill="none"/><rect x="46.6" y="3.6" width="18.8" height="8.8" rx="1.9"/><path d="M68.5 6q3 2 0 4Z"/></svg></div>
    <div class="chat-head">${icon('ChevronLeft')}<div class="tooth"><svg viewBox="0 0 28 28" width="27" height="27"><path fill="white" d="M14 5C5 0 1 7 5 14c2.3 4 1 11.4 5.3 10 2.2-.7 1-7.6 3.7-7.6s1.5 7 3.7 7.7c4.3 1.3 3-6.1 5.3-10C27 7 23 0 14 5Z"/></svg></div><div class="contact-name"><b>${t('Clínica Sonrisa','Smile Dental')}</b><small>${t('en línea','online')}</small></div>${icon('Video')}${icon('Phone')}</div>
    <div class="wallpaper"><span class="today">${t('Cerrado. Abrimos a las 8:00.','Closed. We open at 8 AM.')}</span>
    ${messages(sectors[0].chat,t(['21:47','21:47','21:48','21:48'],['9:47 PM','9:47 PM','9:48 PM','9:48 PM']))}</div>
    <div class="composer">${icon('Plus')}<span></span>${icon('Camera')}${icon('Mic')}</div>
  </div></div>
  </div>`
  const title=t('Avenza | Asistentes de IA para WhatsApp Business','Avenza | AI assistants for WhatsApp Business')
  const summary=t('Tu asistente de IA responde preguntas, recibe solicitudes de cita y avisa a tu equipo cuando hace falta.','Your AI assistant answers questions, takes appointment requests and brings in your team when needed.')
  const {examples,analysis,articles,demos}=extras(t)
  const file=id=>url(id,lang)
  const demo=(id,label,cls='secondary')=>`<a class="btn ${cls}" href="${file(id)}" data-demo="${id}">${play}${label}</a>`
  const link=(id,label,cls='primary')=>`<a class="btn ${cls}" href="${file(id)}">${label}</a>`
  const navLinks=[['solutions',t('Soluciones','Solutions')],...links]
  const navlink=([id,label],active)=>`<a href="${file(id)}" ${id===active?'aria-current="page"':''}>${label}</a>`
  const tabs=(title,items,current,cls)=>`<div class="tabs ${cls}" role="navigation" aria-label="${title}">${items.map(item=>navlink(item,current)).join('')}</div>`
  const h1=html=>html.replace('<h2>','<h1>').replace('</h2>','</h1>')
  const pages=new Set()
  function render(id,label,main,description='',active=id){
    if(pages.has(id))throw Error('Duplicate page '+id)
    pages.add(id)
    const isHome=id==='home'
    const pageTitle=isHome?title:label+' | Avenza'
    const desc=(description||label).replace(/<[^>]+>/g,'')
    const html=`<a class="skip" href="#main">${t('Saltar al contenido','Skip to content')}</a>
<header><div class="wrap navrow">
  <a class="brand" href="${file('home')}" aria-label="${t('Avenza, inicio','Avenza home')}">${mark}</a>
  <nav id="nav" aria-label="${t('Principal','Main')}">
    ${navLinks.map(item=>navlink(item,active)).join('')}
    <div class="mobile-book">${book()}</div>
  </nav>
  <div class="actions">
    <div class="drop"><button class="trigger language" aria-label="${t('Idioma, español','Language, English')}" aria-expanded="false" aria-controls="languages">${icon('Globe')}${lang.toUpperCase()}${icon('ChevronDown')}</button>
      <div class="dropdown" id="languages" hidden>
        <a href="${url(id,'es')}" lang="es" hreflang="es" ${en?'':'aria-current="page"'}>Español${!en?icon('Check'):''}</a>
        <a href="${url(id,'en')}" lang="en" hreflang="en" ${en?'aria-current="page"':''}>English${en?icon('Check'):''}</a>
      </div>
    </div>
    ${book(true)}
    <button class="iconbtn menu" aria-label="${t('Menú','Menu')}" aria-expanded="false" aria-controls="nav">${icon('Menu')}${icon('X')}</button>
  </div>
</div></header>
<main id="main">${main}</main>
<footer><div class="wrap"><div class="foot">
  <a class="brand" href="${file('home')}">${mark}</a>
  <div><strong>Avenza</strong>${navLinks.map(item=>navlink(item,'')).join('')}</div>
  <div><strong>${t('Por sector','Industries')}</strong>${sectors.map((s,i)=>navlink(['sector'+i,s.name])).join('')}</div>
  <div><strong>${t('Recursos','Resources')}</strong>${navlink(['faq',t('Preguntas frecuentes','Common questions')])}
  ${process.env.PORTAL_DATABASE_URL ? `<a href="/dashboard">${t('Portal de clientes','Customer login')}</a>` : ''}
  ${navlink([en?'chat':'clinic',t('Videos de demostración','Video demos')])}
  <a href="/${t('miami/agente-ia-whatsapp','en/miami/whatsapp-ai-agent')}" ${external}>Avenza Miami</a>
  <a href="${t('/ecuador/agente-ia-whatsapp','/en/ecuador/whatsapp-ai-agent')}" ${external}>Avenza Ecuador</a>
  <a href="${t('/estados-unidos','/en/us')}">${t('Avenza en EE. UU.','Avenza in the US')}</a>
  <button type="button" id="assistant-launcher" aria-expanded="false">${t('Abrir chat','Open chat')}</button>
  <a href="${t('/clinicas','/en/ecuador/clinics')}" ${external}>${t('Guía para clínicas','Clinic guide')}</a></div>
</div>
<div class="legal"><span>© 2026 Digital Drive Solutions LLC</span>
<a href="${t('/privacidad','/en/privacy')}" ${external}>${t('Privacidad','Privacy')}</a>
<a href="${t('/eliminacion-datos','/en/data-deletion')}" ${external}>${t('Eliminación de datos','Data deletion')}</a>
</div></div></footer>`
    documents.set(file(id),{id,title:pageTitle,description:desc,esPath:url(id,'es'),lang,html,className:`${isHome?'home':'subpage'} page-${id}`})
  }
  const sectorTitle=t('Soluciones por sector','Solutions by industry')
  const overnight=`<ol class="requests">
   ${sectors.map((s,i)=>`<li><a href="${file('sector'+i)}">
     <time>${s.night.time}</time>
     <div><h3>${s.name}</h3><p class="asked">${t('«','“')}${s.night.asked}${t('»','”')}</p></div>
     <div class="ready"><b>${s.night.request}</b><span>${s.night.next}</span></div>
   </a></li>`).join('')}
  </ol>`
  const closing=`<section class="closing"><div class="wrap"><h2>${t('Hablemos de <em>tu negocio.</em>','Let’s talk about <em>your business.</em>')}</h2>
    <div class="ctas">${chat()}${link('contact',t('Ver contacto','Get in touch'),'secondary')}</div></div></section>`
  const more=(current = -1)=>`<div class="wrap related"><h2>${t('Explora otras <em>soluciones.</em>','Explore more <em>solutions.</em>')}</h2>
    <div>${services.flatMap((s,i)=>i===current?[]:[`<a href="${file('service'+i)}">${icon(s.icon)}${s.name}</a>`]).join('')}</div></div>`

  // The one-minute film is in Spanish only. Its links open the dialog (Controls.tsx) and fall back to the file.
  const film='/media/avenza-demo.mp4'
  const hero=`<section class="hero" id="agentes"><div class="wrap hero-inner">
  <div class="intro">
    <h1>${t('Tu WhatsApp <br>responde incluso <br><em>cuando cierras.</em>','Your WhatsApp <br>keeps answering <br><em>after hours.</em>')}</h1>
    <p>${summary}</p>
    <div class="ctas">${chat()}${en?demo('chat','Watch the 14-second demo','on-night'):`<a class="btn on-night" href="${film}" data-film>${play}Ver demo de 1 minuto</a>`}</div>
    <p class="offer">${t('Configuración desde US$149, con garantía de 30 días.','Setup from US$149, with a 30-day guarantee.')}</p>
  </div>
  ${en?examplePhone:`<div class="phone-demo">${examplePhone}<a class="film-play" href="${film}" data-film aria-label="Ver demo de 1 minuto">${play}</a></div>`}
</div></section>${en?'':`
<dialog class="film" id="film" aria-label="Demo de Avenza">
  <button type="button" class="iconbtn" aria-label="Cerrar video">${icon('X')}</button>
  <video src="${film}" poster="/media/avenza-demo-poster.jpg" width="720" height="1280" preload="none" controls playsinline aria-label="Demostración simulada: una clínica en Quito pregunta de noche por WhatsApp, el agente de IA responde y Adrian continúa el chat al día siguiente."></video>
</dialog>`}`
  const processPage=`<section class="wrap process-intro">
  <div><h1>${t('Tu asistente,<br><em>paso a paso.</em>','From the first call<br>to <em>your first chat.</em>')}</h1>
  <p>${t('Primero entendemos qué te preguntan tus clientes. Después configuramos el asistente con tu información y lo probamos contigo. No lo activamos hasta que apruebes las respuestas.','First we learn what your customers ask. Then we set up the assistant with your information and test it with you. We don’t activate it until you approve the answers.')}</p>
  <div class="ctas">${book()}${chat(undefined,undefined,'secondary')}</div></div>
  <div class="photo"><img src="/marketing/customer.webp" width="800" height="1200" alt="${t('Una clienta escribe desde su teléfono','A customer typing on her phone')}">
    ${demo('agents',t('Ver al equipo en acción','See the team in action'))}</div>
</section>
<section class="wrap timeline" aria-labelledby="timeline-title">
  <h2 id="timeline-title">${t('De la llamada al primer mes','From the call to the first month')}</h2>
  <ol>${steps.map(([title,body],i)=>`<li><p class="when">${process.when[i]}</p>
    <div><h3>${title}</h3><p>${body}</p></div>
    <div class="yours"><h4>${t('Tu parte','Your part')}</h4><p>${process.yours[i]}</p></div></li>`).join('')}</ol>
</section>
<section class="prepare" aria-labelledby="prepare-title"><div class="wrap">
  <div class="prepare-head"><h2 id="prepare-title">${t('Qué preparar antes de empezar','What to prepare before we start')}</h2>
  <p>${t('Puedes traer solo lo que tengas a la llamada. Las 48 horas empiezan cuando recibimos la información completa y el acceso acordado.','Bring whatever you have to the call. The 48 hours start once we receive all the information and the agreed access.')}</p></div>
  <dl>${process.prepare.map(([name,body])=>`<div><dt>${name}</dt><dd>${body}</dd></div>`).join('')}</dl>
  <p class="privacy-note">${icon('ShieldCheck')}<span>${t('Para las pruebas usamos ejemplos ficticios. No envíes datos personales de tus clientes o pacientes.','We test with fictional examples. Don’t send personal information about your customers or patients.')}</span></p>
</div></section>
<section class="wrap inside" aria-labelledby="inside-title">
  <div class="inside-head"><h2 id="inside-title">${t('Qué pasa dentro de una conversación','What happens inside a conversation')}</h2>
  <p>${t('Una clienta escribe a una tienda que conectó su inventario. Este es un ejemplo ilustrativo con datos ficticios.','A customer writes to a store that connected its inventory. This is an illustrative example with fictional data.')}</p></div>
  <ol>${sectors[2].chat.map((message,i)=>`<li><div class="wallpaper"><div class="bubble ${i%2?'in':'out'}">${message}</div></div>
    <div><h3>${process.notes[i][0]}</h3><p>${process.notes[i][1]}</p></div></li>`).join('')}</ol>
</section>
<section class="wrap pad faq process-faq">
  <div><h2>${t('Antes de decidir','Before you decide')}</h2>
  <p><a class="detail-link" href="${file('faq')}">${t('Ver todas las preguntas','See all questions')}</a></p></div>
  <div>${[0,1,3,4].map(i=>questions[i]).map(([q,a])=>`<details><summary>${q}${icon('Plus')}</summary><p>${a}</p></details>`).join('')}</div>
</section>
`
  const pricing=`<section id="pricing" class="wrap pad">
  <div class="center"><p class="kicker">${t('Precios en USD','Pricing in USD')}</p>
  <h2>${t('Elige cómo <em>empezar.</em>','Choose how to <em>start.</em>')}</h2>
  <p>${t('Tu agente de Meta queda listo en 48 horas tras recibir tus datos y el acceso acordado.','Your Meta agent is ready within 48 hours of receiving your information and the agreed access.')}</p></div>
  <div class="prices">
  <div><h3>${t('Asistente de WhatsApp','WhatsApp assistant')}</h3>
  <p class="amount"><b>$149</b> ${t('pago único','one time')}</p>
  <p>${t('Precio de lanzamiento para los primeros 10 clientes. Luego, $199.','Launch rate for the first 10 customers. Then $199.')}</p>
  <ul>${[t('Configuración en WhatsApp Business','WhatsApp Business setup'),t('Tu catálogo, horarios y preguntas frecuentes','Your catalog, hours and frequently asked questions'),t('Traspaso de conversaciones a tu equipo','Conversation handoff to your team'),t('Ajustes opcionales por $39 al mes','Optional updates for $39 per month')].map(x=>`<li>${icon('Check')}${x}</li>`).join('')}</ul>
  ${chat(t('Consultar disponibilidad','Check availability'), t('Hola, Adrian. ¿Sigue disponible la configuración de WhatsApp por US$149? Quisiera verificar si mi cuenta es compatible.','Hi Adrian, is the US$149 WhatsApp setup still available? I’d like to check my account eligibility.'))}</div>
  <div><h3>${t('Página web + asistente','Website + assistant')}</h3>
  <p class="amount"><b>$399</b> + ${t('$49 al mes','$49 per month')}</p>
  <p>${t('Para negocios que también necesitan una página web nueva o rediseñada.','For businesses that also need a new or redesigned website.')}</p>
  <ul>${[t('Diseño adaptado al móvil','Mobile-friendly design'),t('Maqueta para revisar antes de publicar','Mockup for approval before publishing'),t('Asistente de WhatsApp configurado','WhatsApp assistant setup'),t('Ajustes mensuales incluidos','Monthly updates included')].map(x=>`<li>${icon('Check')}${x}</li>`).join('')}</ul>
  ${chat(t('Consultar por web y asistente','Ask about a website'),t('Hola, Adrian. Quiero conocer el plan de página web y asistente por US$399 más US$49 al mes.','Hi Adrian, I’d like to discuss the US$399 website and assistant plan with US$49 monthly updates.'))}</div></div>
  <div class="terms">${icon('ShieldCheck')}<p>${t('<b>Garantía de 30 días.</b> Si el agente no responde bien, te devolvemos el importe de la configuración del agente. La página web queda fuera de la garantía. El uso del agente se paga directamente a Meta.','<b>30-day guarantee.</b> If your agent doesn’t respond properly, we refund the agent setup fee. The website is excluded. You pay Meta directly for agent usage.')}</p></div>
</section>
`
  const faq=`<section class="wrap pad faq" id="faq">
  <h2>${t('Preguntas <em>frecuentes.</em>','Common <em>questions.</em>')}</h2>
  <div>${questions.map(([q,a])=>`<details><summary>${q}${icon('Plus')}</summary><p>${a}</p></details>`).join('')}</div>
</section>
`
  const contact=`<section id="contact">
  <div class="wrap pad"><img class="founder" src="/marketing/adrian.webp" alt="Adrian Perez" width="94" height="94" fetchpriority="low" loading="lazy">
  <h2>${t('Habla con <em>Adrian.</em>','Talk to <em>Adrian.</em>')}</h2>
  <p>${t('Cuéntale al fundador de Avenza qué te preguntan más por WhatsApp. En una llamada de 30 minutos puedes revisar un ejemplo, hablar de tu cuenta y comparar opciones de configuración.','Tell Avenza’s founder what customers ask you most on WhatsApp. On a 30-minute call, you can review an example, discuss your account and compare setup options.')}</p>
  <div class="ctas">${chat()}${book(false,'secondary')}</div>
  <div class="direct"><a href="${SALES_WHATSAPP}" ${external}>${SALES_PHONE}</a><a href="mailto:${mail}">${mail}</a></div>
  </div>
</section>
`
  render('home',title,hero+`
   <section class="opening" aria-labelledby="opening-title"><div class="wrap">
     <div class="opening-head">
       <h2 id="opening-title">${t('Abres a las 8:00. Las solicitudes ya te esperan.','You open at 8. The requests are already waiting.')}</h2>
       <p>${t('El asistente atiende la conversación y tu equipo recibe el pedido con todo el historial. Así se ve una noche en cuatro negocios distintos.','The assistant handles the conversation and your team gets the request with its full history. Here is one night at four different businesses.')}</p>
     </div>
     ${overnight}
     <p class="requests-note">${t('Ejemplos ilustrativos con datos ficticios.','Illustrative examples with fictional data.')} <a href="${file('solutions')}">${t('Ver todas las soluciones','Explore all solutions')}</a></p>
     <div class="connects">
       <h3>${t('Se conecta con las herramientas que ya usas','Works with the tools you already use')}</h3>
       <ul>
         <li>${wa}WhatsApp</li>
         <li><img src="/marketing/googlecalendar.svg" width="28" height="28" alt="">Google Calendar</li>
         <li><img src="/marketing/hubspot.svg" alt="HubSpot" width="96" height="28"></li>
         <li><img src="/marketing/salesforce.svg" alt="Salesforce" width="63" height="44"></li>
       </ul>
     </div>
   </div></section>
   <section class="setup" aria-labelledby="setup-title"><div class="wrap setup-grid">
     <div class="setup-offer">
       <h2 id="setup-title">${t('Listo para atender en 48 horas.','Ready to help in 48 hours.')}</h2>
       <p>${t('El plazo empieza cuando recibimos tus datos y el acceso acordado.','The clock starts once we receive your information and the agreed access.')}</p>
       <p class="price"><b>US$149</b> ${t('pago único','one time')}</p>
       <p>${t('Precio de lanzamiento para los primeros 10 clientes. Luego, US$199. Si el asistente no responde bien durante los primeros 30 días, te devolvemos el importe de su configuración. El consumo se paga aparte a Meta.','Launch rate for the first 10 customers. Then US$199. If the assistant doesn’t respond properly in the first 30 days, we refund its setup fee. You pay usage separately to Meta.')}</p>
       ${link('pricing',t('Ver precios','View pricing'))}
     </div>
     <ol class="setup-steps">${steps.map(([name,body])=>`<li><h3>${name}</h3><p>${body}</p></li>`).join('')}</ol>
   </div></section>
   <section class="morning" aria-labelledby="morning-title"><div class="wrap morning-grid">
     <img src="/marketing/adrian.webp" alt="${t('Adrian Perez, fundador de Avenza','Adrian Perez, founder of Avenza')}" width="1152" height="1728" loading="lazy" decoding="async">
     <div><h2 id="morning-title">${t('Habla con Adrian.','Talk to Adrian.')}</h2>
     <p>${t('Cuéntale al fundador de Avenza qué te preguntan más por WhatsApp. En una llamada de 30 minutos puedes revisar un ejemplo, hablar de tu cuenta y comparar opciones de configuración.','Tell Avenza’s founder what customers ask you most on WhatsApp. On a 30-minute call, you can review an example, discuss your account and compare setup options.')}</p>
     <div class="ctas">${chat()}${book(false,'secondary')}</div></div>
   </div></section>`,summary)

  const showcase=catalog({lang,t,file,calendar,external,chat})
  render('solutions',showcase.title,showcase.body,showcase.summary)
  const emailCopy=[
    [t('Confirma por correo que recibiste la solicitud de cita.','Acknowledge the appointment request by email.'),
     t('El paciente recibe la fecha y la hora que pidió por WhatsApp. El correo explica que recepción aún debe revisar la agenda y confirmar el turno.','The email repeats the date and time requested on WhatsApp. The patient knows the front desk still needs to check the calendar and confirm.')],
    [t('Propón una hora de visita por correo.','Send a proposed viewing time by email.'),
     t('Después de la conversación por WhatsApp, envía al comprador la propiedad y el horario propuesto. El comprador puede reservar la hora o pedir otra respondiendo al correo.','After a WhatsApp inquiry, send the buyer the property and a suggested time. A reply can reserve that slot or request a different one.')],
    [t('Avisa al cliente cuando pueda retirar su pedido.','Let shoppers know when their item is ready.'),
     t('El primer correo indica qué producto, talla y sucursal eligió el cliente. Cuando la tienda compruebe las existencias, podrá enviar el aviso de retiro.','Acknowledge the item, size and store in the first email. Once staff verify stock, they can send a pickup notice so the shopper knows when to come in.')],
    [t('Confirma la prueba de manejo por correo.','Confirm a test drive by email.'),
     t('Después de agendar por WhatsApp, envía el modelo, la hora y el punto de encuentro. Si el cliente responde para cambiar la cita, el asesor puede retomarla.','After a WhatsApp booking, send the driver the model, time and meeting point. The sales advisor can follow up if the driver replies to reschedule.')]
  ]
  const industryTopics=[t('WhatsApp para clínicas','WhatsApp for clinics'),t('WhatsApp para inmobiliarias','WhatsApp for real estate'),t('WhatsApp para tiendas','WhatsApp for retail'),t('WhatsApp para concesionarios','WhatsApp for dealerships')]
  for(const [i,s] of sectors.entries())for(const email of [false,true]){
   const id=(email?'email':'sector')+i
   const channel=email?t('Correo','Email'):'WhatsApp'
   const channels=[['sector'+i,wa+'WhatsApp'],['email'+i,icon('Mail')+t('Correo','Email')]]
   const relatedSectors=sectors.map((sector,n)=>[(email?'email':'sector')+n,icon(sector.icon)+sector.name])
   render(id,s.name+' · '+channel,`
     <section class="examples pad"><div class="wrap">
     <div class="center"><p class="kicker"><a href="${file('solutions')}">${sectorTitle}</a></p></div>
     ${tabs(sectorTitle,relatedSectors,id,'sectors')}
     <div id="example" class="split-layout">
       <div class="sector-text">
        <p class="sector-topic">${email?t('Correo · ','Email · ')+s.name:industryTopics[i]}</p>
        <h1>${email?emailCopy[i][0]:s.title}</h1><p>${email?emailCopy[i][1]:s.body}</p>
        ${chat(s.cta,s.msg)}<br>
        ${demo(s.movie,s.watch,'text-btn')}
       </div>
       <div class="sample">${tabs(t('Canal','Channel'),channels,id,'channels')}
        ${email?`<div class="email"><div>${icon('MailCheck')}<b>${s.subject}</b></div><p>${s.email}</p><p>${t('Un saludo,','Best,')}<br>${s.team}</p></div>`:`<div class="wallpaper">${messages(s.chat,['9:40','9:40','9:41','9:41'])}</div>`}
        <small>${t('Ejemplo ilustrativo · Datos ficticios','Illustrative example · Fictional data')}</small>
       </div>
     </div></div></section>`+more(),s.body,'solutions')
  }
  const serviceHeadings=[
    t('Atención por WhatsApp y correo con IA','AI support for WhatsApp and email'),
    t('Diseño web con chat y WhatsApp','Website design with WhatsApp chat'),
    t('Captación de clientes con IA','AI lead generation for WhatsApp'),
    t('Consultas de inventario por WhatsApp','WhatsApp inventory checks'),
    t('WhatsApp y correo en tu CRM','WhatsApp and email in your CRM'),
    t('Automatización para varias sedes','Automation for multiple locations')
  ]
  const serviceLinks=[
    ['sector0',t('Ver cómo recibe citas una clínica','See how a clinic takes requests')],
    ['pricing',t('Comparar los planes de sitio web','Compare website plans')],
    ['leads',t('Medir los contactos calificados','Measure qualified leads')],
    ['sector2',t('Ver una consulta de existencias','See a stock inquiry')],
    ['email3',t('Ver el seguimiento de una prueba de manejo','See a test drive follow-up')],
    ['process',t('Cómo se configura el asistente','How assistant setup works')]
  ]
  services.forEach((s,i)=>{
   const [industry,example,integrations]=examples[i]
   render('service'+i,s.name,`<section class="examples pad"><div class="wrap split-layout service-detail">
    <div><p class="kicker"><a href="${file('solutions')}">${t('Soluciones','Solutions')}</a></p>
    <h1>${serviceHeadings[i]}</h1><p>${s.body}</p>
    <div class="ctas">${chat(undefined,t('Hola, Adrian. Me interesa este servicio de Avenza. ','Hi Adrian, I am interested in this Avenza service. ')+s.name+'.')}${book(true,'secondary')}</div></div>
    <div class="case">${icon(s.icon)}<p class="kicker">${t('Ejemplo','Example')}</p><h2>${industry}</h2><p>${example}</p>
    <ul>${integrations.map(item=>`<li>${icon('Check')}${item}</li>`).join('')}</ul>
    <a class="next-link" href="${file(serviceLinks[i][0])}">${serviceLinks[i][1]}</a></div>
   </div></section>`+more(i),s.body,'solutions')
  })
  render('process',links[0][1],processPage+closing,steps[0][1])
  const measure=[
    [t('Cómo calcular el tiempo medio de respuesta','How to calculate average first response time'),
     t('Suma la espera de cada cliente hasta la primera respuesta útil y divide entre el número de conversaciones. Si tres personas esperan 20, 40 y 66 segundos, el promedio es 42 segundos. Cuenta por separado los mensajes sin respuesta.','Add the wait for each first useful reply and divide by the number of conversations. If three customers wait 20, 40 and 66 seconds, the average is 42 seconds. Count unanswered inquiries separately.')],
    [t('Qué cuenta como contacto calificado','What counts as a qualified lead?'),
     t('Acuerda con ventas qué datos necesita para llamar. Por ejemplo, si 33 de 100 consultas indican presupuesto, necesidad y plazo, la tasa de calificación es del 33 %. Cuenta una sola vez a quien escribe por WhatsApp y por correo.','Agree on the details sales needs for a call. If 33 of 100 inquiries include a budget, a need and a time frame, the qualification rate is 33%. Count someone who contacts you by email and WhatsApp only once.')],
    [t('De la consulta a la visita','From inquiry to property viewing'),
     t('Divide las reservas entre las consultas de la misma semana. Si 30 de 100 personas reservan, la tasa es del 30 %. Si cinco cancelan y las demás asisten, solo el 25 % de las consultas termina en una visita.','Divide bookings by inquiries from the same week. If 30 of 100 people book a tour, the booking rate is 30%. If five cancel and everyone else attends, 25% of inquiries result in a completed viewing.')]
  ]
  metrics.forEach(([name,label,before,after,a,b],i)=>{
    const id=resultIds[i]
    const [heading,copy]=analysis[i]
    render(id,links[1][1]+' · '+name,`<section id="results" class="pad"><div class="wrap split-layout">
    <div><p class="kicker">${t('Resultados del primer mes','First-month results')}</p>
    <h1>${heading}</h1><p>${copy}</p>
    ${demo('chat',t('Ver cómo se agenda una visita','Watch a viewing get booked')+' <span>· 14 s</span>','light')}</div>
    <div class="report">
    ${tabs(t('Métrica','Metric'),metrics.map((m,n)=>[resultIds[n],m[0]]),id,'metrics')}
    <div id="chart"><h2>${label}</h2>
      <p>${t('Antes','Before')}<b>${before}</b></p><div class="bar" style="--amount:${a}%"></div>
      <p>${t('Con Avenza','With Avenza')}<b>${after}</b></p><div class="bar highlight" style="--amount:${b}%"></div>
    </div><small>${t('Cifras de ejemplo. No representan resultados de clientes.','Sample figures only. These are not customer results.')}</small>
    </div></div></section>
    <section class="wrap home-next pad"><div><h2>${measure[i][0]}</h2>
    <p>${measure[i][1]}</p></div>
    <div class="ctas">${book()}${link('pricing',t('Ver precios','Pricing'),'secondary')}</div></section>`,copy,'results')
  })
  render('pricing',links[2][1],h1(pricing).replaceAll('<h3>','<h2>').replaceAll('</h3>','</h2>')+faq,t('Compara el asistente de WhatsApp y el plan con diseño web.','Compare the WhatsApp assistant and website plans.'))
  render('faq',t('Preguntas frecuentes','Frequently asked questions'),h1(faq)+closing)
  render('contact',links[4][1],h1(contact),t('Contacta directamente a Adrian Perez, fundador de Avenza.','Contact Adrian Perez, founder of Avenza.'))
  const blog='/'+(en?'en/':'')+'blog'
  render('blog',t('El Diario de Avenza','The Avenza Journal'),`<section class="journal pad"><div class="wrap">
    <div class="center"><p class="kicker">${t('Guías para tu negocio','Business guides')}</p>
    <h1>${t('El Diario de <em>Avenza.</em>','The Avenza <em>Journal.</em>')}</h1>
    <p>${t('Qué tener en cuenta antes de automatizar la atención por WhatsApp.','What to consider before automating your WhatsApp conversations.')}</p></div>
    <div class="service-list">${articles.map(([slug,title,body,symbol])=>`<a href="${blog}/${slug}" ${external}>${icon(symbol)}<h2>${title}</h2><p>${body}</p><span>${t('Leer guía','Read guide')}</span></a>`).join('')}</div>
    <div class="center"><a class="btn primary" href="${blog}/${t('archivo','archive')}" ${external}>${icon('BookOpen')}${t('Ver todas las publicaciones','Browse all articles')}</a></div>
  </div></section>`+closing,t('Guías sobre IA y WhatsApp Business.','AI and WhatsApp Business guides.'))
  movies.forEach(([id,label,source,description],i)=>{
    const heading=t('Demos de Avenza','Avenza demos')
    const items=movies.map(([key,text],j)=>[key,text+(!j&&en?' (ES)':'')])
    render(id,heading+' · '+label,`
      <section class="watch"><div class="wrap">
      ${tabs(heading,items,id,'movies')}
      <div class="clip ${i?'land':'portrait'}">
      <video preload="metadata" controls autoplay muted playsinline aria-label="${label}" poster="/media/${i?source+'-poster.jpg':'clinicas.png'}" aria-describedby="synopsis">
        <source src="/media/${source}.mp4" type="video/mp4">${i?`<source src="/media/${source}.webm" type="video/webm">`:''}
      </video>
      <div class="clipinfo"><p class="kicker">${label} · ${i?14:27} s</p><h1>${demos[i]}</h1>
      <p id="synopsis">${description}</p>
      <small>${i?'':t('Español · ','Spanish · ')}${t('Sin audio · Ejemplo ficticio','Silent · Fictional example')}</small>
      <div class="next">${!i?chat(t('Pedir demo de 10 min','Request a 10-min demo'),sectors[0].msg):book(true)}<a class="file" href="/media/${source}.mp4" ${external}>${t('Abrir video por separado','Open video separately')}</a></div></div>
      </div></div></section>`,description,'solutions')
  })
  for(const id of ids)if(!pages.has(id))throw Error('Missing '+id)
}
