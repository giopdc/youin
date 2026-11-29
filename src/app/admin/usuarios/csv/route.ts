import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { joinedAt, loadUsers } from "@/lib/users";

export const dynamic = "force-dynamic";

const cell = (v: unknown) => {
  const s = String(v ?? "");
  // Evita fórmulas al abrir en Excel/Sheets y escapa comillas.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
};

// El teléfono ya viene validado (+ y cifras): se escribe como texto para que Excel no le quite el «+».
const phoneCell = (p: string | null) => (p && /^\+\d{8,15}$/.test(p) ? `"=""${p}"""` : '""');

// Excel de usuarios: abre directamente en Excel y Google Sheets (UTF-8 con BOM).
export async function GET() {
  const { supabase, isAdmin } = await getSession();
  if (!isAdmin) return new NextResponse("Solo administración", { status: 403 });
  const users = await loadUsers(supabase);
  const header = ["Fecha de alta", "Nombre completo", "Usuario", "Correo", "Teléfono", "Estilos favoritos"];
  const lines = users.map((u) => [joinedAt(u.created_at), u.full_name, u.username ?? "", u.email ?? ""].map(cell).concat(phoneCell(u.phone), cell(u.favorite_styles.join(", "))).join(","));
  const body = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="you-in-usuarios-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
