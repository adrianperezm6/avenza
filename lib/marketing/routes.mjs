// Each item has an actual document in both languages, including each secondary tab.
const pages = {
  home: ['', ''],
  solutions: ['soluciones','solutions'],
  process: ['como-funciona','how-it-works'],
  results: ['resultados','results'],
  leads: ['resultados-contactos','results-leads'],
  visits: ['resultados-visitas','results-visits'],
  pricing: ['precios','pricing'],
  blog: ['blog','blog'],
  contact: ['contacto','contact'],
  faq: ['preguntas-frecuentes','faq'],
  clinic: ['demo-clinica','clinic-demo'],
  chat: ['demo-ventas','sales-demo'],
  agents: ['demo-equipo','team-demo']
}
const businesses = [['ejemplo-clinicas','clinics'],['inmobiliarias','real-estate'],['tiendas','stores'],['autos','auto-dealers']]
const lines = [['atencion','messaging'],['paginas-web','websites'],['captacion','lead-generation'],['inventario','inventory'],['datos-crm','data-crm'],['a-medida','custom']]
for(const [i,slugs] of businesses.entries()){
  pages['sector'+i]=slugs
  pages['email'+i]=[slugs[0]+'-correo',slugs[1]+'-email']
}
for(const [i,slugs] of lines.entries())pages['service'+i]=slugs
export function url(id,language) {
  const paths=pages[id]
  if(!paths)throw Error('Unknown page '+id)
  if(language==='en')return paths[1]?'/en/'+paths[1]:'/en'
  return '/'+paths[0]
}
export const ids=Object.keys(pages)
export const resultIds=['results','leads','visits']
export const marketingPairs=ids.map(id=>[url(id,'es'),url(id,'en')])
