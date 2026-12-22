import { describe, expect, it } from "vitest";
import { contactContent } from "@/modules/contact/data/contact-content";

describe("conteúdo da página de contato", () => {
  it("usa os canais e assuntos da spec, sem telefone no formulário", () => {
    expect(contactContent.channels.map((channel) => channel.id)).toEqual([
      "email",
      "linkedin",
      "whatsapp",
    ]);
    expect(contactContent.location).toBe("Franca–SP");
    expect(contactContent.subjects.map((subject) => subject.label)).toEqual([
      "Oportunidade profissional",
      "Proposta de projeto",
      "Parcerias",
      "Networking",
      "Outros assuntos",
    ]);
    expect(
      contactContent.channels.every((channel) => channel.href === null),
    ).toBe(true);
  });
});
