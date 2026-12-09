import LegalLayout from "./LegalLayout";
import { SITE_CONFIG } from "../config/siteConfig";

export default function PoliticaCookies() {
  return (
    <LegalLayout title="Política de Cookies" updatedAt="Diciembre de 2026">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          1. ¿Qué son las cookies?
        </h2>
        <p>
          Las cookies y tecnologías similares de almacenamiento local son
          pequeños archivos o registros que se guardan en el navegador del
          usuario al visitar{" "}
          <strong className="text-white">{SITE_CONFIG.domain}</strong>,
          permitiendo el correcto funcionamiento técnico del sitio, recordar
          preferencias o, en su caso, medir el uso de la página si se activan
          cookies no técnicas.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          2. Tipos de cookies utilizadas
        </h2>
        <p>
          <strong className="text-white">Cookies técnicas o necesarias:</strong>{" "}
          imprescindibles para cargar la aplicación y mantener su funcionamiento
          básico. No requieren consentimiento previo.
        </p>
        <p>
          <strong className="text-white">
            Cookies analíticas o de terceros (si aplican):
          </strong>{" "}
          solo se emplean si se incorporan herramientas de medición o servicios
          externos que las requieran, gestionándose conforme a la configuración
          de consentimiento del usuario.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          3. Cómo gestionar o eliminar las cookies
        </h2>
        <p>
          Puede permitir, bloquear o eliminar las cookies instaladas en su
          equipo mediante las opciones de configuración de su navegador (Chrome,
          Edge, Firefox, Safari, etc.). Para cualquier consulta sobre esta
          política, puede escribirnos a{" "}
          <strong className="text-white">{SITE_CONFIG.email}</strong>.
        </p>
      </section>
    </LegalLayout>
  );
}
