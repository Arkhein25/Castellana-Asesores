export const SITE_CONFIG = {
  brandName: "Castellana Asesores en Derecho",
  shortName: "Castellana Asesores",
  domain: "extranjeriaasesores.es",
  siteUrl: "https://extranjeriaasesores.es",
  legalHolder: "[NOMBRE / RAZÓN SOCIAL DEL TITULAR]",
  nifCif: "[NIF/CIF]",
  email: "jpizarrogestion@gmail.com",
  address: "Calle Bravo Murillo 377 piso 7 puerta A – C. P. 28020 Madrid",
  phone: {
    display: "+34 658 18 47 69",
    telHref: "tel:+34658184769",
    whatsappNumber: "34658184769",
  },
  routes: {
    home: "#inicio",
    faq: "#faq",
    terms: "#terminos",
    privacy: "#privacidad",
    cookies: "#cookies",
  },
  getWhatsappUrl: (customMessage = "") => {
    const defaultText =
      "Hola, me gustaría solicitar información / cita con Castellana Asesores.";
    const text = encodeURIComponent(customMessage || defaultText);
    return `https://wa.me/${SITE_CONFIG.phone.whatsappNumber}?text=${text}`;
  },
};
