import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppJoin";

// Página no encontrada: una fiesta que ya no está publicada o un enlace mal copiado.
export default function NotFound() {
  return (
    <div className="wrap home lost">
      <h1 className="hero-title">Esta fiesta ya no está aquí.</h1>
      <p className="lost-text">Puede que haya terminado o que el enlace esté mal copiado. Las próximas fiestas están en la portada.</p>
      <div className="spot-actions">
        <Link className="btn invite big" href="/">Ver las próximas fiestas</Link>
        <WhatsAppButton className="big" />
      </div>
    </div>
  );
}
