import type { Metadata } from "next";
import { CollectiveForm } from "./CollectiveForm";

export const metadata: Metadata = {
  title: "Para colectivos",
  description: "Publica tu fiesta house en You In: aparecer es gratis y a cambio ofreces una lista o un descuento para la comunidad.",
};

export default function Collectives() {
  return (
    <div className="wrap wide collab">
      <h1 className="hero-title">Publica tu fiesta en You In.</h1>
      <p className="collab-lead">You In junta a los colectivos house de Valencia en un solo calendario. Tú pones una ventaja para la comunidad y nosotros la llevamos a la gente que sale de house.</p>

      <div className="collab-cols">
        <section aria-labelledby="c-recibe">
          <h2 id="c-recibe" className="collab-h">Qué recibe tu fiesta</h2>
          <ul className="collab-list">
            <li>Un sitio en el calendario y en el listado, con tu cartel y tu line-up.</li>
            <li>Una ficha con un botón directo a tu ticketera: Fourvenues, Xceed o la que uses.</li>
            <li>El anuncio de tu ventaja en el grupo de WhatsApp de la comunidad.</li>
          </ul>
        </section>
        <section aria-labelledby="c-trato">
          <h2 id="c-trato" className="collab-h">El trato</h2>
          <p>Aparecer en You In es gratis. A cambio, cada fiesta trae una ventaja para la comunidad: una lista gratis, un descuento o una promoción. Tú decides cuál y con qué condiciones.</p>
        </section>
      </div>

      <section aria-labelledby="c-pasos">
        <h2 id="c-pasos" className="collab-h">Cómo funciona</h2>
        <ol className="collab-steps">
          <li><b>Rellena el formulario</b><span>Con lo que tengas: no hace falta la fiesta cerrada.</span></li>
          <li><b>Te escribimos</b><span>Cerramos juntos los datos de la fiesta y la ventaja.</span></li>
          <li><b>La publicamos</b><span>Sale en el calendario y la anunciamos en el grupo.</span></li>
        </ol>
      </section>

      <section aria-labelledby="c-form" className="collab-formwrap">
        <h2 id="c-form" className="collab-h">Solicitud</h2>
        <CollectiveForm />
      </section>
    </div>
  );
}
