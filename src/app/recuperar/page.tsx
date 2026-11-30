import { getI18n } from "@/i18n/server";
import { ResetForm } from "../AuthForms";

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t("auth.recoverTitle") };
}

export default async function Page() {
  const { t } = await getI18n();
  return (
    <div className="wrap auth" style={{ maxWidth: 440 }}>
      <h1>{t("auth.recoverTitle")}</h1>
      <p className="muted">{t("auth.recoverLead")}</p>
      <ResetForm />
    </div>
  );
}
