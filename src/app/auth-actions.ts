"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/nav";
import { siteUrl } from "@/config/site";
import { completePendingList } from "@/lib/list";
import { normalizePhone, normalizeUsername, pickStyles } from "@/lib/profile";

export type FormState = { error?: string; ok?: string; values?: Record<string, string>; styles?: string[] };

function authError(message: string): string {
  if (/already registered|already exists/i.test(message)) return "Ya existe una cuenta con ese correo. Entra o recupera tu acceso.";
  if (/invalid login credentials/i.test(message)) return "Correo o contraseña incorrectos.";
  if (/email not confirmed/i.test(message)) return "Confirma tu correo con el enlace que te enviamos antes de entrar.";
  if (/password/i.test(message) && /(least|short|weak)/i.test(message)) return "La contraseña debe tener al menos 8 caracteres.";
  if (/rate limit|too many/i.test(message)) return "Demasiados intentos. Espera unos minutos y vuelve a probar.";
  if (/invalid.*email|email.*invalid/i.test(message)) return "Revisa el correo: no parece válido.";
  return "No hemos podido completar la operación. Inténtalo de nuevo.";
}

const confirmUrl = (next: string) => `${siteUrl()}/auth/confirm?next=${encodeURIComponent(next)}`;

export async function signUp(_: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const usernameRaw = String(formData.get("username") ?? "");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phoneRaw = String(formData.get("phone") ?? "");
  const styles = pickStyles(formData.getAll("styles").map(String));
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));
  const values = { name, username: usernameRaw.trim(), email, phone: phoneRaw.trim() };
  const fail = (error: string): FormState => ({ error, values, styles });

  if (!name) return fail("Escribe tu nombre completo.");
  if (name.length > 120) return fail("El nombre es demasiado largo.");
  const username = normalizeUsername(usernameRaw);
  if (!username) return fail("El usuario debe tener entre 3 y 30 caracteres: letras sin tilde, números, punto o guion bajo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Revisa el correo: no parece válido.");
  const phone = normalizePhone(phoneRaw);
  if (!phone) return fail("Revisa el teléfono: escribe tu número con prefijo si no es español (por ejemplo, +39 333 123 4567).");
  if (password.length < 8) return fail("La contraseña debe tener al menos 8 caracteres.");

  const supabase = await createClient();
  const { data: free } = await supabase.rpc("username_available", { p_username: username });
  if (free === false) return fail(`El usuario «${username}» ya está cogido. Prueba con otro.`);

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name, username, phone, favorite_styles: styles }, emailRedirectTo: confirmUrl(next) },
  });
  if (error) {
    // Si dos personas eligen el mismo usuario a la vez, la base de datos rechaza el alta.
    if (/database error saving new user/i.test(error.message)) return fail(`El usuario «${username}» ya está cogido. Prueba con otro.`);
    return fail(authError(error.message));
  }
  if (data.session) redirect(next);
  return { ok: `Te hemos enviado un correo a ${email}. Abre el enlace para confirmar tu cuenta y volverás aquí.`, values };
}

export async function signIn(_: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: authError(error.message), values: { email } };
  await completePendingList(supabase);
  redirect(next);
}

export async function requestReset(_: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Revisa el correo: no parece válido.", values: { email } };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: confirmUrl("/nueva-contrasena") });
  if (error && /rate limit|too many/i.test(error.message)) return { error: authError(error.message), values: { email } };
  return { ok: "Si hay una cuenta con ese correo, te hemos enviado un enlace para elegir una contraseña nueva." };
}

export async function updatePassword(_: FormState, formData: FormData): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) return { error: "La contraseña debe tener al menos 8 caracteres." };
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "El enlace ha caducado. Pide uno nuevo desde «He olvidado mi contraseña»." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: authError(error.message) };
  redirect("/perfil?msg=" + encodeURIComponent("Contraseña actualizada."));
}
