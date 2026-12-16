import type { Dict } from "./i18n/es";

export const CALENDLY = "https://calendly.com/avenzawork";
export const CONTACT_EMAIL = "sales@easyconnectai.net";

const productMeta = [
  { id: "websites", highlighted: false, img: "/img/foto-equipo-laptop.webp", alt: { es: "Dos personas trabajan juntas frente a una laptop en una oficina pequeña", en: "Two people working together at a laptop in a small office" } },
  { id: "omnicanal", highlighted: true, img: "/img/foto-whatsapp-telefono.webp", alt: { es: "Mujer de perfil mirando hacia abajo, en blanco y negro", en: "Woman in profile looking down, in black and white" } },
  { id: "leads", highlighted: false, img: "/img/foto-agente-inmobiliario.webp", alt: { es: "Agente inmobiliaria muestra una vivienda a una pareja", en: "Real estate agent showing a home to a couple" } },
  { id: "inventario", highlighted: false, img: "/img/foto-tienda-mostrador.webp", alt: { es: "Dueña de una tienda de barrio junto al mostrador", en: "Shop owner at the counter of a neighborhood store" } },
  { id: "crm", highlighted: false, img: "/img/foto-recepcion-clinica.webp", alt: { es: "Pacientes en la recepción de una clínica", en: "Patients in a clinic reception" } },
  { id: "custom", highlighted: false, img: "/img/foto-equipo-manos.webp", alt: { es: "Manos de un equipo trabajando con laptops y notas", en: "A team's hands working with laptops and notes" } },
];

export function getProducts(d: Dict) {
  return d.products.map((p, i) => {
    const meta = productMeta[i];
    return { ...p, id: meta.id, highlighted: meta.highlighted, img: meta.img, alt: d.lang === "en" ? meta.alt.en : meta.alt.es };
  });
}
export type Product = ReturnType<typeof getProducts>[number];

export function getSteps(d: Dict) {
  return d.steps.map((s, i) => ({ n: String(i + 1), ...s }));
}

export const verticalIds = ["clinicas", "inmobiliarias", "tiendas", "autos"];
export function getVerticals(d: Dict) {
  return d.verticals.map((v, i) => ({
    id: verticalIds[i],
    label: v.label,
    chat: v.chat.map((t, k) => [k % 2 === 0 ? "c" : "a", t] as const),
  }));
}
