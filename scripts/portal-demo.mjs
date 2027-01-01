import { randomBytes } from "node:crypto";
import { db, localDemo, passwordHash, snapshot } from "../lib/portal/store.mjs";

if (!localDemo() || !/^[A-Za-z0-9_-]{12,256}$/.test(process.env.PORTAL_DEMO_PASSWORD)) {
  throw new Error("Use a dedicated local database and a demo password generated with openssl rand -hex 24.");
}

function example(restaurant) {
  const business = restaurant ? "Restaurante La Brasa" : "Clínica Dental Sonrisa";
  const services = restaurant ? [
    { name: "Menú ejecutivo", price: 12 }, { name: "Parrillada", price: 25 }, { name: "Cena privada", price: 49 },
  ] : [
    { name: "Limpieza dental", price: 35 }, { name: "Blanqueamiento", price: 120 }, { name: "Ortodoncia", price: 25 },
  ];
  const now = Date.now();
  const at = (hours, seconds = 0) => new Date(now + hours * 3600000 + seconds * 1000).toISOString();
  const names = restaurant
    ? ["Laura", "Enrique", "Mónica", "Eva", "Alberto", "Mario", "Santiago", "Isabel", "Iván"]
    : ["Andrea", "Carlos", "María José", "Diego", "Gabriela", "Pedro", "Marcos", "Pilar", "Sandra"];
  const surnames = restaurant
    ? ["Torres", "León", "Salas", "Ortega", "Mora", "Peña", "Solís", "Parra", "Salazar"]
    : ["Molina", "Vásquez", "Paredes", "Andrade", "Castro", "Salazar", "Acosta", "Luna", "Mendoza"];
  const leads = Array.from({ length: restaurant ? 46 : 78 }, (_, i) => {
    const service = services[i % 3];
    const hour = -1 - Math.floor(700 * (i / (restaurant ? 46 : 78)) ** 1.4);
    const name = names[i % 9] + " " + surnames[(Math.floor(i / 9) + i) % 9];
    const booked = i % 4 === 0;
    const messages = [
      { sender: "cliente", body: "Hola, ¿cuánto cuesta el servicio de " + service.name.toLowerCase() + "?", at: at(hour) },
      { sender: "agente", body: "¡Hola! El precio es $" + service.price + ". ¿Te reservo un espacio?", at: at(hour, 5 + i % 7) },
    ];
    if (booked) messages.push(
      { sender: "cliente", body: "Sí, por favor. ¿Hay disponibilidad esta semana?", at: at(hour, 48) },
      { sender: "agente", body: "Sí, te confirmo la reserva. Te enviaremos un recordatorio.", at: at(hour, 55) },
    );
    if (!i) messages.push({ sender: "cliente", body: restaurant ? "¿Aceptan mascotas?" : "¿Puedo hablar con la doctora?", at: at(hour, 75) });
    return {
      name, interest: service.name, channel: i % 3 === 1 ? "Correo" : "WhatsApp",
      status: booked ? (restaurant ? "Reservado" : "Cita agendada") : i % 2 ? "Contactado" : "Nuevo",
      created: at(hour), messages, resolvedByAgent: i % 8 !== 0,
      handoff: i % 8 === 0 ? (restaurant ? "Recepción" : "Dra. Paula Ríos") : undefined,
    };
  });
  const appointments = leads.filter((_, i) => i % 4 === 0).map((l, i) => ({
    name: l.name, service: l.interest, status: i < 4 ? "Confirmada" : "Completada",
    at: at(i < 4 ? 24 * (i + 1) : -24 * (i - 3)),
  }));
  return snapshot.parse({ business, leads, services, appointments });
}

const sql = db();
try {
  for (const business of ["sonrisa", "brasa"]) {
    const salt = randomBytes(16).toString("hex");
    const hash = await passwordHash(process.env.PORTAL_DEMO_PASSWORD, salt);
    const data = example(business === "brasa");
    await sql`INSERT INTO portal_accounts (email, salt, password_hash, data)
      VALUES (${business + "@example.test"}, ${salt}, ${hash}, ${sql.json(data)})
      ON CONFLICT (email) DO NOTHING`;
  }
} finally {
  await sql.end();
}
