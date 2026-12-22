export const site = {
  name: "Aline Campos",
  profession: "Nutricionista",
  title: "Aline Campos | Nutricionista em Curitiba",
  phone: "5541992907788",
  displayPhone: "+55 (41) 99290-7788",
  instagram: "https://www.instagram.com/nutrialinecampos/",
  instagramHandle: "@nutrialinecampos",
  description:
    "Aline Campos, nutricionista em Curitiba com foco em emagrecimento e nutrição comportamental: fazer as pazes com a comida, sem culpa. Consultas presenciais e online, agendamento pelo WhatsApp.",
};

export function whatsappLink(
  message = "Olá, Aline! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
