"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/nav";
import { siteUrl } from "@/config/site";
import { completePendingList } from "@/lib/list";
import { normalizePhone, normalizeUsername, pickStyles } from "@/lib/profile";
import { getI18n } from "@/i18n/server";
import type { T } from "@/i18n/messages";

export type FormState = { error?: string; ok?: string; values?: Record<string, string>; styles?: string[] };

function authError(message: string, t: T): string {
  if (/already registered|already exists/i.test(message)) return t("auth.errExists");
  if (/invalid login credentials/i.test(message)) return t("auth.errCredentials");
  if (/email not confirmed/i.test(message)) return t("auth.errNotConfirmed");
  if (/password/i.test(message) && /(least|short|weak)/i.test(message)) return t("common.passwordShort");
  if (/rate limit|too many/i.test(message)) return t("common.tooMany");
  if (/invalid.*email|email.*invalid/i.test(message)) return t("common.emailInvalid");
  return t("common.genericError");
}

const confirmUrl = (next: string) => `${siteUrl()}/auth/confirm?next=${encodeURIComponent(next)}`;

export async function signUp(_: FormState, formData: FormData): Promise<FormState> {
  const { t } = await getI18n();
  const name = String(formData.get("name") ?? "").trim();
  const usernameRaw = String(formData.get("username") ?? "");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phoneRaw = String(formData.get("phone") ?? "");
  const styles = pickStyles(formData.getAll("styles").map(String));
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));
  const values = { name, username: usernameRaw.trim(), email, phone: phoneRaw.trim() };
  const fail = (error: string): FormState => ({ error, values, styles });

  if (!name) return fail(t("auth.errName"));
  if (name.length > 120) return fail(t("auth.errNameLong"));
  const username = normalizeUsername(usernameRaw);
  if (!username) return fail(t("auth.errUsername"));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(t("common.emailInvalid"));
  const phone = normalizePhone(phoneRaw);
  if (!phone) return fail(t("common.phoneInvalid"));
  if (password.length < 8) return fail(t("common.passwordShort"));

  const supabase = await createClient();
  const { data: free } = await supabase.rpc("username_available", { p_username: username });
  if (free === false) return fail(t("auth.errTaken", { u: username }));

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name, username, phone, favorite_styles: styles }, emailRedirectTo: confirmUrl(next) },
  });
  if (error) {
    // Si dos personas eligen el mismo usuario a la vez, la base de datos rechaza el alta.
    if (/database error saving new user/i.test(error.message)) return fail(t("auth.errTaken", { u: username }));
    return fail(authError(error.message, t));
  }
  if (data.session) redirect(next);
  return { ok: t("auth.confirmSent", { email }), values };
}

export async function signIn(_: FormState, formData: FormData): Promise<FormState> {
  const { t } = await getI18n();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: authError(error.message, t), values: { email } };
  await completePendingList(supabase);
  redirect(next);
}

export async function requestReset(_: FormState, formData: FormData): Promise<FormState> {
  const { t } = await getI18n();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: t("common.emailInvalid"), values: { email } };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: confirmUrl("/nueva-contrasena") });
  if (error && /rate limit|too many/i.test(error.message)) return { error: authError(error.message, t), values: { email } };
  return { ok: t("auth.resetSent") };
}

export async function updatePassword(_: FormState, formData: FormData): Promise<FormState> {
  const { t } = await getI18n();
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) return { error: t("common.passwordShort") };
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: t("auth.linkExpired") };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: authError(error.message, t) };
  redirect("/perfil?msg=" + encodeURIComponent(t("auth.passwordUpdated")));
}
