"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

const STATUSES = ["nueva", "en_contacto", "publicada", "descartada"];

export async function setRequestStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !STATUSES.includes(status)) redirect("/admin/colectivos?err=" + encodeURIComponent("Estado no válido."));
  const { error } = await supabase.from("collective_requests").update({ status }).eq("id", id);
  revalidatePath("/admin/colectivos");
  redirect("/admin/colectivos?" + (error ? "err=" + encodeURIComponent("No se ha podido guardar el estado.") : "msg=" + encodeURIComponent("Estado guardado.")));
}
