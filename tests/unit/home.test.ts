import { describe, expect, it } from "vitest";
import { homeContent } from "@/modules/home/data/home-content";
import { formatPublishedDate } from "@/modules/home/format";
import { footerNavigation, publicNavigation } from "@/modules/home/navigation";
import {
  canAutoplay,
  showsSlideshowControls,
  stepIndex,
} from "@/modules/home/slideshow";

describe("navegação pública", () => {
  it("coloca o blog ao lado de projetos e mantém os destinos da home", () => {
    expect(publicNavigation(homeContent).map((link) => link.label)).toEqual([
      "Projetos",
      "Blog",
      "Contato",
    ]);
    expect(publicNavigation(homeContent).map((link) => link.href)).toEqual([
      "/#projetos",
      "/blog",
      "/#contato",
    ]);
    expect(footerNavigation(homeContent).map((link) => link.href)).toEqual([
      "/#sobre",
      "/#projetos",
      "/blog",
      "/#contato",
    ]);
  });
});

describe("slideshow", () => {
  it("não simula controles quando há um único item", () => {
    expect(showsSlideshowControls(1)).toBe(false);
    expect(showsSlideshowControls(2)).toBe(true);
  });

  it("só avança sozinho quando a seção está visível e o visitante não pausou", () => {
    expect(
      canAutoplay({
        count: 2,
        reducedMotion: false,
        userPaused: false,
        visible: true,
        interacting: false,
      }),
    ).toBe(true);
    expect(
      canAutoplay({
        count: 2,
        reducedMotion: true,
        userPaused: false,
        visible: true,
        interacting: false,
      }),
    ).toBe(false);
    expect(
      canAutoplay({
        count: 2,
        reducedMotion: false,
        userPaused: true,
        visible: true,
        interacting: false,
      }),
    ).toBe(false);
  });

  it("circula os índices sem sair da coleção", () => {
    expect(stepIndex(1, 2, 1)).toBe(0);
    expect(stepIndex(0, 2, -1)).toBe(1);
  });
});

describe("datas simuladas", () => {
  it("formata a publicação em português", () => {
    expect(formatPublishedDate("2026-03-12")).toBe("12 de mar. de 2026");
  });
});
