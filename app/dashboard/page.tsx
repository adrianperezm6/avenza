import { cookies } from "next/headers";
import Image from "next/image";
import { dashboard, localDemo } from "@/lib/portal/store.mjs";
import Overview from "./overview";

const logo = <Image src="/logo.svg" width={126} height={46} alt="Avenza" priority />;

export default async function Portal({ searchParams }: {
  searchParams: Promise<{ error?: string }>;
}) {
  const token = (await cookies()).get("avenza-session")?.value;
  const account = await dashboard(token).catch(() => undefined);
  const { error } = await searchParams;
  const offline = account === undefined || !process.env.PORTAL_DATABASE_URL || error === "offline";
  const demo = localDemo();

  if (!account) return <main className="welcome">
    <section>
      {logo}
      <h1>Portal de clientes</h1>
      <p>Ingresa para ver la actividad de tu negocio.</p>
      <form action="/dashboard/session" method="post">
        <label>Correo electrónico<input name="email" type="email" autoComplete="username" required /></label>
        <label>Contraseña<input name="password" type="password" autoComplete="current-password" required /></label>
        {offline ? <p role="alert">El portal no está disponible. Inténtalo más tarde.</p>
          : error === "login" && <p role="alert">No pudimos iniciar sesión. Revisa tus datos o inténtalo más tarde.</p>}
        <button className="primary">Iniciar sesión</button>
      </form>
      {demo && <div className="samples"><small>Explora con datos de ejemplo</small>
        {["Clínica Sonrisa", "La Brasa"].map((name, i) =>
          <form key={name} method="post" action="/dashboard/session">
            <button name="demo" value={i ? "brasa" : "sonrisa"}>{name} →</button>
          </form>)}
      </div>}
    </section>
  </main>;

  return <div className="shell" id="inicio">
    <aside>
      {logo}
      <nav>{["Resumen", "Conversaciones", "Leads", "Agenda", "Catálogo"].map((name, i) =>
        <a key={name} href={"#panel" + i}>{name}</a>)}</nav>
      <div><strong>{account.data.business}</strong>
        <form action="/dashboard/session" method="post">
          <button name="action" value="logout">Cerrar sesión</button>
        </form>
        {error === "offline" && <p role="alert">No se pudo cerrar la sesión.</p>}
      </div>
    </aside>
    <Overview data={account.data} updated={account.updated.toISOString()} demo={!!demo} />
  </div>;
}
