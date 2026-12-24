import { GeistSans } from "geist/font/sans";
import "./portal.css";

export const metadata = {
  title: "Portal de clientes | Avenza",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body className={GeistSans.className}>{children}</body></html>;
}
