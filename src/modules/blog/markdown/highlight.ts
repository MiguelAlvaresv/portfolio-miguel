import { codeToHtml } from "shiki";

const FALLBACK_LANGUAGE = "text";

export async function highlightCode(
  code: string,
  language?: string,
): Promise<string | null> {
  try {
    return await codeToHtml(code, {
      lang: language || FALLBACK_LANGUAGE,
      themes: {
        light: "github-light-high-contrast",
        dark: "github-dark-high-contrast",
      },
      defaultColor: false,
    });
  } catch {
    try {
      return await codeToHtml(code, {
        lang: FALLBACK_LANGUAGE,
        themes: {
          light: "github-light-high-contrast",
          dark: "github-dark-high-contrast",
        },
        defaultColor: false,
      });
    } catch {
      return null;
    }
  }
}
