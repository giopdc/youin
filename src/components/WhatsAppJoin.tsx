import { siteUrl, whatsappGroupUrl } from "@/config/site";
import { ShareGroup, ShareLink } from "./ShareGroup";
import { WhatsAppButton } from "./WhatsAppButton";
import { getI18n } from "@/i18n/server";
export { WhatsAppButton };

// Invitación al grupo de WhatsApp y la rueda de la comunidad: cuanto más se comparte,
// más crece la comunidad, más colectivos quieren estar y mejores ventajas se pueden pedir.
// Sin enlace válido en src/config/site.ts, no se muestra.
const LOOP = ["group.loop1", "group.loop2", "group.loop3", "group.loop4"] as const;

export async function WhatsAppJoin() {
  const url = whatsappGroupUrl();
  if (!url) return null;
  const { t } = await getI18n();
  return (
    <section className="card wa-join" aria-labelledby="wa-title">
      <h2 id="wa-title" className="wa-title">{t("group.title")}</h2>
      <p>{t("group.text")}</p>
      <ol className="loop" aria-label={t("group.loopAria")}>
        {LOOP.map((k, i) => <li key={k}><span className="loop-n" aria-hidden="true">{i + 1}</span>{t(k)}</li>)}
      </ol>
      <p className="loop-back" aria-hidden="true">{t("group.loopBack")}</p>
      <div className="wa-actions">
        <WhatsAppButton className="block" />
        <ShareGroup url={url} />
        <ShareLink url={siteUrl()} label={t("share.web")} text={t("share.webText")} />
      </div>
      <p className="wa-grow">{t("group.first")}</p>
    </section>
  );
}
