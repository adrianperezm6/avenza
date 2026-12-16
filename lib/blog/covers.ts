/** Imagen para compartir y para el marcado: semitono de puntos azules generado por post (1200x630). */
export const COVERS: Record<string, { src: string; alt: string }> = {
  "agente-ia-vs-chatbot": {
    "src": "/blog/og/agente-ia-vs-chatbot.png",
    "alt": "Patrón de puntos azules de semitono que forman un círculo sobre fondo de papel claro"
  },
  "api-whatsapp-business": {
    "src": "/blog/og/api-whatsapp-business.png",
    "alt": "Patrón de puntos azules de semitono que forman ondas sobre fondo de papel claro"
  },
  "bloqueo-numero-whatsapp-ia": {
    "src": "/blog/og/bloqueo-numero-whatsapp-ia.png",
    "alt": "Patrón de puntos azules de semitono que forman una franja diagonal sobre fondo de papel claro"
  },
  "dapta-levanta-6-millones-agentes-ia": {
    "src": "/blog/og/dapta-levanta-6-millones-agentes-ia.png",
    "alt": "Patrón de puntos azules de semitono que forman un anillo sobre fondo de papel claro"
  },
  "mistral-voxtral-3-agentes-de-voz": {
    "src": "/blog/og/mistral-voxtral-3-agentes-de-voz.png",
    "alt": "Patrón de puntos azules de semitono que forman un rombo sobre fondo de papel claro"
  },
  "tractian-serie-d-130-millones": {
    "src": "/blog/og/tractian-serie-d-130-millones.png",
    "alt": "Patrón de puntos azules de semitono que forman dos círculos sobre fondo de papel claro"
  },
  "matria-alice-agentes-ia-salud": {
    "src": "/blog/og/matria-alice-agentes-ia-salud.png",
    "alt": "Patrón de puntos azules de semitono que forman barras verticales sobre fondo de papel claro"
  },
  "crusoe-paraguay-itaipu-nube-ia": {
    "src": "/blog/og/crusoe-paraguay-itaipu-nube-ia.png",
    "alt": "Patrón de puntos azules de semitono que forman una espiral sobre fondo de papel claro"
  },
  "inversion-startups-america-latina-q3-2026": {
    "src": "/blog/og/inversion-startups-america-latina-q3-2026.png",
    "alt": "Patrón de puntos azules de semitono que forman un cuadrado sobre fondo de papel claro"
  },
  "revi-recauda-8-millones-reales-whatsapp-ia": {
    "src": "/blog/og/revi-recauda-8-millones-reales-whatsapp-ia.png",
    "alt": "Patrón de puntos azules de semitono que forman un globo de chat sobre fondo de papel claro"
  },
  "itau-compra-neospace-modelos-ia": {
    "src": "/blog/og/itau-compra-neospace-modelos-ia.png",
    "alt": "Fachada de un banco con una red de nodos de datos"
  },
  "celes-levanta-5-millones-ia-abastecimiento-retail": {
    "src": "/blog/og/celes-levanta-5-millones-ia-abastecimiento-retail.png",
    "alt": "Anaquel de tienda con cajas conectadas por líneas de datos"
  },
  "palomma-levanta-14-millones-agentes-ia-arriendo": {
    "src": "/blog/og/palomma-levanta-14-millones-agentes-ia-arriendo.png",
    "alt": "Casa con un globo de chat, dibujada con puntos azules"
  },
  "avra-levanta-6-millones-modelo-ia-credito-fraude": {
    "src": "/blog/og/avra-levanta-6-millones-modelo-ia-credito-fraude.png",
    "alt": "Red de nodos conectados, dibujada con puntos azules"
  },
  "google-agente-gemini-companias-minis": {
    "src": "/blog/og/google-agente-gemini-companias-minis.png",
    "alt": "Un agente conectado a un correo, un chat y un documento, con dos minis, dibujado con puntos azules"
  }
};
export const coverUrl = (slug: string) => `https://avenza.io${COVERS[slug].src}`;
