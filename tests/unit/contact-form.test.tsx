import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactForm } from "@/modules/contact/components/contact-form";

describe("formulário de contato", () => {
  it("mostra os campos da spec e avisa que o envio ainda não está ativo", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    expect(screen.getByLabelText("Nome")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Assunto")).toBeInTheDocument();
    expect(screen.getByLabelText("Mensagem")).toBeInTheDocument();
    expect(screen.queryByLabelText(/telefone/i)).not.toBeInTheDocument();

    await user.type(screen.getByLabelText("Mensagem"), "Olá");
    expect(screen.getByText("3/3000")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Enviar mensagem" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "O envio ainda não está disponível nesta etapa.",
    );
  });
});
