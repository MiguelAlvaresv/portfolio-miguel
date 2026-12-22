import type { HomeContent } from "@/modules/home/types";

export const homeContent: HomeContent = {
  simulated: true,
  sections: {
    about: true,
    projects: true,
    articles: true,
    contact: true,
  },
  blogAvailable: true,
  hero: {
    positioning: "Desenvolvedor Full-Stack",
    name: "Miguel Alvares",
    headline:
      "Desenvolvendo soluções digitais com propósito, precisão e qualidade.",
    summary:
      "Desenvolvendo soluções digitais com propósito, precisão e qualidade.",
  },
  about: {
    paragraphs: [
      "Desenvolvo produtos digitais de ponta a ponta, da interface ao sistema que a sustenta. Procuro clareza na leitura, precisão na execução e uma experiência que pareça simples sem esconder a complexidade.",
      "O trabalho fica na interseção entre engenharia e interface: estruturas estáveis, hierarquia tipográfica e decisões ligadas ao uso real do produto.",
    ],
    photoLabel: "Fotografia profissional pendente",
    qualities: [
      {
        icon: "interfaces",
        name: "Interfaces",
        description: "Hierarquia, ritmo e detalhe visual a serviço da leitura.",
      },
      {
        icon: "systems",
        name: "Sistemas",
        description:
          "Estados e fluxos que continuam claros quando o produto cresce.",
      },
      {
        icon: "product",
        name: "Produto",
        description:
          "Decisões de interface ligadas ao uso, sem virar vitrine de ferramentas.",
      },
    ],
  },
  projects: [
    {
      id: "sim-01",
      name: "Projeto simulado 01",
      description:
        "Descrição simulada de um item publicado e destacado, usada apenas para a composição do slideshow.",
      technologies: ["Interface", "API"],
      year: 2026,
      cover: "trajectory",
    },
    {
      id: "sim-02",
      name: "Projeto simulado 02",
      description:
        "Segundo item simulado para exercitar controles, progresso e a ordem da descrição no mobile.",
      technologies: ["Dados"],
      year: 2025,
      cover: "field",
    },
  ],
  articles: [
    {
      id: "art-01",
      title: "Artigo simulado com capa",
      summary: "Resumo simulado para validar o card com imagem geométrica.",
      category: "Ensaio",
      publishedAt: "2026-03-12",
      publishedLabel: "12 de março de 2026",
      readingMinutes: 6,
      cover: "frame",
    },
    {
      id: "art-02",
      title: "Artigo simulado sem capa",
      summary:
        "Resumo simulado para o layout tipográfico, sem espaço vazio de imagem.",
      category: "Nota",
      publishedAt: "2026-02-02",
      publishedLabel: "2 de fevereiro de 2026",
      readingMinutes: 4,
      cover: "none",
    },
    {
      id: "art-03",
      title: "Artigo simulado recente",
      summary: "Terceiro card simulado para a grade de três colunas.",
      category: "Estudo",
      publishedAt: "2026-01-18",
      publishedLabel: "18 de janeiro de 2026",
      readingMinutes: 8,
      cover: "frame",
    },
  ],
  contact: {
    title: "Vamos conversar",
    summary:
      "Projetos, parcerias e dúvidas seguem na página de contato. Email e LinkedIn entram com o conteúdo real.",
  },
};
