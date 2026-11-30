import { NextResponse, type NextRequest } from "next/server";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Trae un cartel de otra web (Xceed, Fourvenues…) para leer su color en el panel.
// Solo administración, solo https, solo imágenes y como mucho 8 MB.
export async function GET(req: NextRequest) {
  const { isAdmin } = await getSession();
  if (!isAdmin) return new NextResponse("Solo administración", { status: 403 });
  const u = req.nextUrl.searchParams.get("u") ?? "";
  if (!/^https:\/\/\S+$/i.test(u) || u.length > 1000) return new NextResponse("Dirección no válida", { status: 400 });
  try {
    const res = await fetch(u, { signal: AbortSignal.timeout(8000), redirect: "follow" });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/")) return new NextResponse("No es una imagen", { status: 415 });
    const buf = await res.arrayBuffer();
    if (buf.byteLength > 8 * 1024 * 1024) return new NextResponse("Imagen demasiado grande", { status: 413 });
    return new NextResponse(buf, { headers: { "Content-Type": type, "Cache-Control": "private, max-age=300" } });
  } catch {
    return new NextResponse("No se ha podido traer la imagen", { status: 502 });
  }
}
