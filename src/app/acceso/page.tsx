import { getI18n } from "@/i18n/server";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { safeNext } from "@/lib/nav";
import { Flash } from "@/components/Flash";
import { SignInForm } from "../AuthForms";

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t("auth.signIn") };
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const { t } = await getI18n();
  const sp = await searchParams;
  const next = safeNext(sp.next);
  const { user } = await getSession();
  if (user) redirect(next);
  return (
    <div className="wrap auth" style={{ maxWidth: 440 }}>
      <Flash msg={sp.msg} err={sp.err} />
      <h1>{t("auth.signIn")}</h1>
      <SignInForm next={next} />
    </div>
  );
}
