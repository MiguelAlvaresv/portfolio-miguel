import type { ContactContent } from "@/modules/contact/types";

export const MESSAGE_MAX_LENGTH = 3000;

export const contactContent: ContactContent = {
  simulated: true,
  kicker: "Contato",
  title: "Vamos conversar",
  summary:
    "Projetos, parcerias e dúvidas seguem por aqui. E-mail, LinkedIn e WhatsApp entram com o conteúdo real.",
  location: "Franca–SP",
  channels: [
    {
      id: "email",
      label: "E-mail",
      value: "E-mail profissional pendente",
      href: null,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "LinkedIn pendente",
      href: null,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "WhatsApp pendente",
      href: null,
    },
  ],
  subjects: [
    { id: "oportunidade", label: "Oportunidade profissional" },
    { id: "projeto", label: "Proposta de projeto" },
    { id: "parcerias", label: "Parcerias" },
    { id: "networking", label: "Networking" },
    { id: "outros", label: "Outros assuntos" },
  ],
  privacy:
    "Os dados enviados servem apenas para responder este contato. A retenção e o uso completo entram com o módulo de mensagens.",
  submitLabel: "Enviar mensagem",
  submitUnavailable: "O envio ainda não está disponível nesta etapa.",
};
