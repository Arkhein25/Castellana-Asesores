import LegalLayout from "./LegalLayout";
import { SITE_CONFIG } from "../config/siteConfig";

export default function TerminosCondiciones() {
  return (
    <LegalLayout title="Términos y Condiciones" updatedAt="Diciembre de 2026">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          1. Datos identificativos
        </h2>
        <p>
          En cumplimiento del deber de información de la Ley 34/2002 (LSSI-CE),
          se informa que el sitio web{" "}
          <strong className="text-white">{SITE_CONFIG.domain}</strong> es
          titularidad de{" "}
          <strong className="text-white">{SITE_CONFIG.legalHolder}</strong>, con
          NIF/CIF <strong className="text-white">{SITE_CONFIG.nifCif}</strong>,
          domicilio profesional en{" "}
          <strong className="text-white">{SITE_CONFIG.address}</strong>, correo
          electrónico{" "}
          <strong className="text-white">{SITE_CONFIG.email}</strong> y teléfono{" "}
          <strong className="text-white">{SITE_CONFIG.phone.display}</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          2. Objeto y naturaleza informativa
        </h2>
        <p>
          Este sitio web ofrece información orientativa sobre servicios
          jurídicos y de tramitación en materia de extranjería y derecho, así
          como un canal para solicitar cita o iniciar una primera toma de
          contacto.
        </p>
        <p>
          El acceso a la web o el envío de una consulta inicial no constituye
          por sí solo una relación formal de encargo profesional ni
          asesoramiento jurídico vinculante hasta que se revise el caso y se
          acepten las condiciones del servicio.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          3. Uso adecuado del sitio
        </h2>
        <p>
          El usuario se compromete a utilizar la web y sus formularios de forma
          lícita, veraz y respetuosa, sin introducir información falsa, ilícita
          o lesiva ni realizar acciones que alteren o dañen el funcionamiento
          del sitio.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          4. Propiedad intelectual
        </h2>
        <p>
          Todos los contenidos, textos, logotipos, marcas, diseños, fotografías
          y código de este sitio pertenecen al titular o cuentan con licencia de
          uso. Queda prohibida su reproducción, distribución o modificación sin
          autorización previa por escrito.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          5. Responsabilidad y legislación aplicable
        </h2>
        <p>
          Se procura mantener la información actualizada, pero no se garantiza
          la ausencia de errores o cambios normativos posteriores. Estos
          términos se rigen por la legislación española, sometiéndose las partes
          a los juzgados y tribunales que correspondan conforme a derecho.
        </p>
      </section>
    </LegalLayout>
  );
}
