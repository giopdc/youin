"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { savePlanAfterSignup } from "@/app/eventos/[slug]/actions";
import { useI18n } from "@/i18n/client";

// Al volver del registro con ?plan=guardar, guarda el plan una sola vez.
export function AutoSavePlan({ slug }: { slug: string }) {
  const { t } = useI18n();
  const router = useRouter();
  const done = useRef(false);
  const [state, setState] = useState(t("event.savingPlan"));
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    savePlanAfterSignup(slug).then((r) => {
      setState(r.ok ? t("event.planSavedShort") : r.error ?? t("event.planError"));
      router.replace(`/eventos/${slug}${r.ok ? `?msg=${encodeURIComponent(t("event.planSaved"))}` : ""}#plan`);
    });
  }, [slug, router, t]);
  return <div className="notice ok" role="status">{state}</div>;
}
