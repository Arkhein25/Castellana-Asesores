import LegalLayout from "./LegalLayout";
import { SITE_CONFIG } from "../config/siteConfig";

export default function PoliticaPrivacidad() {
  return (
    <LegalLayout title="Política de Privacidad" updatedAt="Diciembre de 2026">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          1. Responsable del tratamiento
        </h2>
        <p>
          Los datos personales facilitados a través de este sitio web o canales
          de contacto asociados son tratados conforme al Reglamento (UE)
          2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD) por{" "}
          <strong className="text-white">{SITE_CONFIG.legalHolder}</strong>, con
          NIF/CIF <strong className="text-white">{SITE_CONFIG.nifCif}</strong>,
          domicilio en{" "}
          <strong className="text-white">{SITE_CONFIG.address}</strong> y correo{" "}
          <strong className="text-white">{SITE_CONFIG.email}</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          2. Finalidad y legitimación
        </h2>
        <p>
          Tratamos los datos de identificación y contacto, así como la
          información facilitada sobre su consulta, con la finalidad de
          responder a su solicitud de información, gestionar citas y, en su
          caso, prestar los servicios jurídicos o de tramitación solicitados. La
          base legal es el consentimiento del interesado (art. 6.1.a RGPD) y, en
          su caso, la aplicación de medidas precontractuales o ejecución de un
          encargo (art. 6.1.b RGPD).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          3. Comunicación por WhatsApp y destinatarios
        </h2>
        <p>
          Si decide iniciar o continuar su consulta a través de WhatsApp al
          teléfono{" "}
          <strong className="text-white">{SITE_CONFIG.phone.display}</strong>,
          los mensajes se intercambiarán mediante la plataforma de WhatsApp
          (sujeta a sus propios términos y políticas de privacidad). No se ceden
          datos a terceros salvo obligación legal o proveedores estrictamente
          necesarios para la prestación del servicio bajo deber de
          confidencialidad.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">
          4. Conservación de los datos
        </h2>
        <p>
          Los datos de consultas no formalizadas se conservarán durante el
          tiempo estrictamente necesario para atenderlas y dar seguimiento
          razonable; si existe relación profesional o expediente, se conservarán
          durante los plazos exigidos por la normativa fiscal, mercantil o
          profesional aplicable.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">5. Sus derechos</h2>
        <p>
          Puede ejercer en cualquier momento los derechos de acceso,
          rectificación, supresión, oposición, limitación del tratamiento y
          portabilidad enviando una solicitud a{" "}
          <strong className="text-white">{SITE_CONFIG.email}</strong>, indicando
          su identidad y el derecho que desea ejercer. También tiene derecho a
          reclamar ante la Agencia Española de Protección de Datos (aepd.es).
        </p>
      </section>
    </LegalLayout>
  );
}
