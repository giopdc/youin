import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { APP_NAME, APP_TAGLINE, siteUrl } from "@/config/site";
import { getSession } from "@/lib/auth";
import { signOut } from "./actions";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: APP_NAME, template: `%s · ${APP_NAME}` },
  description: APP_TAGLINE,
  // Vista previa al compartir la web (WhatsApp, Instagram…). Las fichas usan su propio cartel.
  openGraph: {
    type: "website", siteName: APP_NAME, locale: "es_ES",
    title: `${APP_NAME} · Estás en casa`, description: APP_TAGLINE,
    images: [{ url: "/brand/og-you-in.png", width: 1200, height: 630, alt: "You In: estás en casa. Los colectivos house de Valencia, con listas y descuentos para la comunidad" }],
  },
  twitter: { card: "summary_large_image", title: `${APP_NAME} · Estás en casa`, description: APP_TAGLINE, images: ["/brand/og-you-in.png"] },
};

// Mismo azul noche que el fondo del logo.
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#03051e" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = await getSession();
  return (
    <html lang="es">
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <header className="site">
          <div className="wrap wide">
            {/* Logo oficial, sin recortar: el fondo de la cabecera es el azul noche de la propia imagen. */}
            <Link href="/" className="brand" aria-label={`${APP_NAME}, inicio`}>
              <img src="/brand/you-in-logo.jpg" alt={APP_NAME} width={640} height={640} />
            </Link>
            <nav aria-label="Principal">
              <Link href="/" className="nav-home">Fiestas</Link>
              <Link href="/colectivos" className="nav-home">Colectivos</Link>
              {user ? (
                <>
                  <Link href="/perfil">Mis planes</Link>
                  {isAdmin && <Link href="/admin">Admin</Link>}
                  <form action={signOut}>
                    <button type="submit">Salir</button>
                  </form>
                </>
              ) : (
                <Link href="/acceso">Entrar</Link>
              )}
            </nav>
          </div>
        </header>
        <main id="contenido" tabIndex={-1}>{children}</main>
      </body>
    </html>
  );
}
