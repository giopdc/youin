import type { SupabaseClient } from "@supabase/supabase-js";

export type UserRow = {
  created_at: string; full_name: string; username: string | null; email: string | null; phone: string | null; favorite_styles: string[];
};

// Usuarios registrados, del más reciente al más antiguo. Solo administración (RLS «perfil propio o admin»).
// Las cuentas técnicas de prueba (correo acabado en .test) no se listan.
export async function loadUsers(supabase: SupabaseClient): Promise<UserRow[]> {
  const { data } = await supabase.from("profiles")
    .select("created_at, full_name, username, email, phone, favorite_styles")
    .order("created_at", { ascending: false });
  return ((data ?? []) as UserRow[]).filter((u) => !/\.test$/i.test(u.email ?? ""));
}

const fmt = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
export const joinedAt = (iso: string) => fmt.format(new Date(iso));
