import { useState } from "react";
import { SITE_CONFIG } from "../config/siteConfig";

const FAQS = [
  {
    q: "¿Cómo puedo solicitar una cita o hacer una primera consulta en Madrid?",
    a: `Puedes escribirnos directamente a través del formulario de la web, por WhatsApp o llamando al ${SITE_CONFIG.phone.display}. También atendemos con cita previa en nuestra oficina de ${SITE_CONFIG.address}.`,
  },
  {
    q: "¿Qué trámites de extranjería y nacionalidad gestionáis?",
    a: "Asesoramos y tramitamos arraigos, reagrupación familiar, renovaciones y modificaciones de residencia y trabajo, autorizaciones por estudios o prácticas, recursos administrativos y solicitudes de nacionalidad española por residencia.",
  },
  {
    q: "¿El envío de un mensaje o consulta por WhatsApp implica ya un encargo formal?",
    a: "No. El primer contacto sirve para conocer tu situación y orientarte sobre la viabilidad del trámite. El encargo profesional y los honorarios se acuerdan y confirman antes de iniciar formalmente el expediente.",
  },
  {
    q: "¿Qué documentación conviene tener preparada para revisar mi caso?",
    a: "Depende del trámite, pero suele ser útil contar con pasaporte completo en vigor, NIE (si ya lo tienes), volante de empadronamiento, justificación de medios económicos o contrato/oferta laboral y resoluciones o notificaciones anteriores si las hubiera.",
  },
  {
    q: "¿Puedo gestionar mi trámite si vivo fuera del centro de Madrid o prefiero seguimiento online?",
    a: "Sí. Podemos coordinar consultas presenciales en Madrid y también hacer seguimiento y envío de documentación de forma ágil a distancia cuando el procedimiento lo permita.",
  },
  {
    q: "¿Qué ocurre si me deniegan una solicitud de residencia o nacionalidad?",
    a: "Revisamos la resolución denegatoria y los plazos legales disponibles para valorar la presentación de un recurso de reposición, recurso de alzada o recurso contencioso-administrativo según el caso.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="min-h-screen bg-[#0d0d0d] text-stone-200 py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-[#d4bd99] font-semibold">
            {SITE_CONFIG.shortName} · Centro de Ayuda en Madrid
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            Preguntas Frecuentes sobre Extranjería y Nacionalidad
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-400">
            Respuestas claras sobre consultas, citas previas, documentación y
            trámites de extranjería y nacionalidad española en Madrid.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {item.q}
                  </span>
                  <span className="text-[#d4bd99] text-xl leading-none shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-stone-300 leading-relaxed border-t border-white/5 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <a
            href={SITE_CONFIG.routes.home}
            className="text-xs font-bold uppercase tracking-widest text-[#d4bd99] hover:text-white transition-colors"
          >
            ← Volver al inicio
          </a>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.getWhatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 bg-[#1c1c1c] hover:bg-[#262626] border border-white/15 text-white text-xs font-bold uppercase tracking-widest rounded transition-colors"
            >
              Consultar por WhatsApp
            </a>
            <a
              href="#contacto"
              className="px-6 py-3 bg-[#9e8a6b] hover:bg-[#8a7759] text-white text-xs font-bold uppercase tracking-widest rounded transition-colors"
            >
              Solicitar Cita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
