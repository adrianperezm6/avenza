// Convertido desde /workspace/avenza/blog/guia-2.md (borrador del CMO). Texto sin cambios.
import type { Post } from "../types";
const post: Post = {
  "slug": "api-whatsapp-business",
  "section": "Guías",
  "title": "API de WhatsApp Business: qué es y cómo conectar tu número sin perderlo",
  "dek": "La app de WhatsApp Business depende de una persona respondiendo a mano. La API es lo que permite que un agente de IA responda solo, a cualquier hora.",
  "date": "2026-10-31",
  "author": "Adrian Perez, fundador",
  "coverAlt": "Teléfono conectado a un asistente que responde mensajes",
  "coverBrief": "Ilustración editorial de un teléfono conectado por un cable a un pequeño robot que escribe mensajes, a dos tintas.",
  "sources": [
    {
      "title": "WhatsApp Business Platform (Meta)",
      "url": "https://business.whatsapp.com/products/business-platform"
    },
    {
      "title": "Onboarding WhatsApp Business app users / coexistencia (Meta for Developers)",
      "url": "https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users"
    }
  ],
  "body": "## Respuesta corta\n\nLa app de WhatsApp Business es un teléfono con una persona que responde a mano. La API de WhatsApp Business (la WhatsApp Business Platform de Meta, a través de la Cloud API) es lo que permite que un agente de IA responda automáticamente, las 24 horas.\n\n## App vs API\n\n| | App de WhatsApp Business | API (Cloud API de Meta) |\n|---|---|---|\n| Quién responde | Una persona, a mano | Un agente de IA, automáticamente |\n| Horario | Cuando alguien está con el teléfono | 24/7 |\n| Dónde vive | En un teléfono | En la plataforma de Meta |\n\n## ¿Puedo conservar mi número actual?\n\nSí. Con **coexistencia**, tu número sigue en la app y además se conecta a la API. Conservas tus chats y puedes seguir respondiendo desde el teléfono.\n\nSin coexistencia, un número que pasa a la API deja de funcionar en la app.\n\n## Cómo se conecta\n\nLa conexión se hace a través de un proveedor autorizado por Meta, sin escribir código:\n\n1. Inicias sesión con Facebook.\n2. Eliges tu cuenta de WhatsApp Business.\n3. Confirmas el número con un código.\n\n## Cuánto demora\n\nLa conexión toma minutos. Después, Meta revisa el nombre visible de tu cuenta, lo que puede tardar alrededor de un día o más, y puede pedir la verificación de tu compañía. Los tiempos dependen de Meta.\n\n## Preguntas frecuentes\n\n**¿Necesito saber programar?**\nNo. Inicias sesión con Facebook, eliges tu cuenta y confirmas el número con un código.\n\n**¿Pierdo mis chats?**\nCon coexistencia, no: el número sigue en la app con tus chats y también queda conectado a la API.\n\n**¿Cuánto tarda la aprobación?**\nLa conexión toma minutos; la revisión del nombre visible depende de Meta y puede tardar alrededor de un día o más.\n\n[Agenda una llamada de 30 minutos con Avenza](https://calendly.com/avenzawork)\n\n> **Qué significa para tu compañía**\n> Puedes tener un agente de IA respondiendo en WhatsApp sin cambiar de número ni dejar de usar tu teléfono. Avenza conecta un agente que responde al instante y envía el enlace para agendar. [Agenda una llamada de 30 minutos](https://calendly.com/avenzawork)."
};
export default post;
