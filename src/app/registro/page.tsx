import { getI18n } from "@/i18n/server";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { safeNext } from "@/lib/nav";
import { SignUpForm } from "../AuthForms";

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t("auth.signUp") };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const { t } = await getI18n();
  const next = safeNext((await searchParams).next);
  const { user } = await getSession();
  if (user) redirect(next);
  return (
    <div className="wrap auth" style={{ maxWidth: 440 }}>
      <h1>{t("auth.signUp")}</h1>
      <p className="muted">{t("auth.signUpLead")}</p>
      <SignUpForm next={next} />
    </div>
  );
}
