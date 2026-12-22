import type { Metadata } from "next";
import { ContactView } from "@/modules/contact/components/contact-view";

export const metadata: Metadata = {
  title: "Contato | Miguel Alvares",
  description:
    "Página de contato de Miguel Alvares. Formulário e canais profissionais.",
};

export default function ContactPage() {
  return (
    <main id="conteudo">
      <ContactView />
    </main>
  );
}
