import type { HomeContent } from "@/modules/home/types";

export type PublicLink = {
  href: string;
  label: string;
  emphasis?: boolean;
};

export function publicNavigation(content: HomeContent): PublicLink[] {
  const links: PublicLink[] = [];

  if (content.sections.projects && content.projects.length > 0) {
    links.push({ href: "/#projetos", label: "Projetos" });
  }

  if (content.blogAvailable) {
    links.push({ href: "/blog", label: "Blog" });
  }

  if (content.sections.contact) {
    links.push({ href: "/#contato", label: "Contato", emphasis: true });
  }

  return links;
}

export function footerNavigation(content: HomeContent): PublicLink[] {
  const links: PublicLink[] = [];

  if (content.sections.about) {
    links.push({ href: "/#sobre", label: "Sobre mim" });
  }

  links.push(
    ...publicNavigation(content).map((link) => ({ ...link, emphasis: false })),
  );

  return links;
}
