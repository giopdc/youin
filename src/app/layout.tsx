import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { APP_NAME, siteUrl } from "@/config/site";
import { getSession } from "@/lib/auth";
import { signOut } from "./actions";
import { Suspense } from "react";
import { getI18n } from "@/i18n/server";
import { I18nProvider } from "@/i18n/client";
import { LangSwitch } from "@/components/LangSwitch";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const title = `${APP_NAME} · ${t("home.title").replace(/\.$/, "")}`;
  const description = t("home.sub");
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: APP_NAME, template: `%s · ${APP_NAME}` },
    description,
    // Vista previa al compartir la web (WhatsApp, Instagram…). Las fichas usan su propio cartel.
    openGraph: {
      type: "website", siteName: APP_NAME, locale: locale === "en" ? "en_GB" : "es_ES", title, description,
      images: [{ url: "/brand/og-you-in.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/brand/og-you-in.png"] },
  };
}

// Mismo azul noche que el fondo del logo.
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#03051e" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [{ user, isAdmin }, { locale, t }] = await Promise.all([getSession(), getI18n()]);
  return (
    <html lang={locale}>
      <body>
        <I18nProvider locale={locale}>
        <a className="skip" href="#contenido">{t("nav.skip")}</a>
        <header className="site">
          <div className="wrap wide">
            {/* Logo oficial, sin recortar: el fondo de la cabecera es el azul noche de la propia imagen. */}
            <Link href="/" className="brand" aria-label={t("nav.home")}>
              <img src="/brand/you-in-logo.jpg" alt={APP_NAME} width={640} height={640} />
            </Link>
            <nav aria-label={t("nav.main")}>
              <Link href="/" className="nav-home">{t("nav.events")}</Link>
              <Link href="/colectivos" className="nav-home">{t("nav.collective")}</Link>
              {user ? (
                <>
                  <Link href="/perfil">{t("nav.plans")}</Link>
                  {isAdmin && <Link href="/admin">Admin</Link>}
                  <form action={signOut}>
                    <button type="submit">{t("nav.signOut")}</button>
                  </form>
                </>
              ) : (
                <Link href="/acceso">{t("nav.signIn")}</Link>
              )}
              <Suspense fallback={null}><LangSwitch /></Suspense>
            </nav>
          </div>
        </header>
        <main id="contenido" tabIndex={-1}>{children}</main>
        </I18nProvider>
      </body>
    </html>
  );
}
