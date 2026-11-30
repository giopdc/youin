import { getI18n } from "@/i18n/server";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { NewPasswordForm } from "../AuthForms";

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t("auth.newPasswordMeta") };
}

export default async function Page() {
  const { t } = await getI18n();
  const { user } = await getSession();
  if (!user) redirect("/recuperar");
  return (
    <div className="wrap auth" style={{ maxWidth: 440 }}>
      <h1>{t("auth.newPasswordTitle")}</h1>
      <NewPasswordForm />
    </div>
  );
}
