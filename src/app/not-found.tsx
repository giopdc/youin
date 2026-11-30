import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getI18n } from "@/i18n/server";

// Página no encontrada: una fiesta que ya no está publicada o un enlace mal copiado.
export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <div className="wrap home lost">
      <h1 className="hero-title">{t("404.title")}</h1>
      <p className="lost-text">{t("404.text")}</p>
      <div className="spot-actions">
        <Link className="btn invite big" href="/">{t("404.cta")}</Link>
        <WhatsAppButton className="big" />
      </div>
    </div>
  );
}
