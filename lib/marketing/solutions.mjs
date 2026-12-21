import copy from './solutions.json'
// The original page opens with websites. The separate service pages use a different order.
const records={
  websites: ['foto-equipo-laptop',1],
  omnicanal: ['customer',0],
  leads: ['foto-agente-inmobiliario',2],
  inventario: ['foto-tienda-mostrador',3],
  crm: ['foto-recepcion-clinica',4],
  custom: ['foto-equipo-manos',5]
}
export function catalog({lang,t,file,calendar,external,chat}){
  const data=copy[lang]
  const source=t('chat','chat-en')
  const sections=data.services.map((s,n)=>{
    const [image,index]=records[s.key]
    const featured=s.key==='omnicanal'
    const details=file('service'+index)
    const audience=s.audience.map((name,j)=>featured
      ? `<a href="${file('sector'+j)}">${name}</a>`
      : `<span>${name}</span>`).join('')
    return `<article class="offering${featured?' feature':''}" id="${s.key}" aria-labelledby="label-${s.key}">
      <div class="description">
        ${s.badge?`<span class="category">${s.badge}</span>`:''}
        <h2 id="label-${s.key}">${s.heading}</h2>
        ${s.copy.map((text,j)=>`<p class="${!j&&s.copy.length>1?'lead':''}">${text}</p>`).join('')}
        <h3>${s.labels[0]}</h3>
        <ul>${s.features.map(text=>`<li>${text}</li>`).join('')}</ul>
        ${audience?`<h3>${s.labels[1]}</h3><div class="audience tags">${audience}</div>`:''}
        ${s.tools.length?`<h3>${s.labels[2]}</h3><div class="tools tags">${s.tools.map(text=>`<span>${text}</span>`).join('')}</div>`:''}
        <div class="service-actions">
          <a class="btn ${featured?'light':'primary'}" href="${calendar}" ${external}>${s.cta}</a>
          <a class="detail-link" href="${details}" aria-label="${t('Ver ejemplo de','View an example of')} ${s.heading}">${t('Ver ejemplo','View example')}</a>
        </div>
      </div>
      <div class="service-photo"><img src="/marketing/${image}.webp" alt="${s.alt}" ${n?'loading="lazy"':'fetchpriority="high"'} decoding="async"></div>
    </article>`
  }).join('\n')
  return {
    title:data.title, summary:data.intro,
    body:`<div class="catalog">
      <div class="catalog-heading"><h1>${data.title}</h1><p>${data.intro}</p></div>
      ${sections}
      <section class="catalog-end">
        <h2>${t('Escríbele a Adrian por WhatsApp','Message Adrian on WhatsApp')}</h2>
        <p>${t('Cuéntale qué quieres mejorar en tu negocio. La configuración del agente cuesta desde US$149 e incluye una garantía de 30 días.','Tell Adrian what you’d like to improve in your business. Agent setup starts at US$149 and comes with a 30-day guarantee.')}</p>
        ${chat(t('Escríbenos por WhatsApp','Message us on WhatsApp'))}
        <video controls muted playsinline preload="none" poster="/media/${source}-poster.jpg" aria-label="${t('Ejemplo de una visita inmobiliaria agendada por WhatsApp','Sample property viewing booked over WhatsApp')}">
          <source src="/media/${source}.mp4" type="video/mp4">
          <source src="/media/${source}.webm" type="video/webm">
        </video>
        <a class="detail-link" href="${file('chat')}">${t('Ver demo con descripción','Watch demo with description')}</a>
      </section>
    </div>`
  }
}
