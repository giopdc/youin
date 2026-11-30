import type { Metadata } from "next";
import { CollectiveForm } from "./CollectiveForm";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("collab.title"), description: t("collab.metaDesc") };
}

export default async function Collectives() {
  const { t } = await getI18n();
  return (
    <div className="wrap wide collab">
      <h1 className="hero-title">{t("collab.title")}</h1>
      <p className="collab-lead">{t("collab.lead")}</p>

      <div className="collab-cols">
        <section aria-labelledby="c-recibe">
          <h2 id="c-recibe" className="collab-h">{t("collab.getsTitle")}</h2>
          <ul className="collab-list">
            <li>{t("collab.gets1")}</li>
            <li>{t("collab.gets2")}</li>
            <li>{t("collab.gets3")}</li>
          </ul>
        </section>
        <section aria-labelledby="c-trato">
          <h2 id="c-trato" className="collab-h">{t("collab.dealTitle")}</h2>
          <p>{t("collab.deal")}</p>
        </section>
      </div>

      <section aria-labelledby="c-pasos">
        <h2 id="c-pasos" className="collab-h">{t("collab.howTitle")}</h2>
        <ol className="collab-steps">
          <li><b>{t("collab.step1")}</b><span>{t("collab.step1b")}</span></li>
          <li><b>{t("collab.step2")}</b><span>{t("collab.step2b")}</span></li>
          <li><b>{t("collab.step3")}</b><span>{t("collab.step3b")}</span></li>
        </ol>
      </section>

      <section id="solicitud" aria-labelledby="c-form" className="collab-formwrap">
        <h2 id="c-form" className="collab-h">{t("collab.formTitle")}</h2>
        <CollectiveForm />
      </section>
    </div>
  );
}
